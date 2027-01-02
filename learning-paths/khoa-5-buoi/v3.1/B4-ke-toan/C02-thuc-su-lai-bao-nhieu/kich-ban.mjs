import { chuanBi } from './chuan-bi.mjs';

const vao = async (t) => {
  const p = t.page; await t.mo('/dang-nhap'); const o = p.locator('.login-card input');
  await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(t.env('SEED_ADMIN_PASSWORD'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByText('Xin chào').waitFor(); await p.waitForTimeout(1200);
};
const chonAV = async (t) => {
  await t.page.getByRole('button', { name: 'Chọn chi nhánh' }).click(); await t.page.getByText('An Việt - Cửa hàng 1').first().click(); await t.page.getByRole('button', { name: 'AV01' }).first().waitFor(); await t.page.waitForTimeout(500);
};
/** Bấm Báo cáo, gõ tên vào ô tìm, mở đúng báo cáo. */
const moBaoCao = async (t, go, ten) => {
  const p = t.page; await p.getByText('Báo cáo', { exact: true }).first().click();
  await p.getByPlaceholder('Tìm báo cáo theo tên hoặc mã').fill(go); await p.getByText(ten, { exact: true }).last().click();
  await p.locator('.rp-tim-ngoai:visible').waitFor(); await p.waitForTimeout(1500);
};
const ky = async (t, tu, den) => {
  for (const [n, v] of [['Từ ngày', tu], ['Đến ngày', den]]) { const o = t.page.locator(`input[title^="${n}"]:visible`); await o.fill(v); await o.press('Tab'); }
  await t.page.locator('.rp-tim-ngoai:visible').click(); await t.page.waitForTimeout(1800);
};
/** Dòng bảng đang hiện có chữ cho trước; o() đọc ô thứ i trên màn hình. */
const dong = (t, chu) => t.page.locator('tr:visible').filter({ hasText: chu }).last();
const ô = (t, chu, i) => dong(t, chu).locator('td').nth(i);
const o = async (t, chu, i) => t.tien(await ô(t, chu, i).innerText());
const THANG = ['01/01/2027', '31/01/2027'], dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); }, c = (t, k) => t.page.locator(`[data-o=${k}]`);
/** Ô lớn ở đầu báo cáo: nhãn một dòng, số ở dòng kế. */
const the = (t, nhan) => t.page.getByText(nhan).first().locator('..');
const oLon = async (t, nhan) => t.tien((await the(t, nhan).innerText()).split('\n').filter((x) => x.trim()).at(-1));
/** Ba phiếu chi mẫu lập qua phần mềm sau khi dữ liệu đã về gốc, rồi mới đăng nhập. */
const batDau = async (t) => { await chuanBi(t.goc, t.env('SEED_ADMIN_PASSWORD')); await vao(t); await chonAV(t); };
const ketQua = async (t, den) => { await moBaoCao(t, 'cửa hàng', 'Kết quả kinh doanh theo cửa hàng'); await ky(t, '01/01/2027', den); return oLon(t, 'Lợi nhuận trước thuế'); };

export default async (t) => {
  await batDau(t); await moBaoCao(t, 'lãi gộp', 'Lãi gộp theo mặt hàng'); await ky(t, ...THANG);
  const dt = await oLon(t, /^Doanh thu thuần/), gv = await oLon(t, /^Giá vốn/), lg = await oLon(t, /^Lãi gộp \(/); t.so('doanh-thu', dt); t.so('gia-von', gv);
  await t.chup('lai-gop', 1, 'Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu 9.000.000, giá vốn 6.000.000, lãi gộp 3.000.000', [the(t, /^Doanh thu thuần/), the(t, /^Giá vốn/), the(t, /^Lãi gộp \(/)]);
  await moBaoCao(t, 'chi phí', 'Chi tiết chi phí theo khoản mục, đơn vị'); await ky(t, ...THANG);
  const chi = []; for (const [id, ten] of [['thue', 'Trả tiền thuê cửa hàng'], ['dien-nuoc', 'Trả tiền điện nước'], ['giao-hang', 'Trả tiền giao hàng']]) { const v = await o(t, ten, 5); t.so(id, v); chi.push(v); }
  await t.chup('khoan-chi', 2, 'Chi tiết chi phí tháng 01/2027: thuê cửa hàng 1.200.000, điện nước 300.000, giao hàng 500.000, tổng 2.000.000', ['Trả tiền thuê cửa hàng', 'Trả tiền điện nước', 'Trả tiền giao hàng'].flatMap((x) => [ô(t, x, 4), ô(t, x, 5)]));
  const pm = await ketQua(t, '31/01/2027'); t.so('phan-mem', pm);
  await t.chup('phan-mem', 4, 'Kết quả kinh doanh theo cửa hàng, cả tháng 01/2027: doanh thu thuần 9.000.000, lãi gộp 3.000.000, lợi nhuận trước thuế 1.000.000', the(t, 'Lợi nhuận trước thuế'));
  await t.phieu(); await dien(t, { B2: dt, B3: gv, B5: chi[0], B6: chi[1], B7: chi[2] });
  t.so('lai-gop', await t.o('B4')); t.so('chi-phi', await t.o('B9')); t.so('loi-nhuan', await t.o('B10')); t.so('moi-100', await t.o('B11')); if (lg !== await t.o('B4')) throw new Error('Lãi gộp trên phiếu khác báo cáo');
  await t.chup('result', 3, 'Phiếu tính: lãi gộp 3.000.000, cộng chi phí 2.000.000, lợi nhuận trước thuế 1.000.000', c(t, 'B10'));
  await dien(t, { B13: pm }); t.so('kiem', await t.o('B14'));
  await t.chup('check', 5, 'Ô Kiểm báo Khớp: lợi nhuận trước thuế trên phiếu bằng số trên phần mềm', c(t, 'B14'));
};
export const caSai = async (t) => {
  await batDau(t); const som = await ketQua(t, '02/01/2027'); t.saiDung('Xem báo cáo khi chưa chọn hết tháng: giá vốn chưa được trừ', som === 7e6, `phần mềm hiện lợi nhuận trước thuế ${som} thay vì 1000000`);
  await t.phieu(); await dien(t, { B2: 9e6, B3: 6e6, B5: 12e5, B6: 3e5, B7: 0, B13: 1e6 });
  await t.chup('quen-khoan-chi', 'ca-sai', 'Quên tiền giao hàng: lợi nhuận trên phiếu thành 1.500.000, ô Kiểm báo Lệch', [c(t, 'B10'), c(t, 'B14')]);
  const l = await t.o('B10'), k = await t.o('B14'); t.saiDung('Quên một khoản chi', l === 15e5 && k === 'Lệch', `lợi nhuận ${l}; ${k}`);
};
