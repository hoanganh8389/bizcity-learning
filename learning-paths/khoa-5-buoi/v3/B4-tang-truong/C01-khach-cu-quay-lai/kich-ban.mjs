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
const LOI = 'Chào {ten_khach}, lâu rồi shop chưa gặp bạn. Shop có vài mẫu mới, bạn muốn xem ảnh thì nhắn lại nhé. Không tiện nhận tin thì báo shop, shop sẽ dừng.';

export default async (t) => {
  const p = t.page;
  await t.phieu(); await t.dien('B8', 30);
  t.so('qua-moc', await t.o('B9'));
  await t.chup('start', 1, 'Phiếu 5 khách, mốc 30 ngày, có 2 khách lâu chưa mua', o(t, 'B9'));
  await t.dien('E2', 'x'); await t.dien('E6', 'x');
  t.so('duoc-moi', await t.o('B10')); t.so('bi-loai', await t.o('B11'));
  await t.chup('chon-moi', 2, 'Đánh dấu mời Anh Khoa và Cô Chi, Anh Bình từ chối nên bị loại', o(t, 'F6'));
  await t.dien('B12', 1); await t.dien('B14', 14);
  t.so('ty-le', await t.o('B13')); t.so('ket-qua', await t.o('B15'));
  await t.chup('result', 3, 'Mục tiêu 1 trong 2 khách quay lại, tức 50%, đếm lại sau 14 ngày', o(t, 'B15'));
  t.quayLaiApp();
  await t.mo('/#/inbox'); await moDanhMuc(t, 'Nhãn'); await themNhan(t, 'Mời quay lại', 'warn');
  await menu(t, 'Hộp thư'); await ganNhan(t, 'Ok em, gửi luôn nhé', 'Mời quay lại');
  await menu(t, 'Danh bạ'); t.so('nhan-app', await loc(t, 'Mời quay lại'));
  await t.chup('loc-nhan', 4, 'Danh bạ lọc nhãn Mời quay lại còn 1 liên hệ là Anh Khoa', p.locator('.tbl'));
  await moDanhMuc(t, 'Tin nhắn nhanh'); await moThem(t);
  await p.getByLabel('Tên', { exact: true }).fill('Mời khách cũ quay lại'); await p.getByLabel(/^Nội dung/).fill(LOI);
  await t.chup('loi-moi', 5, 'Lời mời khách cũ quay lại đang soạn trong Tin nhắn nhanh', p.getByLabel(/^Nội dung/));
  await luu(t, 'Mời khách cũ quay lại'); t.so('loi-moi', await p.locator('.tbl tbody tr').count());
  await t.chup('check', 6, 'Lời mời đã lưu trong danh mục Tin nhắn nhanh, chưa gửi cho ai', p.locator('.tbl'));
};
export const caSai = async (t) => {
  await t.phieu(); await t.dien('B8', 30); await t.dien('E2', 'x'); await t.dien('E6', 'x'); await t.dien('B12', 1); await t.dien('B14', 14);
  await t.dien('D6', 'Từ chối');
  await t.chup('moi-nguoi-tu-choi', 'ca-sai', 'Cô Chi đổi sang từ chối mà vẫn còn dấu mời, phiếu báo Sai', o(t, 'F6'));
  const f = await t.o('F6'), k = await t.o('B15');
  t.saiDung('Mời người đã từ chối', f === 'Sai: khách đã từ chối' && k === 'Phải bỏ người đã từ chối', `${f}; ${k}`);
  await t.dien('E6', ''); const m = await t.o('B10'); t.saiDung('Bỏ dấu mời thì danh sách giảm', m === 1, `còn ${m} khách được mời`);
};
