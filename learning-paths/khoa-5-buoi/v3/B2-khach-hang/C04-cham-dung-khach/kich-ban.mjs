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
const LOI1 = 'Chào {ten_khach}, món bạn hỏi shop đã ghi lại. Bạn cần thêm ảnh hay số đo thì nhắn shop nhé.';
const LOI2 = 'Chào {ten_khach}, cảm ơn bạn đã mua ở shop. Đồ dùng có vừa ý không? Cần đổi size thì nhắn shop nhé.';
const themTin = async (t, ten, loi) => { await moThem(t); await t.page.getByLabel('Tên', { exact: true }).fill(ten); await t.page.getByLabel(/^Nội dung/).fill(loi); };
const chonLoi = async (t, ...v) => { for (const [i, x] of v.entries()) if (x !== '') await t.dien('E' + (i + 2), x); };

export default async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await moDanhMuc(t, 'Nhãn'); await themNhan(t, 'Đang hỏi', 'pri');
  await t.chup('start', 1, 'Danh mục Nhãn đã có nhãn Đang hỏi do shop tự tạo', p.locator('.tbl'));
  await menu(t, 'Hộp thư'); await ganNhan(t, 'Còn size M không shop?', 'Đang hỏi'); await ganNhan(t, 'Ok em, gửi luôn nhé', 'Đang hỏi');
  await t.chup('gan-nhan', 2, 'Hai hội thoại của Anh Khoa và Nguyễn Thu Hương đều có nhãn Đang hỏi', p.locator('.dlist .items'));
  await menu(t, 'Danh bạ'); t.so('loc-dang-hoi', await loc(t, 'Đang hỏi'));
  await t.chup('loc-nhom', 3, 'Danh bạ lọc theo nhãn Đang hỏi còn 2 liên hệ', p.getByRole('button', { name: 'Đang hỏi', exact: true }));
  await moDanhMuc(t, 'Tin nhắn nhanh');
  await themTin(t, 'Lời 1 - Khách đang hỏi', LOI1); await luu(t, 'Lời 1 - Khách đang hỏi');
  await themTin(t, 'Lời 2 - Khách đã mua', LOI2); await luu(t, 'Lời 2 - Khách đã mua');
  t.so('loi-nhan', await p.locator('.tbl tbody tr').count());
  await t.chup('loi-nhan', 4, 'Danh mục Tin nhắn nhanh có hai lời nhắn: một cho khách đang hỏi, một cho khách đã mua', p.locator('.tbl'));
  await t.phieu(); await chonLoi(t, 1, 1, 2, '', 2);
  for (const [id, x] of [['nhan-loi-1', 'B8'], ['nhan-loi-2', 'B9'], ['bi-loai', 'B10'], ['ket-qua', 'B11']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phiếu chọn lời nhắn cho 5 khách, Anh Bình từ chối nên bị loại', o(t, 'F5'));
};
export const caSai = async (t) => {
  await t.phieu(); await chonLoi(t, 1, 1, 2, 2, 2);
  await t.chup('nhan-nguoi-tu-choi', 'ca-sai', 'Chọn lời 2 cho Anh Bình đã từ chối, phiếu báo Sai', o(t, 'F5'));
  const f = await t.o('F5'), k = await t.o('B11');
  t.saiDung('Nhắn cho người đã từ chối', f === 'Sai: khách đã từ chối' && k === 'Phải bỏ người đã từ chối', `${f}; ${k}`);
  await t.dien('E5', ''); await t.dien('E2', 2); const s = await t.o('F2');
  t.saiDung('Gửi lời cảm ơn mua hàng cho khách mới hỏi', s === 'Sai lời nhắn', s);
};
