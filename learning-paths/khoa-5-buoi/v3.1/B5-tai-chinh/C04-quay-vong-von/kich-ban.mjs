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
const CU = { B2: 9e6, B3: 6e6, B4: 4e6, B5: 6e6, B6: 0 }, MOI = { C2: 9e6, C3: 6e6, C4: 2e6, C5: 3e6, C6: 1e6 };

export default async (t) => {
  await vao(t); await chonAV(t); await thuGon(t); await moBaoCao(t, 'lãi gộp', 'Lãi gộp theo mặt hàng'); await ky(t, '01/01/2027', '31/01/2027');
  const ban = await oLon(t, /^Doanh thu thuần/), gv = await oLon(t, /^Giá vốn/); t.so('ban', ban); t.so('gia-von', gv);
  await t.chup('start', 1, 'Báo cáo Lãi gộp theo mặt hàng tháng 01/2027: doanh thu thuần 9.000.000, giá vốn 6.000.000', [the(t, /^Doanh thu thuần/), the(t, /^Giá vốn/)]);
  await moBaoCao(t, 'tổng hợp tồn kho', 'Tổng hợp tồn kho'); await ky(t, '01/01/2027', '31/01/2027'); await boChuyenKho(t); const ton = await o(t, 'SP-A', 10); t.so('ton', ton);
  await t.chup('ton-kho', 2, 'Tổng hợp tồn kho: Sản phẩm A còn 40 cái, giá trị cuối kỳ 4.000.000', [ô(t, 'SP-A', 1), ô(t, 'SP-A', 10)]);
  await moBaoCao(t, 'công nợ phải trả', 'Tổng hợp công nợ phải trả nhà cung cấp'); const minh = await o(t, 'NCC-MAU', 8); t.so('minh-no', minh);
  await moBaoCao(t, 'công nợ phải thu', 'Tổng hợp công nợ phải thu khách hàng'); const no = await o(t, 'KH-BINH', 7); t.so('khach-no', no);
  await t.chup('khach-no', 3, 'Khách mẫu Bình còn nợ 6.000.000 ở cột Số dư cuối kỳ', [ô(t, 'KH-BINH', 1), ô(t, 'KH-BINH', 7)]);
  await t.phieu(); await dien(t, { B2: ban, B3: gv, B4: ton, B5: no, B6: minh });
  for (const [id, k] of [['ngay-kho', 'B8'], ['ngay-khach', 'B9'], ['vong-cu', 'B11'], ['so-vong-cu', 'B12']]) t.so(id, await t.o(k));
  await t.chup('bay-gio', 4, 'Cột Bây giờ: hàng nằm kho 20 ngày, chờ khách trả 20 ngày, tiền đi một vòng 40 ngày', [c(t, 'B8'), c(t, 'B12')]);
  await dien(t, MOI); for (const [id, k] of [['vong-moi', 'C11'], ['so-vong-moi', 'C12'], ['nha-ra', 'C14'], ['no-them', 'C15']]) t.so(id, await t.o(k));
  await t.chup('cach-moi', 5, 'Cột Cách mới: tiền đi một vòng 15 ngày, một tháng quay được 2 vòng', [c(t, 'C11'), c(t, 'C12')]);
  await dien(t, { B17: 'Nhắc khách trả 3 triệu' }); await t.chup('check', 6, 'Tiền được nhả ra 6.000.000, trong đó 1.000.000 là tiền mình nợ thêm', [c(t, 'C14'), c(t, 'C16')]);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { ...CU, ...MOI, C2: 6e6, C3: 4e6 });
  await t.chup('ban-hut', 'ca-sai', 'Cắt hàng quá tay: một vòng 22,5 ngày nhưng bán ít đi, kết luận nhắc cân lại', [c(t, 'C11'), c(t, 'C16')]);
  const a = [await t.o('C11'), await t.o('C16')]; t.saiDung('Vốn quay nhanh hơn nhưng bán hụt', a[0] === 22.5 && a[1] === 'Nhanh hơn nhưng bán ít đi, cân lại', a.join('; '));
  await dien(t, { ...CU, C2: 9e6, C3: 6e6, C4: 6e6, C5: 6e6, C6: 0 }); const b = await t.o('C16'); t.saiDung('Chất thêm hàng vào kho', b === 'Chưa nhanh hơn', b);
  await dien(t, { B2: 12e6, B3: 8e6, B4: 8e6, B5: 4e6, B6: 2e6, C2: 12e6, C3: 8e6, C4: 4e6, C5: 4e6, C6: 2e6 });
  const k = [await t.o('B8'), await t.o('B11'), await t.o('C11'), await t.o('C14'), await t.o('C15'), await t.o('C16')]; t.saiDung('Bài tự làm: dọn bớt hàng bán chậm', k.join() === '30,32.5,17.5,4000000,0,Vốn quay nhanh hơn', k.join('; '));
};
