import { moCa, moMenu, themHang } from '../../kich-ban/kiot.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dangNhap = async (t, ai) => {
  const p = t.page; await t.mo('/#/ban-hang'); await p.getByLabel('Email').fill(`${ai}@an-viet.example`); await p.locator('input[type=password]').fill(t.env('LAB_PW'));
  await p.keyboard.press('Enter'); await p.getByRole('combobox', { name: 'Quầy' }).first().waitFor(); await p.waitForTimeout(800);
};
/** Chủ bật tích điểm và lập luật 100.000đ = 1 điểm trên phần mềm. */
const batTichDiem = async (t, chup = async () => {}) => {
  const p = t.page, h = p.getByRole('dialog'); await moMenu(t, 'Thiết lập', 'Cài đặt'); await p.getByText('Tích điểm', { exact: true }).first().click();
  await p.getByLabel('Tích điểm khi bán ở quầy').check(); await p.getByRole('button', { name: 'Lưu cài đặt và hạng' }).click(); await p.getByText('Đã lưu cài đặt và hạng.').waitFor();
  await p.getByRole('button', { name: 'Lập chương trình điểm' }).click();
  await h.getByRole('textbox', { name: 'Mã chương trình' }).fill('DIEM100'); await h.getByRole('textbox', { name: 'Tên chương trình' }).fill('100.000đ được 1 điểm');
  await h.getByLabel('Cứ đủ bao nhiêu tiền').fill('100000');
  await chup('start', 1, 'Hộp lập chương trình điểm: cứ đủ 100.000 đồng được 1 điểm', h.getByLabel('Cứ đủ bao nhiêu tiền'));
  await h.getByRole('button', { name: 'Lưu', exact: true }).click(); await p.getByText('Đã lưu chương trình DIEM100.').waitFor();
};
const banChoKhach = async (t, chup = async () => {}) => {
  const p = t.page, h = p.getByRole('dialog'); await moCa(t, 500000);
  await p.getByRole('button', { name: '+ Thêm khách' }).click();
  await h.getByLabel('Số điện thoại').fill('0900000001'); await h.getByLabel('Tên khách').fill('Khách mẫu Hoa');
  await h.getByRole('button', { name: 'Lưu khách' }).click(); await h.waitFor({ state: 'hidden' });
  await themHang(t, 'SP-A', 2); await p.getByText(/đơn này \+3/).waitFor();
  await chup('don-hang', 2, 'Màn bán hàng ghi Khách mẫu Hoa có 0 điểm, đơn này cộng 3', p.getByText(/đơn này \+3/));
  await p.keyboard.press('F7'); await p.getByLabel('Khách đưa').fill('300000'); await p.getByRole('button', { name: 'Xác nhận (Enter)' }).click(); await p.getByTestId('receipt-total').waitFor();
  const so = (await h.innerText()).match(/HD-\d+-\d+/)[0], tong = t.tien(await p.getByTestId('receipt-total').innerText());
  await p.getByRole('button', { name: 'Bán đơn mới (Enter)' }).click(); await h.waitFor({ state: 'hidden' }); return { so, tong };
};
/** Mở hồ sơ khách, tải lại trang, đọc ô Điểm hiện có. */
const docDiem = async (t) => {
  const p = t.page; await moMenu(t, 'Tổng quan', 'Khách hàng'); await p.reload();
  await p.getByRole('cell', { name: 'Khách mẫu Hoa' }).first().click(); await p.getByText('Điểm hiện có').waitFor(); await p.waitForTimeout(1500);
  const chu = await p.locator('body').innerText(); return { diem: Number(chu.match(/Điểm hiện có[^\n]*\n+\s*(\d+)/)[1]), don: new Set(chu.match(/HD-\d+-\d+/g)).size };
};
const dong = async (t, r, so, viec, tien) => { await t.dien('A' + r, so); await t.dien('B' + r, viec); await t.dien('C' + r, tien); };
const luat = async (t) => { await t.dien('B2', 100000); await t.dien('B3', 'có'); await t.dien('B4', 10); await t.dien('B5', '1 túi đựng'); };
export default async (t) => {
  const p = t.page, h = p.getByRole('dialog'); await dangNhap(t, 'chu'); await batTichDiem(t, t.chup);
  const { so, tong } = await banChoKhach(t, t.chup); t.so('tong-don', tong);
  const truoc = await docDiem(t); t.so('diem-pm-ban', truoc.diem);
  await t.chup('ho-so', 3, 'Hồ sơ Khách mẫu Hoa: điểm hiện có là 3', p.getByText('Điểm hiện có').locator('..'));
  await p.getByRole('button', { name: 'Hoàn hàng' }).first().click(); await h.getByLabel('Hoàn Sản phẩm A').fill('1'); await h.getByLabel('Lý do').fill('khách đổi ý');
  await h.getByRole('button', { name: 'Xác nhận hoàn' }).click(); await p.getByTestId('return-total').waitFor(); const tra = t.tien(await p.getByTestId('return-total').innerText());
  await h.getByRole('button', { name: 'Đóng' }).last().click(); await h.waitFor({ state: 'hidden' });
  const sau = await docDiem(t); t.so('tien-tra', tra); t.so('diem-pm-tra', sau.diem);
  await t.chup('sau-tra', 4, 'Hồ sơ khách sau khi trả một món: phần mềm ghi còn 2 điểm', p.getByText('Điểm hiện có').locator('..'));
  await t.phieu(); await luat(t); await dong(t, 8, so, 'bán', tong); await dong(t, 9, so, 'trả', tra);
  for (const [id, x] of [['diem-ban', 'E8'], ['diem-tru', 'E9'], ['diem-con', 'B12'], ['ket-qua', 'B15']]) t.so(id, await t.o(x));
  await t.chup('check', 5, 'Sổ điểm trên phiếu: bán được 3 điểm, trả hàng trừ 2, khách còn 1 điểm', o(t, 'B12'));
  await t.dien('B13', sau.diem); t.so('chenh', await t.o('B14'));
  await t.chup('result', 6, 'Phần mềm ghi 2 điểm, luật trên phiếu còn 1 điểm, chênh 1', o(t, 'B14'));
};
export const caSai = async (t) => {
  await dangNhap(t, 'chu'); await batTichDiem(t); const { so, tong } = await banChoKhach(t); await docDiem(t); const r = await docDiem(t);
  await t.phieu(); await luat(t); await dong(t, 8, so, 'bán', tong); await dong(t, 9, so, 'bán', tong);
  await t.chup('ghi-hai-lan', 'ca-sai', 'Ghi lại cùng số đơn lần hai: dòng thứ hai 0 điểm và báo Đơn này tính rồi', o(t, 'F9'));
  const e = await t.o('E9'), f = await t.o('F9'), n = await t.o('B12');
  t.saiDung('Ghi một đơn hai lần để cộng điểm hai lần', r.don === 1 && r.diem === 3 && e === 0 && f === 'Đơn này tính rồi' && n === 3, `phần mềm tải lại 2 lần vẫn ${r.don} đơn, ${r.diem} điểm; phiếu: dòng ghi lại ${e} điểm, ${f}, khách vẫn ${n} điểm`);
};
