import { docTon, dongTon, moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`), TU_CHOI = 'Tài khoản này không lập được phiếu hoàn, nhờ quản lý.';
const dangNhap = async (t, ai, p = t.page) => {
  await p.goto(t.goc + '/#/ban-hang'); await p.getByLabel('Email').fill(`${ai}@an-viet.example`); await p.locator('input[type=password]').fill(t.env('LAB_PW'));
  await p.keyboard.press('Enter'); await p.getByRole('combobox', { name: 'Quầy' }).first().waitFor(); await p.waitForTimeout(800);
};
export default async (t) => {
  const p = t.page; await dangNhap(t, 'thungan'); await moCa(t, 500000); await themHang(t, 'SP-A', 2); let don;
  await thuTienMat(t, 500000, async () => { don = t.tien(await p.getByTestId('receipt-total').innerText()); t.so('tong-don', don); await t.chup('start', 1, 'Việc thứ nhất: hóa đơn vừa bán, tổng 300.000 đồng', p.getByTestId('receipt-total')); });
  await moMenu(t, 'Kho', 'Báo cáo tồn kho'); await dongTon(t, 'SP-A').waitFor(); const ton = await docTon(t, 'SP-A'); t.so('ton', ton);
  await t.chup('ton-kho', 2, 'Việc thứ hai: báo cáo tồn kho, Sản phẩm A còn 98 cái', dongTon(t, 'SP-A'));
  await t.mo('/#/ban-hang'); await p.getByRole('button', { name: 'Chốt ca' }).first().click(); const h = p.getByRole('dialog');
  await h.getByLabel('Số tờ 500.000').fill('1'); await h.getByLabel('Số tờ 100.000').fill('3'); await h.getByText('Khớp két').first().waitFor();
  const ket = t.tien((await h.innerText()).match(/Tiền mặt đếm được\s+([\d.]+)/)[1]); t.so('ket', ket);
  await h.getByRole('button', { name: 'Chốt ca', exact: true }).last().click(); await h.getByText(/Đã chốt ca lúc/).waitFor();
  t.so('chot', /Đã chốt ca lúc .*Khớp két/.test(await h.innerText()) ? 'Khớp két' : 'chưa khớp');
  await t.chup('check', 3, 'Việc thứ ba: ca đã chốt, khớp két', h.getByText(/Đã chốt ca lúc/));
  await t.phieu();
  for (const [r, ai, khi, thay] of [[2, 'Chi', 'Khi có khách', don], [3, 'Minh', 'Trước giờ nghỉ', ton], [4, 'Chi', 'Cuối ca', ket]]) { await t.dien('B' + r, ai); await t.dien('C' + r, khi); await t.dien('E' + r, thay); }
  await t.dien('B5', 'Hoa');
  await t.chup('to-viec', 4, 'Tờ giao việc đã có người làm, giờ làm, số phải thấy và người kiểm lại', o(t, 'B5'));
  for (const [r, v] of [[2, 300000], [3, 98], [4, 800000]]) await t.dien('F' + r, v);
  t.so('viec-dung', await t.o('B6')); t.so('ket-qua', await t.o('B7'));
  await t.chup('result', 5, 'Người làm thử ra đúng cả 3 việc, phiếu báo Bàn giao được', o(t, 'B7'));
};
/** Mở hộp hoàn của một đơn, trả về chữ trong hộp. */
const moHoan = async (p, so) => {
  await moMenu({ page: p }, 'Tổng quan', 'Hoàn hàng'); await p.getByLabel('Mã đơn', { exact: true }).fill(so); await p.getByRole('button', { name: 'Hoàn / đổi' }).click();
  await p.getByRole('dialog').getByText(`Hoàn hàng đơn ${so}`).waitFor(); await p.waitForTimeout(1500); return p.getByRole('dialog').innerText();
};
export const caSai = async (t) => {
  const p = t.page; await dangNhap(t, 'thungan'); await moCa(t, 500000); await themHang(t, 'SP-A', 2); const so = await thuTienMat(t, 500000);
  const tn = await moHoan(p, so), khoa = await p.getByRole('button', { name: 'Xác nhận hoàn' }).isDisabled();
  await t.chup('khong-co-quyen', 'ca-sai', 'Tài khoản thu ngân mở hộp hoàn hàng: phần mềm báo không lập được phiếu hoàn, nhờ quản lý', p.getByText(TU_CHOI));
  const c = await p.context().browser().newContext({ viewport: { width: 1440, height: 900 }, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' }), q = await c.newPage(); q.setDefaultTimeout(10000); // đối chứng: quản lý mở cùng đơn
  await dangNhap(t, 'quanly', q); const ql = await moHoan(q, so); await c.close();
  t.saiDung('Thu ngân tự hoàn tiền cho khách', tn.includes(TU_CHOI) && khoa && !ql.includes(TU_CHOI), `thu ngân bán được đơn ${so} nhưng hộp hoàn báo: ${TU_CHOI} Nút Xác nhận hoàn ${khoa ? 'bị khoá' : 'VẪN BẤM ĐƯỢC'}; quản lý mở cùng đơn ${ql.includes(TU_CHOI) ? 'CŨNG bị chặn' : 'không bị chặn'}`);
};
