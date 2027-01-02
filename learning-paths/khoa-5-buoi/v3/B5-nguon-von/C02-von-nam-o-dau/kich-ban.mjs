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
/** Giữ Shift và lăn chuột trên bảng để xem các cột bên phải. */
const keoPhai = async (t, chu) => { const p = t.page; await dong(t, chu).hover({ position: { x: 300, y: 8 } }); await p.keyboard.down('Shift'); await p.mouse.wheel(0, 1500); await p.keyboard.up('Shift'); await p.waitForTimeout(400); };
const dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); };
const c = (t, k) => t.page.locator(`[data-o=${k}]`);
export default async (t) => {
  await vao(t); await chonAV(t); await moBaoCao(t, 'sổ quỹ', 'Sổ quỹ tiền mặt'); await ky(t, '01/01/2027', '31/01/2027');
  const tien = t.tien(await dong(t, 'Số tồn cuối kỳ').innerText()), gop = t.tien(await dong(t, 'Số tồn đầu kỳ').innerText()); t.so('tien', tien);
  await t.chup('start', 1, 'Sổ quỹ tiền mặt tháng 01/2027: tồn đầu kỳ 20.000.000, tồn cuối kỳ 13.000.000', oTon(t, 'Số tồn cuối kỳ'));
  await moBaoCao(t, 'tổng hợp tồn kho', 'Tổng hợp tồn kho'); const ton = await o(t, 'SP-A', 14); t.so('ton', ton);
  await keoPhai(t, 'SP-A'); await t.chup('ton-kho', 2, 'Tổng hợp tồn kho: Sản phẩm A giá trị cuối kỳ 4.000.000', ô(t, 'SP-A', 14));
  await moBaoCao(t, 'công nợ phải thu', 'Tổng hợp công nợ phải thu khách hàng'); const no = await o(t, 'KH-BINH', 7); t.so('khach-no', no);
  await keoPhai(t, 'KH-BINH'); await t.chup('khach-no', 3, 'Khách mẫu Bình còn nợ 6.000.000 cuối kỳ', ô(t, 'KH-BINH', 7));
  await moBaoCao(t, 'công nợ phải trả', 'Tổng hợp công nợ phải trả nhà cung cấp'); const minh = await o(t, 'NCC-MAU', 8); t.so('minh-no', minh);
  await keoPhai(t, 'NCC-MAU'); await t.chup('minh-no', 4, 'Nhà cung cấp mẫu: mua 10.000.000, đã trả 10.000.000, số dư cuối kỳ để trống', [ô(t, 'NCC-MAU', 7), ô(t, 'NCC-MAU', 8)]);
  await t.phieu(); await dien(t, { B2: tien, B3: ton, B4: no, B6: minh });
  t.so('tong', await t.o('B5')); t.so('quay-vong', await t.o('B7'));
  await t.chup('result', 5, 'Bản đồ vốn: tiền 13, hàng 4, khách nợ 6, cộng 23 triệu; vốn đang quay vòng 10 triệu', c(t, 'B7'));
  await dien(t, { B9: gop, B10: 3000000 }); t.so('kiem', await t.o('B11'));
  await t.chup('check', 6, 'Ô Kiểm báo Khớp khi so với tiền chủ bỏ vào và lãi gộp', c(t, 'B11'));
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { B2: 13e6, B3: 4e6, B4: 0, B6: 0, B9: 20e6, B10: 3e6 });
  await t.chup('quen-khach-no', 'ca-sai', 'Quên tiền khách nợ: tổng còn 17.000.000, ô Kiểm báo Lệch', c(t, 'B11'));
  const g = await t.o('B5'), k = await t.o('B11'); t.saiDung('Quên tiền khách đang nợ', g === 17e6 && k === 'Lệch', `tổng ${g}; ${k}`);
};
