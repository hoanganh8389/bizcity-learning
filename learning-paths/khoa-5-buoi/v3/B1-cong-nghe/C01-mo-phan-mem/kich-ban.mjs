const dangNhap = async (t, mk) => {
  const o = t.page.locator('.login-card input'); await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(mk);
  await t.page.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
};
const ten = async (t) => { await t.page.getByText('Xin chào').waitFor(); await t.page.waitForTimeout(1200); return (await t.page.getByText('Cửa hàng An Việt (mẫu)', { exact: true }).last().innerText()).trim(); };
export default async (t) => {
  const p = t.page, mk = t.env('SEED_ADMIN_PASSWORD');
  await t.mo('/'); await p.locator('.login-card').waitFor();
  await t.chup('start', 1, 'Trang Đăng nhập ERP với ba ô Mã đơn vị, Email và Mật khẩu còn trống', p.locator('.login-card'));
  await dangNhap(t, mk); t.so('ten', await ten(t));
  await t.chup('ten-doanh-nghiep', 2, 'Trang Tổng quan sau khi đăng nhập, tên Cửa hàng An Việt (mẫu) dưới lời chào', p.getByText('Cửa hàng An Việt (mẫu)', { exact: true }).last());
  const pb = p.getByText(/^Open Silk phiên bản/).last();
  t.so('phien-ban', (await pb.innerText()).replace('Open Silk phiên bản', '').trim()); t.so('dia-chi', new URL(p.url()).host);
  await t.chup('result', 3, 'Số phiên bản Open Silk 0.8.0 ở góc dưới bên phải', pb);
  await p.getByRole('button', { name: 'Tài khoản Quản trị' }).click();
  const thoat = p.getByRole('menuitem', { name: 'Đăng xuất' });
  await t.chup('dang-xuat', 4, 'Bấm vòng tròn QT, nút Đăng xuất ở cuối bảng vừa mở', thoat);
  await thoat.click(); await p.locator('.login-card').waitFor(); t.so('sau-thoat', (await p.locator('h1').innerText()).trim());
  await dangNhap(t, mk); t.so('vao-lai', await ten(t));
  await t.chup('check', 5, 'Vào lại phần mềm, tên Cửa hàng An Việt (mẫu) vẫn đúng', p.getByText('Cửa hàng An Việt (mẫu)', { exact: true }).last());
};
export const caSai = async (t) => {
  const p = t.page; await t.mo('/'); await dangNhap(t, 'sai-mat-khau');
  const loi = p.locator('.login-card .alert-bad'); await loi.waitFor(); const chu = (await loi.innerText()).trim();
  await t.chup('sai-mat-khau', 'ca-sai', 'Gõ sai mật khẩu: dòng đỏ Email hoặc mật khẩu không đúng, vẫn ở trang đăng nhập', loi);
  await t.mo('/bang-dieu-khien'); await p.waitForTimeout(1000); const ngoai = new URL(p.url()).pathname === '/dang-nhap';
  t.saiDung('Sai mật khẩu', chu === 'Email hoặc mật khẩu không đúng' && ngoai, `${chu}; mở thẳng trang trong ${ngoai ? 'vẫn bị đưa về trang đăng nhập' : 'VÀO ĐƯỢC'}`);
};
