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
const oTon = (t, chu) => dong(t, chu).locator('td').filter({ hasText: /\d/ }).last();
const dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); }, c = (t, k) => t.page.locator(`[data-o=${k}]`);

/** Thu gọn cột phân hệ bên trái; trên Tổng hợp tồn kho bỏ bốn cột chuyển kho cho đủ chỗ thấy cả tên hàng lẫn Cuối kỳ. */
const thuGon = async (t) => { await t.page.locator('.sidenav-toggle').click(); await t.page.waitForTimeout(400); };
const boChuyenKho = async (t) => {
  const p = t.page, nut = p.getByText('Cột', { exact: true }).last(); await nut.click(); await p.waitForTimeout(300);
  const h = p.locator('label:visible').filter({ hasText: /\((Nhập|Xuất) chuyển kho\)/ }); if (await h.count() !== 4) throw new Error('Không thấy đủ bốn cột chuyển kho');
  for (const i of [0, 1, 2, 3]) await h.nth(i).click(); await nut.click(); await p.waitForTimeout(500);
};
/** Ô lớn ở đầu báo cáo: nhãn một dòng, số ở dòng kế. */
const the = (t, nhan) => t.page.getByText(nhan).first().locator('..');
const oLon = async (t, nhan) => t.tien((await the(t, nhan).innerText()).split('\n').filter((x) => x.trim()).at(-1));
const DU = { B2: 9e6, B3: 6e6, B4: 3e6, B5: 6e6, B6: 4e6, B7: 0, B8: 13e6, B14: 10e6, B15: 13e6, E2: 'x', E3: 'x', E4: 'x', E6: 'x', E7: 'x', E8: 'x', E17: '01/2027', E18: '01/02/2027', E19: 'Tâm' };

export default async (t) => {
  const p = t.page; await vao(t); await chonAV(t); await thuGon(t); await moBaoCao(t, 'lãi gộp', 'Lãi gộp theo mặt hàng'); await ky(t, '01/01/2027', '31/01/2027');
  const dt = await oLon(t, /^Doanh thu thuần/), gv = await oLon(t, /^Giá vốn/); t.so('doanh-thu', dt); t.so('gia-von', gv);
  await t.chup('start', 1, 'Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu thuần 9.000.000, giá vốn 6.000.000', [the(t, /^Doanh thu thuần/), the(t, /^Giá vốn/)]);
  await moBaoCao(t, 'sổ quỹ', 'Sổ quỹ tiền mặt'); await ky(t, '01/01/2027', '31/01/2027');
  const thu = await o(t, 'BH0001', 5), tien = t.tien(await dong(t, 'Số tồn cuối kỳ').innerText()); t.so('thuc-thu', thu); t.so('tien', tien);
  await t.chup('so-quy', 2, 'Sổ quỹ tiền mặt tháng 01/2027: khách trả 3.000.000, số tồn cuối kỳ 13.000.000', [ô(t, 'BH0001', 5), oTon(t, 'Số tồn cuối kỳ')]);
  await moBaoCao(t, 'tổng hợp tồn kho', 'Tổng hợp tồn kho'); await boChuyenKho(t); const nhap = await o(t, 'SP-A', 6), ton = await o(t, 'SP-A', 10); t.so('nhap', nhap); t.so('ton', ton);
  await t.chup('ton-kho', 3, 'Tổng hợp tồn kho: Sản phẩm A nhập 10.000.000, cuối kỳ còn 40 cái, giá trị 4.000.000', [ô(t, 'SP-A', 1), ô(t, 'SP-A', 10)]);
  await moBaoCao(t, 'công nợ phải trả', 'Tổng hợp công nợ phải trả nhà cung cấp'); const minh = await o(t, 'NCC-MAU', 8); t.so('minh-no', minh);
  await moBaoCao(t, 'công nợ phải thu', 'Tổng hợp công nợ phải thu khách hàng'); const no = await o(t, 'KH-BINH', 7); t.so('khach-no', no);
  await t.chup('khach-no', 4, 'Khách mẫu Bình còn nợ 6.000.000 ở cột Số dư cuối kỳ', [ô(t, 'KH-BINH', 1), ô(t, 'KH-BINH', 7)]);
  await p.getByText('Sổ quỹ tiền mặt', { exact: true }).first().click(); await ô(t, 'BH0001', 2).click(); await p.getByText('Hoá đơn bán lẻ BH0001').waitFor(); await p.waitForTimeout(1000);
  const tong = p.getByText('Tổng tiền', { exact: true }).last().locator('..'); t.so('hoa-don', t.tien((await tong.innerText()).split('\n').filter((x) => x.trim()).at(-1)));
  await t.chup('hoa-don', 5, 'Hoá đơn BH0001: 60 cái, tổng tiền 9.000.000, đã thanh toán 3.000.000', [[p.getByText('Đã thanh toán', { exact: false }).last(), p.getByText('Đã thanh toán', { exact: false }).last().locator('xpath=following-sibling::*[1]')], [tong]]);
  await t.phieu(); await dien(t, { ...DU, B2: dt, B3: gv, B4: thu, B5: no, B6: ton, B7: minh, B8: tien, B14: nhap });
  t.so('lai-gop', await t.o('B17')); t.so('khop', (await Promise.all(['E10', 'E11', 'E12'].map((x) => t.o(x)))).filter((x) => x === 'Khớp').length); t.so('ket-luan', await t.o('B19'));
  await t.chup('check', 6, 'Phiếu bảy số đã điền: ba phép kiểm báo Khớp, kết luận Số khớp, còn thiếu 1 giấy tờ', [[c(t, 'B19')], [c(t, 'E17'), c(t, 'E19')]]);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { ...DU, B2: 12e6 }); await t.chup('to-hong', 'ca-sai', 'Sửa số bán được thành 12.000.000: dòng kiểm Khách còn nợ báo Lệch', c(t, 'E10'));
  const k = await t.o('E10'), l = await t.o('B19'); t.saiDung('Sửa số bán được cho đẹp', k === 'Lệch' && l === 'Có chỗ lệch, tìm nguyên nhân', `${k}; ${l}`);
  await dien(t, { B2: 9e6, B7: '' }); const m = await t.o('B19'); t.saiDung('Bỏ trống một số', m === 'Chưa đủ bảy số', m);
  await dien(t, { B2: 12e6, B3: 8e6, B4: 7e6, B5: 5e6, B6: 1e6, B7: 2e6, B8: 55e5, B14: 9e6, B15: 52e5 });
  const kq = [await t.o('E10'), await t.o('E11'), await t.o('E12'), await t.o('B17'), await t.o('B19')]; t.saiDung('Bài tự làm: két thiếu 300.000đ so với sổ', kq.join() === 'Khớp,Khớp,Lệch,4000000,Có chỗ lệch, tìm nguyên nhân', kq.join('; '));
};
