const hop = (t) => t.page.locator('.modal:visible').last();
const tiep = async (t) => { await hop(t).getByRole('button', { name: 'Tiếp tục' }).click(); await t.page.waitForTimeout(600); };
async function vao(t) {
  const p = t.page; await t.mo('/dang-nhap'); const o = p.locator('.login-card input');
  await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(t.env('SEED_ADMIN_PASSWORD'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByText('Xin chào').waitFor(); await p.waitForTimeout(1200);
  await p.getByRole('button', { name: 'Danh mục', exact: true }).first().click(); await p.mouse.move(900, 500); await p.waitForTimeout(900);
  await p.getByText('Danh mục hàng hoá, dịch vụ', { exact: true }).last().click(); await p.getByRole('button', { name: 'Thêm ngành hàng' }).waitFor(); await p.mouse.move(900, 880); await p.waitForTimeout(900);
}
/** Bấm nút tạo ở cuối cột, thay tên gợi ý, giữ mã gợi ý, bấm Ghi. */
async function taoNhom(t, nut, ten, chup) {
  const p = t.page; await p.getByRole('button', { name: nut }).click(); const h = hop(t); await h.waitFor(); await p.waitForTimeout(400);
  const o = h.locator('input:visible').first(); await o.fill(ten); if (chup) await chup(o);
  await h.getByRole('button', { name: 'Ghi', exact: true }).click(); await h.waitFor({ state: 'hidden' }); await p.locator('.nh3-ma').first().waitFor(); await p.waitForTimeout(800);
}
async function baNhom(t, chup) {
  await taoNhom(t, 'Thêm ngành hàng', 'Bao bì', chup); await taoNhom(t, 'Tạo nhãn mới trong ngành này', 'Túi giấy'); await taoNhom(t, 'Tạo nhóm mới trong nhãn này', 'Túi cỡ nhỏ');
}
async function themHang(t, ten) {
  const p = t.page; await p.getByRole('button', { name: 'Thêm mặt hàng' }).click(); await hop(t).getByText('tự sinh theo nhóm').waitFor();
  await hop(t).locator('input[maxlength="255"]').first().fill(ten); await p.waitForTimeout(1200);
}
export default async (t) => {
  const p = t.page; await vao(t);
  await baNhom(t, (o) => t.chup('start', 1, 'Hộp thêm ngành hàng với tên Bao bì, mã hoá 10 do máy gợi ý', o));
  await t.chup('nhom', 2, 'Ba cột đã có Bao bì, Túi giấy và Túi cỡ nhỏ', p.getByText('Túi cỡ nhỏ', { exact: true }));
  await themHang(t, 'Túi giấy mẫu C'); await hop(t).locator('select').first().selectOption({ label: '8%' }); await p.waitForTimeout(500);
  const ma = hop(t).locator('input.mono').first(); t.so('ma-tu-sinh', await ma.inputValue());
  await t.chup('ma-tu-sinh', 3, 'Món Túi giấy mẫu C, mã 100011001 do phần mềm tự sinh theo nhóm', ma);
  await tiep(t); const dv = hop(t).locator('.unit-pick input').first(); await dv.fill('Cái'); await dv.press('Enter'); await p.waitForTimeout(400);
  await tiep(t); await tiep(t); await hop(t).getByRole('button', { name: 'Tạo bảng giá công ty' }).click();
  const gia = hop(t).locator('tr', { hasText: 'Bảng giá công ty' }).locator('input:visible').first(); await gia.waitFor(); await gia.fill('30000'); await p.keyboard.press('Tab'); await p.waitForTimeout(500);
  await t.chup('gia-ban', 4, 'Giá bán 30.000 ở dòng Bảng giá công ty, cột Cái', gia);
  await tiep(t); await hop(t).getByRole('button', { name: 'Ghi mặt hàng' }).click(); await hop(t).waitFor({ state: 'hidden' }); await p.waitForTimeout(1500);
  await p.reload(); await p.waitForTimeout(2500); await p.getByText('Túi giấy mẫu C', { exact: true }).first().dblclick(); await p.waitForTimeout(1800);
  const dau = (await hop(t).innerText()).match(/\d{9} — Túi giấy mẫu C/); t.so('ma-mo-lai', dau ? dau[0] : '');
  await hop(t).getByText('Giá bán', { exact: true }).first().click(); await p.waitForTimeout(1200);
  const gl = hop(t).locator('tr', { hasText: 'Bảng giá công ty' }); const so = await gl.locator('input:visible').count() ? await gl.locator('input:visible').first().inputValue() : (await gl.innerText()).match(/\d{1,3}(\.\d{3})+/)[0];
  t.so('gia-mo-lai', t.tien(so)); await t.chup('check', 5, 'Mở lại món 100011001 Túi giấy mẫu C, giá bán 30.000', (await gl.locator('input:visible').count()) ? gl.locator('input:visible').first() : gl);
  await t.phieu();
  for (const [o, v] of [['B2', 'Mã 100011001'], ['B3', 'Túi giấy mẫu C'], ['B4', 'Cái'], ['B5', 30000], ['B6', 'Kho cửa hàng 1'], ['B7', 'Chủ cửa hàng']]) await t.dien(o, v);
  t.so('the-hang', await t.o('B9')); await t.chup('result', 6, 'Thẻ hàng đã điền đủ mã, tên, đơn vị, giá, kho và người được sửa giá', p.locator('[data-o=B9]'));
};
export const caSai = async (t) => {
  const p = t.page; await vao(t); await baNhom(t); await themHang(t, 'Sản phẩm A');
  await hop(t).getByRole('button', { name: 'Tiếp tục' }).click(); const loi = hop(t).locator('.alert-bad').first(); await loi.waitFor();
  const chu = (await loi.innerText()).trim(), buoc = /Chưa chọn tên ĐVT/.test(await hop(t).innerText());
  await t.chup('trung-ten', 'ca-sai', 'Gõ tên Sản phẩm A đã có: phần mềm báo trùng với mã SP-A và không cho sang bước sau', loi);
  await hop(t).getByRole('button', { name: 'Huỷ bỏ' }).click(); await p.waitForTimeout(900);
  const co = p.getByRole('button', { name: /^(Đồng ý|Bỏ|Thoát|Đóng không lưu|Có)/ }); if (await p.locator('.modal:visible').count() && await co.count()) await co.last().click();
  await p.goto(t.goc + '/danh-muc/mat-hang'); await p.locator('td:visible', { hasText: 'SP-A' }).first().waitFor(); await p.waitForTimeout(1200);
  const sl = await p.locator('tr:visible', { hasText: 'Sản phẩm A' }).count();
  t.saiDung('Đặt tên trùng món đã có', chu.startsWith('Tên hàng trùng với mã SP-A') && !buoc && sl === 1, `${chu} ${buoc ? 'VẪN SANG bước sau' : 'Không sang bước sau'}; danh sách có ${sl} món tên Sản phẩm A`);
};
