import { chonAV, dong, ky, moBaoCao, o, vao, ô } from '../../B4-ke-toan/C01-don-hang-tu-quay-toi-so/ke-toan.mjs';

const THANG = ['01/01/2027', '31/01/2027'];
/** Ô lớn ở trang Tổng quan: nhãn một dòng, số ở dòng kế. */
const oLon = async (t, nhan) => t.tien((await t.page.locator('body').innerText()).match(new RegExp('\\n' + nhan + '\\s*\\n+\\s*(-?[\\d.]+)'))[1]);
const the = (t, nhan) => t.page.getByText(nhan, { exact: true }).last().locator('..');
export default async (t) => {
  const p = t.page; await vao(t); await chonAV(t); await p.locator('.sidenav-toggle').click(); await p.waitForTimeout(1200);
  t.so('tien', await oLon(t, 'Tiền')); t.so('phai-thu', await oLon(t, 'Phải thu')); await t.chup('tong-quan', 1, 'Trang Tổng quan: ô Tiền 13.000.000 và ô Phải thu 6.000.000', [the(t, 'Tiền'), the(t, 'Phải thu')]);
  await moBaoCao(t, 'sổ quỹ', 'Sổ quỹ tiền mặt'); await ky(t, ...THANG); t.so('dau-ky', await o(t, 'Số tồn đầu kỳ', 7)); t.so('thu', await o(t, 'BH0001', 5)); t.so('chi', await o(t, 'PC0001', 6)); t.so('cuoi-ky', t.tien(await dong(t, 'Số tồn cuối kỳ').innerText()));
  await t.chup('so-quy', 2, 'Sổ quỹ tiền mặt tháng 01/2027: đầu kỳ 20.000.000, thu 3.000.000, chi 10.000.000, cuối kỳ 13.000.000', [dong(t, 'Số tồn đầu kỳ'), dong(t, 'Số tồn cuối kỳ')]);
  await ô(t, 'BH0001', 2).getByText('BH0001').click(); await p.getByText('Hoá đơn bán lẻ BH0001').first().waitFor(); await p.waitForTimeout(1200);
  const d = dong(t, 'SP-A'); t.so('so-cai', await o(t, 'SP-A', 3)); t.so('tien-hang', await o(t, 'SP-A', 9)); const tra = the(t, 'Đã thanh toán:'); t.so('da-tra', t.tien((await tra.innerText()).match(/thanh toán:\s*([\d.]+)/)[1]));
  await t.chup('chung-tu', 3, 'Hoá đơn bán lẻ BH0001: 60 Sản phẩm A, thành tiền 9.000.000, đã thanh toán 3.000.000', [tra, d]);
  await p.keyboard.press('Escape'); await p.getByText('Hoá đơn bán lẻ BH0001').first().waitFor({ state: 'hidden' });
  await moBaoCao(t, 'công nợ phải thu', 'Tổng hợp công nợ phải thu khách hàng'); await ky(t, ...THANG); t.so('khach-no', await o(t, 'KH-BINH', 7));
  await t.chup('cong-no', 4, 'Tổng hợp công nợ phải thu: Khách mẫu Bình còn nợ 6.000.000', dong(t, 'KH-BINH'));
};
export const caSai = async (t) => {
  await vao(t); await chonAV(t); await p0(t); await moBaoCao(t, 'sổ quỹ', 'Sổ quỹ tiền mặt'); await ky(t, '01/12/2026', '31/12/2026');
  const chu = await t.page.locator('.dgrid:visible').first().innerText(), cuoi = await dong(t, 'Số tồn cuối kỳ').innerText();
  await t.chup('nham-thang', 'ca-sai', 'Sổ quỹ xem nhầm tháng 12/2026: không có dòng thu chi nào', [dong(t, 'Số tồn đầu kỳ'), dong(t, 'Số tồn cuối kỳ')]);
  t.saiDung('Xem nhầm tháng 12/2026', !/BH0001|PC0001/.test(chu) && !/13\.000\.000/.test(cuoi), `không có phiếu nào; ${cuoi.replace(/\s+/g, ' ').trim()}`);
};
const p0 = async (t) => { await t.page.locator('.sidenav-toggle').click(); await t.page.waitForTimeout(800); };
