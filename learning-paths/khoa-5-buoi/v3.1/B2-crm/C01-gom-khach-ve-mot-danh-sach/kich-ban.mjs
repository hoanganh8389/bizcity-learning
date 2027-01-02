const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dong = async (t, r, ...v) => { for (const [i, c] of [...'ABCDEF'].entries()) if (v[i]) await t.dien(c + r, v[i]); };
const danhBa = async (t) => { const p = t.page; await p.getByRole('button', { name: 'Danh bạ', exact: true }).click(); await p.locator('.tbl').waitFor(); await p.waitForTimeout(900); };
const bang = (t) => [t.page.locator('.tbl'), t.page.getByText(/^\d+ liên hệ$/)];
const dem = async (t) => t.tien(await t.page.getByText(/^\d+ liên hệ$/).innerText());
const moPhieuThem = async (t, ten, so) => {
  const p = t.page; await p.getByRole('button', { name: 'Thêm khách', exact: true }).click();
  await p.getByLabel('Tên khách *').fill(ten); await p.getByLabel('Số điện thoại', { exact: true }).fill(so);
};
const nutThem = (t) => t.page.getByRole('button', { name: 'Thêm', exact: true }).last();
const them = async (t, ten, so) => { await moPhieuThem(t, ten, so); await nutThem(t).click(); await t.page.getByRole('heading', { name: ten }).waitFor(); await t.page.waitForTimeout(600); };
const quyen = async (t, nut, thanh) => { const p = t.page; await p.getByRole('button', { name: nut }).click(); await the(t).getByText(thanh, { exact: true }).waitFor(); await p.waitForTimeout(400); };
const the = (t) => t.page.locator('.card').filter({ hasText: 'Nhận tin chào hàng' });
const DUNG = ['Chị Dung', '0909 000 101', 'Sổ tay ở quầy', 'Đã mua', 'Hóa đơn 28/12', 'Đồng ý'];
const PHONG = ['Anh Phong', '0909 000 102', 'Điện thoại nhân viên', 'Đang hỏi', '', 'Từ chối'];
const KHOA = ['Anh Khoa', 'Zalo: Anh Khoa - sỉ HN', 'Zalo của shop', 'Đang hỏi', '', 'Chưa hỏi'];
const HUONG = ['Nguyễn Thu Hương', 'Facebook: Thu Hương', 'Bình luận Facebook', 'Đang hỏi', '', 'Chưa hỏi'];

export default async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await danhBa(t); t.so('ban-dau', await dem(t));
  await t.chup('start', 1, 'Danh bạ ban đầu có 2 liên hệ là hai khách đã nhắn tin cho shop', bang(t));
  await moPhieuThem(t, 'Chị Dung', '0909 000 101');
  await t.chup('them-khach', 2, 'Phiếu Thêm khách đã gõ tên và số điện thoại của Chị Dung', [p.getByLabel('Tên khách *'), p.getByLabel('Số điện thoại', { exact: true })]);
  await nutThem(t).click(); await p.getByRole('heading', { name: 'Chị Dung' }).waitFor();
  await quyen(t, 'Khách đồng ý nhận tin', 'Đồng ý nhận');
  await t.chup('quyen-nhan', 3, 'Hồ sơ Chị Dung: mục Nhận tin chào hàng ghi Đồng ý nhận', the(t));
  await danhBa(t); await them(t, 'Anh Phong', '0909 000 102'); await quyen(t, 'Khách từ chối nhận tin', 'Từ chối nhận');
  await danhBa(t); t.so('sau-them', await dem(t));
  const loc = p.getByRole('button', { name: 'Khách từ chối nhận tin', exact: true }); await loc.click(); await p.waitForTimeout(1000); t.so('tu-choi-app', await dem(t)); await loc.click(); await p.waitForTimeout(1000);
  await t.chup('danh-ba', 4, 'Danh bạ có 4 liên hệ, Anh Phong mang dấu Không nhận tin chào hàng', bang(t));
  await t.phieu(); for (const [i, k] of [KHOA, HUONG, DUNG, PHONG].entries()) await dong(t, i + 2, ...k);
  for (const [id, x] of [['ghi-du', 'B10'], ['dang-hoi', 'B11'], ['da-mua', 'B12'], ['duoc-nhan', 'B13'], ['phai-hoi', 'B14'], ['ket-qua', 'B16']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phiếu có 4 khách đủ nguồn, nhóm và quyền nhắn tin, kết quả Danh sách dùng được', [o(t, 'A10'), o(t, 'B16')]);
};
export const caSai = async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await danhBa(t); await them(t, 'Chị Dung', '0909 000 101'); await quyen(t, 'Khách đồng ý nhận tin', 'Đồng ý nhận'); await danhBa(t); await them(t, 'Anh Phong', '0909 000 102'); await quyen(t, 'Khách từ chối nhận tin', 'Từ chối nhận'); await danhBa(t);
  await moPhieuThem(t, 'Dung áo len', '0909000101'); await nutThem(t).click();
  const bao = p.getByText(/đã là của một khách trong danh bạ/); await bao.waitFor();
  await t.chup('trung-so', 'ca-sai', 'Thêm lại số của Chị Dung dưới tên khác, phần mềm báo số đã là của một khách', bao);
  const mo = await nutThem(t).isDisabled(); await p.getByRole('button', { name: 'Huỷ', exact: true }).last().click(); await p.waitForTimeout(700); const n = await dem(t);
  t.saiDung('Thêm một khách hai lần bằng cùng số điện thoại', mo && n === 4, `nút Thêm ${mo ? 'mờ đi' : 'VẪN BẤM ĐƯỢC'}, danh bạ vẫn ${n} liên hệ`);
  await t.phieu(); await dong(t, 2, ...DUNG.with(4, '')); const a = await t.o('G2');
  t.saiDung('Xếp vào Đã mua khi chưa có căn cứ', a === 'Chưa có căn cứ đã mua', a);
  await dong(t, 2, ...DUNG); await dong(t, 3, ...DUNG.with(0, 'Dung áo len')); const b = await t.o('G3'), k = await t.o('B16');
  t.saiDung('Ghi một khách hai dòng trên phiếu', b === 'Trùng khách' && k === 'Có khách bị ghi hai lần', `${b}; ${k}`);
};
