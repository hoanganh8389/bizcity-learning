// Thao tác Open Kiot dùng lại ở nhiều bài. Chỉ bấm và gõ như người bán.
export const mayBan = async (t) => { await t.mo('/#/ban-hang'); };
export async function chonQuay(t) {
  const q = t.page.getByRole('combobox', { name: 'Quầy' }).first(); await q.waitFor();
  await q.selectOption({ index: 1 }).catch(() => {}); await t.page.waitForTimeout(400);
}
export async function moCa(t, tien, chup) {
  const p = t.page; await mayBan(t); await chonQuay(t);
  const h = p.getByRole('dialog');
  if (!(await h.isVisible())) await p.getByRole('button', { name: 'Mở ca' }).first().click();
  await p.getByLabel('Tiền đầu ca').fill(String(tien));
  if (chup) await chup();
  await h.getByRole('button', { name: 'Mở ca' }).click(); await h.waitFor({ state: 'hidden' });
}
export async function themHang(t, ma, sl = 1) {
  const o = t.page.getByRole('combobox', { name: 'Tìm sản phẩm' });
  for (let i = 0; i < sl; i++) { await o.fill(ma); await t.page.waitForTimeout(700); await o.press('Enter'); await t.page.waitForTimeout(400); }
}
/** Mở màn qua thanh đầu trang, ví dụ moMenu(t, 'Kho', 'Báo cáo tồn kho'). */
export async function moMenu(t, nhom, man) {
  const p = t.page; await p.locator('.ks-menu-btn', { hasText: nhom }).first().click();
  await p.locator('.ks-menu-panel:visible a').filter({ hasText: new RegExp(`^${man}$`) }).first().click(); await p.waitForTimeout(1200);
}
/** Trả tiền mặt cho giỏ đang mở, trả về số đơn; chup chạy khi hộp Đã chốt đơn còn mở. */
export async function thuTienMat(t, khachDua, chup) {
  const p = t.page; await p.keyboard.press('F7'); await p.getByLabel('Khách đưa').fill(String(khachDua));
  await p.getByRole('button', { name: 'Xác nhận (Enter)' }).click(); await p.getByTestId('receipt-total').waitFor();
  const so = (await p.getByRole('dialog').innerText()).match(/HD-\d+-\d+/)[0]; if (chup) await chup(so);
  await p.getByRole('button', { name: 'Bán đơn mới (Enter)' }).click(); await p.getByRole('dialog').waitFor({ state: 'hidden' }); return so;
}
/** Số tồn đang hiện ở Báo cáo tồn kho của một mã hàng. */
export const dongTon = (t, ma) => t.page.getByRole('table', { name: 'Báo cáo tồn kho' }).locator('tbody tr', { hasText: ma });
export const docTon = async (t, ma) => t.tien(await dongTon(t, ma).locator('td').nth(5).innerText());
/** Gõ thẳng số lượng của dòng hàng đầu trong giỏ. */
export async function goSoLuong(t, sl) { const o = t.page.locator('input[aria-label^="Số lượng"]').first(); await o.fill(String(sl)); await o.press('Enter'); await t.page.waitForTimeout(500); }
/** Đăng nhập bằng tài khoản mẫu (bản thử 4–6), chờ màn bán hiện. Không chụp màn đăng nhập. */
export async function dangNhap(t, ai = 'quanly') {
  const p = t.page; await mayBan(t); await p.getByLabel('Email').fill(`${ai}@an-viet.example`);
  await p.locator('input[type=password]').fill(t.env('LAB_PW')); await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
  await p.getByRole('combobox', { name: 'Quầy' }).first().waitFor({ timeout: 20000 }); await p.waitForTimeout(800);
}
