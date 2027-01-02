const GHI = 'KH01. Biết shop từ: bạn giới thiệu. Đồng ý nhận tin, hỏi ngày 2/1/2027.';
const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dong = async (t, r, ...v) => { for (const [i, c] of [...'ABCD'].entries()) await t.dien(c + r, v[i]); };
const danhBa = async (t) => { const p = t.page; await p.getByRole('button', { name: 'Danh bạ', exact: true }).click(); await p.locator('.tbl').waitFor(); await p.waitForTimeout(800); };
const moKhach = async (t, ten) => { await danhBa(t); await t.page.locator('.tbl').getByText(ten).first().click(); await t.page.getByText('Thông tin đã lưu').waitFor(); await t.page.waitForTimeout(800); };

export default async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await danhBa(t);
  const dem = p.getByText(/^\d+ liên hệ$/);
  t.so('tren-phan-mem', t.tien(await dem.innerText()));
  await t.chup('start', 1, 'Danh bạ trên phần mềm có 2 liên hệ: Anh Khoa và Nguyễn Thu Hương', p.locator('.tbl'));
  await moKhach(t, 'Anh Khoa - sỉ HN');
  await t.chup('mot-khach', 2, 'Trang của Anh Khoa cho biết khách nhắn từ Zalo cá nhân', p.locator('.card').filter({ hasText: 'Danh tính (1)' }));
  await p.getByRole('button', { name: 'Nhắn tin' }).click();
  await p.getByRole('button', { name: 'Ghi chú nội bộ' }).click();
  await p.getByLabel('Soạn ghi chú nội bộ').fill(GHI);
  await p.getByRole('button', { name: 'Lưu ghi chú' }).click();
  const ghi = p.locator('.msgs .note').filter({ hasText: 'KH01' }); await ghi.waitFor();
  t.so('ghi-chu', (await ghi.innerText()).match(/Đồng ý nhận tin/)?.[0] ?? '');
  await t.chup('ghi-chu', 3, 'Ghi chú nội bộ màu vàng trong hội thoại của Anh Khoa: mã, nguồn, đã đồng ý nhận tin', ghi);
  await t.phieu();
  await dong(t, 2, 'KH01', 'Anh Khoa', 'Bạn giới thiệu', 'Đồng ý'); await dong(t, 3, 'KH02', 'Nguyễn Thu Hương', 'Facebook', 'Đồng ý');
  await t.chup('hai-khach', 4, 'Phiếu đã có hai khách đang có trên phần mềm, cả hai dòng báo Đủ', o(t, 'E3'));
  await dong(t, 4, 'KH03', 'Chị An', 'Ghé cửa hàng', 'Đồng ý');
  for (const [id, x] of [['ghi-du', 'B8'], ['cho-nhan', 'B9'], ['ket-qua', 'B10']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Sổ có ba khách, mỗi khách một mã, một nguồn và câu trả lời có cho nhắn tin không', o(t, 'B10'));
};
export const caSai = async (t) => {
  await t.phieu();
  await dong(t, 2, 'KH01', 'Anh Khoa', 'Bạn giới thiệu', 'Đồng ý'); await dong(t, 3, 'KH02', 'Nguyễn Thu Hương', 'Facebook', 'Đồng ý'); await dong(t, 4, 'KH02', 'Chị An', 'Ghé cửa hàng', 'Đồng ý');
  await t.chup('trung-ma', 'ca-sai', 'Chị An dùng lại mã KH02, phiếu báo Trùng mã ở cả hai dòng', o(t, 'E4'));
  const a = await t.o('E3'), b = await t.o('E4'), k = await t.o('B10');
  t.saiDung('Hai khách dùng chung một mã', a === 'Trùng mã' && b === 'Trùng mã' && k === 'Có mã bị trùng, sửa lại', `${a}, ${b}; ${k}`);
  await dong(t, 4, 'KH03', 'Chị An', 'Ghé cửa hàng', 'Chắc là được'); const c = await t.o('E4');
  t.saiDung('Chưa hỏi mà tự cho là khách đồng ý', c === 'Chưa hỏi khách', c);
};
