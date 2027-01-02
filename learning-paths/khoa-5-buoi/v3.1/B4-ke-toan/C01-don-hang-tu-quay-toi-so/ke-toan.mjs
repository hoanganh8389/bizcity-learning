// Thao tác Open Kế Toán và Open Kiot dùng chung cho các bài B4.C01, C03, C04, C05 và B1.C03. Chỉ bấm và gõ như người dùng.
import { diaChi, reset } from '../../../../../tools/v3/lab.mjs';

export const BAN_KIOT = 2;
/** Trả Open Kiot về dữ liệu gốc, trả về bộ thao tác trỏ sang Open Kiot nhưng vẫn dùng chung trang đang mở. */
export async function kiot(t) {
  await reset('kiot', BAN_KIOT); const goc = diaChi('kiot', BAN_KIOT);
  return { ...t, goc, mo: async (r) => { await t.page.goto(goc + r); await t.page.waitForLoadState('networkidle', { timeout: 2500 }).catch(() => {}); } };
}
export const vao = async (t) => {
  const p = t.page; p.on('dialog', (d) => d.accept()); await t.mo('/dang-nhap'); const o = p.locator('.login-card input');
  await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(t.env('SEED_ADMIN_PASSWORD'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByText('Xin chào').waitFor(); await p.waitForTimeout(1200);
};
export const chonAV = async (t) => {
  await t.page.getByRole('button', { name: 'Chọn chi nhánh' }).click(); await t.page.getByText('An Việt - Cửa hàng 1').first().click(); await t.page.getByRole('button', { name: 'AV01' }).first().waitFor(); await t.page.waitForTimeout(500);
};
/** Rê chuột vào phân hệ ở cột trái rồi bấm một dòng trong bảng vừa mở. */
export const moMan = async (t, phanHe, man) => {
  const p = t.page; await p.locator('.sidenav, nav, aside').getByText(phanHe, { exact: true }).first().hover();
  const b = p.locator('.gon-fly:visible'); await b.waitFor(); await b.getByText(man, { exact: true }).first().click(); await p.mouse.move(900, 880); await b.waitFor({ state: 'hidden', timeout: 1500 }).catch(() => {}); await p.waitForTimeout(1800);
};
export const moBaoCao = async (t, go, ten) => {
  const p = t.page; await p.getByText('Báo cáo', { exact: true }).first().click();
  await p.getByPlaceholder('Tìm báo cáo theo tên hoặc mã').fill(go); await p.getByText(ten, { exact: true }).last().click();
  await p.locator('.rp-tim-ngoai:visible').waitFor(); await p.waitForTimeout(1500);
};
export const ky = async (t, tu, den) => {
  for (const [n, v] of [['Từ ngày', tu], ['Đến ngày', den]]) { const o = t.page.locator(`input[title^="${n}"]:visible`); await o.fill(v); await o.press('Tab'); }
  await t.page.locator('.rp-tim-ngoai:visible').click(); await t.page.waitForTimeout(1800);
};
/** Dòng bảng đang hiện có chữ cho trước; o() đọc ô thứ i trên màn hình. */
export const dong = (t, chu) => t.page.locator('tr:visible').filter({ hasText: chu }).last();
export const ô = (t, chu, i) => dong(t, chu).locator('td').nth(i);
export const o = async (t, chu, i) => t.tien(await ô(t, chu, i).innerText());
export const dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); };
export const c = (t, k) => t.page.locator(`[data-o=${k}]`);
/** Ngày hôm nay ở Việt Nam, dạng YYYY-MM-DD. */
export const homNay = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
