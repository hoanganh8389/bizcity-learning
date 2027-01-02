// Chạy trên bản Kiot có tài khoản thật (--ban 5): bài bằng tài khoản chủ, ca sai bằng tài khoản thu ngân.
const SUA = '/#/kiot.gia/form/2'; // địa chỉ trang sửa giá mà người học chép ở bước 2
const nutSua = (x) => x.getByRole('button', { name: 'Sửa giá bán' });
const thietLap = async (p) => { await p.getByRole('button', { name: 'Thiết lập', exact: true }).click(); await p.getByText('Cấu hình QR', { exact: true }).waitFor(); await p.waitForTimeout(400); };
const mucGia = (p) => p.getByText('Giá bán', { exact: true });
const nguoi = (p) => p.getByRole('button', { name: /Nhân viên phụ trách/ });
async function dangNhap(t, ma) {
  const p = t.page; await p.getByLabel('Email').fill(`${ma}@an-viet.example`); await p.locator('input[type=password]').fill(t.env('LAB_PW'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByRole('combobox', { name: 'Tìm sản phẩm' }).waitFor(); await p.waitForTimeout(1200);
}
async function trangSua(t) {
  const p = t.page; await mucGia(p).first().click(); await p.getByText('50.000,0000', { exact: true }).click(); await nutSua(p).click();
  const o = p.getByLabel(/^Giá gồm VAT/); await o.waitFor(); if (!p.url().endsWith(SUA)) throw new Error(`Địa chỉ trang sửa giá đổi: ${p.url()}`);
  return { o, h: p.getByRole('dialog') };
}
export default async (t) => {
  const p = t.page; await t.mo('/#/ban-hang'); await dangNhap(t, 'chu'); await thietLap(p);
  if (!/Chủ quán An/.test(await nguoi(p).innerText())) throw new Error('Không phải tài khoản chủ');
  await t.chup('start', 1, 'Tài khoản chủ mở Thiết lập và thấy mục Giá bán trong cột Danh mục', mucGia(p));
  const { o, h } = await trangSua(t);
  t.so('vai-chu', (await o.isEditable()) && (await nutSua(h).isEnabled()) ? 'Được sửa' : 'Không được sửa');
  await t.chup('quyen-chu', 2, 'Trang sửa giá của tài khoản chủ: ô giá gõ được, nút Sửa giá bán bấm được', o);
  await h.getByRole('button', { name: 'Huỷ' }).click();
  await t.phieu();
  const dong = async (r, ...v) => { for (const [i, c] of [...'BCEF'].entries()) if (v[i]) await t.dien(c + r, v[i]); };
  await dong(2, 'Anh Thành làm web', 'Anh Thành làm web', 'Chờ', 'Anh Thành, 09/01'); await dong(3, 'Chủ cửa hàng', 'Anh Nam giữ máy', 'Chờ', 'Anh Nam, 09/01');
  await t.chup('ten-mien', 3, 'Phiếu đã ghi tên miền và máy chủ, cả hai đang chờ kiểm', p.locator('[data-o=G2]'));
  await dong(4, 'Chủ cửa hàng', 'Chủ cửa hàng', 'Đã kiểm'); await dong(5, 'Chủ cửa hàng', 'Anh Nam giữ máy', 'Chờ', 'Anh Nam, 09/01');
  for (const [id, x] of [['da-kiem', 'B7'], ['con-cho', 'B8'], ['ket-qua', 'B9']]) t.so(id, await t.o(x));
  await t.chup('result', 4, 'Phiếu 4 quyền đầy đủ: 1 quyền đã kiểm, 3 việc còn chờ', p.locator('[data-o=B9]'));
};
export const caSai = async (t) => {
  const p = t.page; await t.mo('/#/ban-hang'); await dangNhap(t, 'chu'); await thietLap(p);
  await (await trangSua(t)).h.getByRole('button', { name: 'Huỷ' }).click();
  await t.mo('/#/ban-hang'); await nguoi(p).click(); await p.getByRole('button', { name: 'Đăng xuất' }).click();
  await dangNhap(t, 'thungan'); await t.mo(SUA); await p.waitForTimeout(2500);
  const ten = (await nguoi(p).innerText()).split('\n').at(-1), moDuoc = await p.getByLabel(/^Giá gồm VAT/).count(), ve = p.url().endsWith('/#/ban-hang');
  await thietLap(p); const muc = await mucGia(p).count();
  await t.chup('thu-ngan-bi-chan', 'ca-sai', 'Tài khoản thu ngân bị đưa về màn Bán hàng, Thiết lập không có mục Giá bán', p.getByRole('button', { name: 'Thiết lập', exact: true }));
  t.saiDung('Thu ngân thử vào sửa giá', /Thu ngân/.test(ten) && !moDuoc && ve && !muc, `${ten}: ${ve ? 'bị đưa về màn Bán hàng' : `ở ${new URL(p.url()).hash}`}; trang sửa giá ${moDuoc ? 'MỞ ĐƯỢC' : 'không mở'}; Thiết lập ${muc ? 'CÓ' : 'không có'} mục Giá bán`);
};
