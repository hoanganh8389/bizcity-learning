import { napKhach } from './nap-khach.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const menu = async (t, ten) => { await t.page.getByRole('button', { name: ten, exact: true }).click(); await t.page.waitForTimeout(900); };
const LOI = ', món bạn hỏi shop đã ghi lại. Bạn cần thêm ảnh hay số đo thì nhắn shop nhé.';
const MAU = 'Mẫu 1 - Khách đang hỏi';
// tin nhận diện khách trong Hộp thư; gọi = tên viết trong tin; thua = phần ghi chú phải xóa sau khi chèn mẫu
const KHACH = [{ tin: 'Áo len này có màu be không shop?', goi: 'Chị An' }, { tin: 'Còn size M không shop?', goi: 'Nguyễn Thu Hương' }, { tin: 'Ok em, gửi luôn nhé', goi: 'Anh Khoa', thua: ' - sỉ HN' }];
const chon = async (t, k) => { await t.page.getByRole('option').filter({ hasText: k.tin }).click(); await t.page.waitForTimeout(600); };
const soan = (t) => t.page.locator('#composer');
/** Đếm thao tác thật mà trang nhận được: lần bấm chuột và số ký tự được gõ vào ô. */
const batDem = (t) => t.page.evaluate(() => {
  const d = { bam: 0, ky_tu: 0 }; globalThis.demThaoTac = d;
  addEventListener('click', (e) => { if (e.isTrusted) d.bam++; }, true);
  addEventListener('input', (e) => { if (e.isTrusted && e.data) d.ky_tu += [...e.data].length; }, true);
});
const layDem = (t) => t.page.evaluate(() => { const d = { ...globalThis.demThaoTac }; Object.assign(globalThis.demThaoTac, { bam: 0, ky_tu: 0 }); return d; });
const go = async (t, l, s) => { await l.click(); await l.pressSequentially(s); };
const danhDau = async (t, cot, ...v) => { for (const [i, x] of v.entries()) if (x) await t.dien(cot + (i + 2), x); };

export default async (t) => {
  const p = t.page;
  await napKhach(`http://127.0.0.1:${t.env('API_PORT')}`);
  await t.mo('/#/contacts'); await p.getByRole('button', { name: 'Đang hỏi', exact: true }).click(); await p.waitForTimeout(1200);
  t.so('nhom-dang-hoi', t.tien(await p.getByText(/^\d+ liên hệ$/).innerText()));
  await t.chup('loc-nhom', 1, 'Danh bạ lọc nhãn Đang hỏi còn 4 liên hệ, Anh Bình có thêm nhãn Từ chối nhận tin', p.locator('.tbl tbody tr').filter({ hasText: 'Anh Bình' }));

  await batDem(t); await menu(t, 'Hộp thư');
  for (const k of KHACH) { await chon(t, k); await go(t, soan(t), `Chào ${k.goi}${LOI}`); }
  const cu = await layDem(t);
  await t.chup('cach-cu', 2, 'Tin viết tay từ đầu cho Anh Khoa nằm trong ô soạn, chưa gửi', p.locator('.dinput'));
  for (const k of KHACH) { await chon(t, k); await soan(t).click(); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete'); if (await soan(t).inputValue()) throw new Error('Ô soạn chưa trống'); }

  await layDem(t); await menu(t, 'Cài đặt'); await p.getByRole('button', { name: /^Tin nhắn nhanh / }).click(); await p.getByRole('heading', { name: 'Tin nhắn nhanh' }).waitFor();
  await p.getByRole('button', { name: 'Thêm', exact: true }).and(p.locator('.page button')).first().click();
  await go(t, p.getByLabel('Tên', { exact: true }), MAU); await go(t, p.getByLabel(/^Nội dung/), `Chào {ten_khach}${LOI}`);
  await p.getByRole('button', { name: 'Lưu', exact: true }).click(); await p.locator('.tbl').getByText(MAU, { exact: true }).waitFor();
  const vietMau = await layDem(t); t.so('so-mau', await p.locator('.tbl tbody tr').count());
  await t.chup('mau', 3, 'Danh mục Tin nhắn nhanh có một mẫu cho khách đang hỏi', p.locator('.tbl'));

  await menu(t, 'Hộp thư'); let suaTen = 0;
  for (const k of KHACH) {
    await chon(t, k); await p.getByRole('button', { name: 'Tin nhắn nhanh', exact: true }).click(); await p.locator('.pitem').filter({ hasText: MAU }).click();
    if (k.thua) { await soan(t).click(); await p.keyboard.press('Control+Home'); for (let i = 0; i < `Chào ${k.goi}`.length; i++) await p.keyboard.press('ArrowRight'); for (let i = 0; i < k.thua.length; i++) await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Delete'); suaTen++; }
  }
  const dungMau = await layDem(t);
  let dung = 0, gui = 0;
  for (const k of KHACH) { await chon(t, k); if (await soan(t).inputValue() === `Chào ${k.goi}${LOI}`) dung++; gui += await p.locator('.msgs').getByText('món bạn hỏi shop đã ghi lại').count(); }
  t.so('nhap-moi', dung); t.so('da-gui', gui);
  await chon(t, KHACH[0]);
  await t.chup('cach-moi', 4, 'Mẫu đã chèn vào ô soạn của Chị An, tên khách được điền sẵn, chưa gửi', p.locator('.dinput'));
  t.ghi(`thao-tac ${JSON.stringify({ n: KHACH.length, cach_cu: cu, cach_moi: { viet_mau: vietMau, dung_mau: { ...dungMau, lan_sua_ten: suaTen } } })}`);

  await t.phieu(); await danhDau(t, 'E', 'Đ', 'Đ', 'Đ'); await danhDau(t, 'G', 'Đ', 'Đ', 'Đ'); await t.dien('B13', 6); await t.dien('C13', 4);
  for (const [id, x] of [['du-dieu-kien', 'C9'], ['bi-loai', 'C10'], ['ns-cu', 'B14'], ['ns-moi', 'C14'], ['he-so', 'C15'], ['ket-luan', 'C16']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phiếu với số phút ví dụ 6 và 4: cả hai cách đúng 3 hồ sơ, hệ số 1,5', [o(t, 'A13'), o(t, 'C15')]);
};
export const caSai = async (t) => {
  await t.phieu(); await danhDau(t, 'E', 'Đ', 'Đ', 'Đ'); await danhDau(t, 'G', 'Đ', 'Đ', 'Đ', 'Đ'); await t.dien('B13', 6); await t.dien('C13', 4);
  await t.chup('nhan-nguoi-tu-choi', 'ca-sai', 'Soạn nhanh cho cả Anh Bình đã từ chối, phiếu báo Sai và không tính hồ sơ đó', o(t, 'H5'));
  const doc = async (d) => [await t.o(d), await t.o('C11'), await t.o('C12'), await t.o('C14'), await t.o('C15'), await t.o('C16')];
  const xem = ([d, dung, loi, ns, hs, kl], cho) => [d === cho && dung === 3 && loi === 1 && ns === 0.75 && hs === 'Sửa lỗi trước' && kl === 'Có hồ sơ sai, sửa rồi mới so', `${d}; đúng ${dung}, lỗi ${loi}, năng suất ${ns}; ${kl}`];
  t.saiDung('Soạn cho người đã từ chối không được tính vào năng suất', ...xem(await doc('H5'), 'Sai: khách đã từ chối'));
  await t.dien('G5', ''); await t.dien('G6', 'Đ');
  t.saiDung('Dùng mẫu của khách đang hỏi cho khách đã mua không được tính', ...xem(await doc('H6'), 'Sai nhóm'));
};
