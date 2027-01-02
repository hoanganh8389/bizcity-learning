const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const menu = async (t, ten) => { await t.page.getByRole('button', { name: ten, exact: true }).click(); await t.page.waitForTimeout(900); };
const moDanhMuc = async (t, ten) => { await menu(t, 'Cài đặt'); await t.page.getByRole('button', { name: new RegExp(`^${ten} `) }).click(); await t.page.getByRole('heading', { name: ten }).waitFor(); await t.page.waitForTimeout(600); };
const moThem = async (t) => { await t.page.getByRole('button', { name: 'Thêm', exact: true }).and(t.page.locator('.page button')).first().click(); };
const luu = async (t, ten) => { await t.page.getByRole('button', { name: 'Lưu', exact: true }).click(); await t.page.locator('.tbl').getByText(ten, { exact: true }).waitFor(); await t.page.waitForTimeout(400); };
const themNhan = async (t, ten, mau) => { await moThem(t); await t.page.getByLabel('Tên nhãn').fill(ten); await t.page.getByLabel('Màu').selectOption(mau); await luu(t, ten); };
const ganNhan = async (t, loi, nhan) => {
  const p = t.page; await p.getByRole('option').filter({ hasText: loi }).click(); await p.waitForTimeout(700);
  await p.locator('.dlabels').getByText(nhan).click(); await p.locator('.dchat .hd .tags').getByText(nhan).waitFor();
};
const loc = async (t, nhan) => { const p = t.page; await p.getByRole('button', { name: nhan, exact: true }).click(); await p.waitForTimeout(1200); return t.tien(await p.getByText(/^\d+ liên hệ$/).innerText()); };
const xep = async (t, r, cot, viec, uu = '') => { await t.dien('D' + r, cot); await t.dien('E' + r, viec); if (uu) await t.dien('F' + r, uu); };

export default async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await moDanhMuc(t, 'Nhãn'); await themNhan(t, 'Đang hỏi', 'pri'); await themNhan(t, 'Cần chăm', 'warn');
  await t.chup('start', 1, 'Danh mục Nhãn có hai nhãn Đang hỏi và Cần chăm', p.locator('.tbl'));
  await menu(t, 'Hộp thư'); await ganNhan(t, 'Còn size M không shop?', 'Đang hỏi'); await ganNhan(t, 'Ok em, gửi luôn nhé', 'Cần chăm');
  await t.chup('gan-nhan', 2, 'Hộp thư: Anh Khoa mang nhãn Cần chăm, Nguyễn Thu Hương mang nhãn Đang hỏi', p.locator('.dlist .items'));
  await menu(t, 'Danh bạ'); t.so('app-dang-hoi', await loc(t, 'Đang hỏi')); t.so('app-can-cham', await loc(t, 'Cần chăm'));
  await t.chup('loc-nhan', 3, 'Danh bạ lọc nhãn Cần chăm còn 1 liên hệ là Anh Khoa', p.locator('.tbl'));
  await t.phieu(); await xep(t, 2, 'Cần chăm', 'Gửi bảng giá 20 bộ'); await xep(t, 3, 'Đang hỏi', 'Xem kho size M'); await xep(t, 4, 'Đã mua', 'Hỏi thăm sau 3 ngày');
  await t.chup('xep-cot', 4, 'Bảng cơ hội: mỗi khách đứng ở một cột và có việc tiếp theo', o(t, 'D2'));
  await t.dien('F2', 'x');
  for (const [id, x] of [['dang-hoi', 'B6'], ['da-mua', 'B7'], ['can-cham', 'B8'], ['uu-tien', 'B9'], ['ket-qua', 'B10']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Bảng đủ 3 khách, việc ưu tiên ngày mai là gửi bảng giá cho Anh Khoa', o(t, 'F2'));
};
export const caSai = async (t) => {
  await t.phieu(); await xep(t, 2, 'Cần chăm', 'Gửi bảng giá 20 bộ', 'x'); await xep(t, 3, 'Đang hỏi', 'Xem kho size M', 'x'); await xep(t, 4, 'Đã mua', 'Hỏi thăm sau 3 ngày', 'x');
  await t.chup('viec-nao-cung-gap', 'ca-sai', 'Đánh dấu x cho cả ba khách, phiếu nhắc chỉ chọn 1 việc ưu tiên', o(t, 'B10'));
  const k = await t.o('B10'); t.saiDung('Việc nào cũng ưu tiên', k === 'Chỉ chọn đúng 1 việc ưu tiên', k);
  await t.dien('F3', ''); await t.dien('F4', ''); await t.dien('E3', ''); const g = await t.o('G3');
  t.saiDung('Khách không có việc tiếp theo', g === 'Thiếu việc tiếp theo', g);
};
