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
const oLon = async (t, nhan) => t.tien((await t.page.getByText(nhan).first().locator('..').innerText()).split('\n').filter((x) => x.trim()).at(-1));

export default async (t) => {
  await vao(t); await chonAV(t); await thuGon(t); await moBaoCao(t, 'sổ quỹ', 'Sổ quỹ tiền mặt'); await ky(t, '01/01/2027', '31/01/2027');
  const dau = t.tien(await dong(t, 'Số tồn đầu kỳ').innerText()), vaoT = await o(t, 'BH0001', 5), ra = await o(t, 'PC0001', 6), cuoi = t.tien(await dong(t, 'Số tồn cuối kỳ').innerText());
  t.so('dau-ky', dau); t.so('vao', vaoT); t.so('ra', ra);
  await t.chup('start', 1, 'Sổ quỹ tiền mặt tháng 01/2027: đầu kỳ 20.000.000, thu 3.000.000, chi 10.000.000, cuối kỳ 13.000.000', [oTon(t, 'Số tồn đầu kỳ'), ô(t, 'BH0001', 5), ô(t, 'PC0001', 6), oTon(t, 'Số tồn cuối kỳ')]);
  await moBaoCao(t, 'tổng hợp tồn kho', 'Tổng hợp tồn kho'); await boChuyenKho(t); const ton = await o(t, 'SP-A', 10); t.so('ton', ton);
  await t.chup('ton-kho', 2, 'Tổng hợp tồn kho: Sản phẩm A còn 40 cái, giá trị cuối kỳ 4.000.000', [ô(t, 'SP-A', 1), ô(t, 'SP-A', 10)]);
  await moBaoCao(t, 'công nợ phải thu', 'Tổng hợp công nợ phải thu khách hàng'); const no = await o(t, 'KH-BINH', 7); t.so('khach-no', no);
  await t.chup('khach-no', 3, 'Khách mẫu Bình còn nợ 6.000.000 cuối kỳ', [ô(t, 'KH-BINH', 1), ô(t, 'KH-BINH', 7)]);
  await moBaoCao(t, 'công nợ phải trả', 'Tổng hợp công nợ phải trả nhà cung cấp'); const minh = await o(t, 'NCC-MAU', 8); t.so('minh-no', minh);
  await t.chup('minh-no', 4, 'Nhà cung cấp mẫu: mua 10.000.000, đã trả 10.000.000, số dư cuối kỳ để trống', [ô(t, 'NCC-MAU', 1), ô(t, 'NCC-MAU', 8)]);
  await moBaoCao(t, 'lãi gộp', 'Lãi gộp theo mặt hàng'); await ky(t, '01/01/2027', '31/01/2027'); const lai = await oLon(t, /^Lãi gộp \(/);
  await t.phieu(); await dien(t, { B2: dau, B3: vaoT, B4: ra, B6: cuoi }); t.so('tien', await t.o('B5')); t.so('kiem-tien', await t.o('B7'));
  await t.chup('dong-tien', 5, 'Bảng dòng tiền: có sẵn 20 triệu, vào 3 triệu, ra 10 triệu, còn 13 triệu, ô Kiểm dòng tiền báo Khớp', [c(t, 'B5'), c(t, 'B7')]);
  await dien(t, { B11: ton, B12: no, B14: minh, B18: lai }); t.so('tong', await t.o('B13')); t.so('quay-vong', await t.o('B15')); t.so('kiem', await t.o('B19'));
  await t.chup('check', 6, 'Bản đồ vốn: tiền 13 triệu, hàng 4 triệu, khách nợ 6 triệu, mình nợ 0đ; ô Kiểm bản đồ báo Khớp', [c(t, 'B10'), c(t, 'B15')]);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { B2: 20e6, B3: 23e6, B4: 10e6, B6: 13e6 });
  const tien = await t.o('B5'), kt = await t.o('B7'); t.saiDung('Cộng tiền chủ góp thêm một lần vào tiền vào', tien === 33e6 && kt === 'Lệch', `tiền mặt còn lại ${tien}; ${kt}`);
  await dien(t, { B3: 3e6, B11: 4e6, B12: 0, B14: 0, B18: 3e6 });
  await t.chup('quen-khach-no', 'ca-sai', 'Quên tiền khách nợ: cộng ba chỗ còn 17.000.000, ô Kiểm bản đồ báo Lệch', [c(t, 'B12'), c(t, 'B19')]);
  const g = await t.o('B13'), k = await t.o('B19'); t.saiDung('Quên tiền khách đang nợ', g === 17e6 && k === 'Lệch', `cộng ba chỗ ${g}; ${k}`);
};
