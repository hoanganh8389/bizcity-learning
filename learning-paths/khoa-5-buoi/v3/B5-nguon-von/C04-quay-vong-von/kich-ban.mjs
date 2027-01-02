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
  await vao(t); await chonAV(t); await moBaoCao(t, 'tổng hợp tồn kho', 'Tổng hợp tồn kho'); await ky(t, '01/01/2027', '31/01/2027');
  const sl = await o(t, 'SP-A', 13), ton = await o(t, 'SP-A', 14); t.so('so-cai', sl); t.so('ton', ton);
  await keoPhai(t, 'SP-A'); await t.chup('start', 1, 'Tổng hợp tồn kho tháng 01/2027: Sản phẩm A còn 40 cái, giá trị 4.000.000', [ô(t, 'SP-A', 13), ô(t, 'SP-A', 14)]);
  await t.phieu(); await dien(t, { B2: 13000000, B3: ton, B4: sl }); t.so('gia-von-1', await t.o('B5'));
  await t.chup('so-goc', 2, 'Chép số sang phiếu, giá vốn một cái tự ra 100.000', c(t, 'B5'));
  await dien(t, { C7: 20, C8: 150000, C10: 3000000 });
  for (const [id, k] of [['doanh-thu', 'C9'], ['tien-sau', 'C11'], ['ton-sau', 'C12'], ['von-ve', 'C14'], ['lai-gop', 'C15']]) t.so(id, await t.o(k));
  await t.chup('result', 3, 'Bán 20 cái: tiền 16.000.000, hàng còn 2.000.000, lãi gộp 1.000.000', c(t, 'C18'));
  await t.chup('tach-lai', 4, 'Ba triệu thu về gồm 2.000.000 vốn lấy về từ kho và 1.000.000 lãi gộp', [c(t, 'C14'), c(t, 'C15')]);
  await dien(t, { C16: 10 }); t.so('moi-ngay', await t.o('C17'));
  await t.chup('check', 5, 'Dự định bán trong 10 ngày: mỗi ngày cần bán 2 cái', c(t, 'C17'));
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { B2: 13000000, B3: 4000000, B4: 40, C7: 20, C8: 90000, C10: 1800000, C16: 10 });
  await t.chup('ban-lo', 'ca-sai', 'Bán 90.000 một cái: tiền tăng lên 14.800.000 nhưng lãi gộp âm 200.000', c(t, 'C18'));
  const v = [await t.o('C11'), await t.o('C15'), await t.o('C18')];
  t.saiDung('Bán rẻ hơn giá vốn', v[0] === 14.8e6 && v[1] === -2e5 && v[2].startsWith('Tiền về nhưng lỗ'), `tiền ${v[0]}, lãi gộp ${v[1]}; ${v[2]}`);
};
