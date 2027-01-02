const moKhach = async (t, ten) => {
  const p = t.page;
  await t.mo('/#/inbox'); await p.getByRole('button', { name: 'Danh bạ', exact: true }).click();
  await p.locator('.tbl').getByText(ten).first().click(); await p.getByText('Thông tin đã lưu').waitFor(); await p.waitForTimeout(800);
};
const the = (p) => p.locator('.card').filter({ hasText: 'Thông tin đã lưu' });
const dien = async (t, r, nhuCau, buoc) => { await t.dien('D' + r, nhuCau); await t.dien('E' + r, buoc); };
const o = (t, x) => t.page.locator(`[data-o=${x}]`);

export default async (t) => {
  const p = t.page;
  await moKhach(t, 'Anh Khoa - sỉ HN');
  await t.chup('start', 1, 'Trang của Anh Khoa trên phần mềm, bên phải là tin nhắn hỏi 20 bộ và giá sỉ', p.getByText('Anh lấy 20 bộ'));
  await p.getByRole('button', { name: 'Thêm thông tin' }).click();
  await p.getByLabel('Loại').selectOption({ label: 'Nhu cầu' });
  await p.getByLabel('Giá trị').fill('20 bộ, hỏi giá sỉ');
  await t.chup('them-nhu-cau', 2, 'Hộp Thêm thông tin, Loại là Nhu cầu, Giá trị là 20 bộ, hỏi giá sỉ', p.getByLabel('Giá trị'));
  await p.getByRole('button', { name: 'Lưu', exact: true }).click();
  await the(p).getByText('20 bộ, hỏi giá sỉ').waitFor();
  const dong = (await the(p).innerText()).split('\n').map((s) => s.trim()).filter(Boolean);
  t.so('nhu-cau', dong[dong.indexOf('Nhu cầu') + 1]);
  await t.chup('da-luu', 3, 'Mục Thông tin đã lưu của Anh Khoa có dòng Nhu cầu', the(p));
  await p.getByRole('button', { name: 'Nhắn tin' }).click();
  await p.locator('.dlabels').getByText('Chờ phản hồi').click();
  await p.locator('.dchat .hd .tags').getByText('Chờ phản hồi').waitFor();
  t.so('nhan', (await p.locator('.dchat .hd .tags').innerText()).replace(/[^\p{L} ]/gu, '').trim());
  await t.chup('gan-nhan', 4, 'Hội thoại của Anh Khoa đã có nhãn Chờ phản hồi dưới tên', p.locator('.dchat .hd .tags'));
  await t.phieu();
  await dien(t, 2, '20 bộ, giá sỉ', 'Đang hỏi'); await dien(t, 3, 'Váy hoa size M', 'Đang hỏi'); await dien(t, 4, 'Kẹp tóc', 'Đã mua'); await dien(t, 5, 'Chưa biết', 'Mới');
  for (const [id, x] of [['moi', 'B7'], ['dang-hoi', 'B8'], ['da-mua', 'B9'], ['chua-biet', 'B10'], ['ket-qua', 'B11']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phiếu bốn khách: hai đang hỏi, một đã mua, một mới và chưa biết nhu cầu', o(t, 'B11'));
};
export const caSai = async (t) => {
  const p = t.page;
  await moKhach(t, 'Nguyễn Thu Hương');
  await p.getByRole('button', { name: 'Thêm thông tin' }).click(); await p.getByLabel('Loại').selectOption({ label: 'Nhu cầu' });
  const khoa = await p.getByRole('button', { name: 'Lưu', exact: true }).isDisabled();
  t.saiDung('Để trống nhu cầu trên phần mềm', khoa, khoa ? 'nút Lưu bị khoá khi ô Giá trị trống' : 'nút Lưu vẫn bấm được');
  await t.phieu();
  await dien(t, 2, '20 bộ, giá sỉ', 'Đang hỏi'); await dien(t, 3, 'Váy hoa size M', 'Đang hỏi'); await dien(t, 4, 'Kẹp tóc', 'Đã mua'); await dien(t, 5, 'Áo khoác', 'Đang hỏi');
  await t.chup('doan-nhu-cau', 'ca-sai', 'Dòng Anh Bình chỉ có tên mà ghi nhu cầu Áo khoác, phiếu báo chưa có căn cứ', o(t, 'F5'));
  const f = await t.o('F5'), k = await t.o('B11');
  t.saiDung('Đoán nhu cầu của khách chỉ có tên', f === 'Chưa có căn cứ, ghi Chưa biết' && k === 'Còn dòng phải sửa', `${f}; ${k}`);
};
