import { moCa, moMenu, themHang, thuTienMat } from '../../kich-ban/kiot.mjs';
import { khaiThue, noi } from './chuan-bi.mjs';
import { c, chonAV, dien, dong, kiot, moBaoCao, moMan, ô, vao } from './ke-toan.mjs';

/** Bán 2 Sản phẩm A ở quầy, trả về số đơn. */
const ban = async (t, k, chup) => { await moCa(k, 500000); await themHang(k, 'SP-A', 2); return thuTienMat(k, 300000, chup); };
/** Lập phiếu bán ở Kế Toán, ghi số đơn ở quầy vào Ghi chú; trả về số chứng từ và số lượng đọc trên phiếu. */
const lapPhieu = async (t, so, chup) => {
  const p = t.page; await moMan(t, 'Bán hàng', 'Bán hàng'); await p.getByRole('button', { name: 'Thêm', exact: true }).first().click();
  const h = p.locator('.mh-sheet').last(); await h.getByText('Thu tiền ngay').first().click();
  await h.locator('.field').filter({ has: p.locator('label', { hasText: /^Ghi chú/ }) }).locator('input').first().fill(`Đơn Kiot ${so}`);
  await h.getByRole('button', { name: '+ Thêm dòng' }).click(); await p.waitForTimeout(400);
  const d = h.locator('tr').filter({ has: p.locator('select') }).last().locator('input:visible'); await d.nth(1).click(); await p.keyboard.type('SP-A', { delay: 40 }); await p.waitForTimeout(1000); await p.keyboard.press('Enter'); await p.waitForTimeout(600);
  const g = h.locator('tr').filter({ hasText: 'AV01-KHH' }).last().locator('input:visible'); for (const [i, v] of [[3, '2'], [4, '150000']]) { await g.nth(i).fill(v); await g.nth(i).press('Tab'); } await p.waitForTimeout(600);
  const sl = t.tien(await g.nth(3).inputValue()); if (chup) await chup(h, g);
  await h.getByRole('button', { name: 'Duyệt (ghi sổ)' }).click(); await h.getByText('Đã duyệt').first().waitFor();
  const ct = (await h.innerText()).match(/BH\d{6,}/)[0]; await h.getByRole('button', { name: 'Thoát' }).click(); await p.waitForTimeout(1000); return { ct, sl };
};
/** Gõ số đơn vào ô tìm ở màn Bán hàng, đếm số dòng phiếu hiện ra. */
const timDon = async (t, so) => {
  const p = t.page; await moMan(t, 'Bán hàng', 'Bán hàng'); const o = p.getByPlaceholder('Tìm: số phiếu').last(); await o.fill(so); await o.press('Enter'); await p.waitForTimeout(1500);
  const ds = p.locator('tr:visible').filter({ hasText: 'Khách lẻ' }); return { o, ds, n: await ds.count() };
};
export default async (t) => {
  await khaiThue(await noi(t.goc, t.env('SEED_ADMIN_PASSWORD')));
  const p = t.page, k = await kiot(t); let tienQuay;
  const so = await ban(t, k, async () => { tienQuay = t.tien(await p.getByTestId('receipt-total').innerText()); await t.chup('start', 1, 'Open Kiot vừa chốt đơn 300.000 đồng, hộp hiện số đơn', [p.getByRole('dialog').getByText(/Đã chốt đơn/).first(), p.getByTestId('receipt-total')]); });
  t.so('tien-quay', tienQuay);
  await vao(t); await chonAV(t);
  const { ct, sl } = await lapPhieu(t, so, (h, g) => t.chup('lap-phieu', 2, 'Phiếu bán hàng trên Open Kế Toán: ghi chú mang số đơn ở quầy, 2 Sản phẩm A giá 150.000, phải thu khách 300.000', [h.locator('.field').filter({ has: p.locator('label', { hasText: /^Ghi chú/ }) }).first(), h.locator('tr').filter({ hasText: 'AV01-KHH' }).last()]));
  t.so('so-luong', sl);
  await moMan(t, 'Tổng hợp', 'Chứng từ chờ vào sổ'); const d = dong(t, ct); await d.waitFor(); t.so('truoc', /Chờ định khoản/.test(await d.innerText()) ? 'Chờ định khoản' : 'khác');
  await d.locator('input[type=checkbox]').check(); await t.chup('cho-vao-so', 3, 'Chứng từ vừa lập đang Chờ định khoản, đã tích chọn để đưa vào sổ', d);
  await p.getByRole('button', { name: 'Định khoản 1 chứng từ đã chọn' }).click(); await p.waitForTimeout(3000);
  await moBaoCao(t, 'nhật ký chung', 'Sổ nhật ký chung'); const loc = p.locator('.dgrid:visible thead tr').nth(1).locator('input').nth(2); await loc.fill(ct); await p.waitForTimeout(1200);
  const dg = (await p.locator('tr:visible').filter({ hasText: ct }).allInnerTexts()).map((x) => x.split('\t')); const no = (x) => t.tien(dg.find((r) => x.test(r.join(' ')) && t.tien(r[6]) > 0)?.[6] ?? '0');
  const tien = no(/Đơn Kiot/), thu = no(/Thu tiền/); t.so('tien-so', tien); t.so('thu-so', thu);
  await t.chup('so-nhat-ky', 4, `Sổ nhật ký chung có chứng từ ${ct}: tiền hàng 300.000 và thu tiền bán hàng 300.000`, [p.locator('tr:visible').filter({ hasText: ct }).first(), p.locator('tr:visible').filter({ hasText: ct }).last()]);
  const r = await timDon(t, so); t.so('so-chung-tu', r.n); await t.chup('tim-don', 5, `Tìm số đơn ${so} ở màn Bán hàng: ra đúng một phiếu`, [r.ds.first().locator('td').nth(1)]);
  await t.phieu(); await dien(t, { B2: so, C2: ct, B3: 2, C3: sl, B4: tienQuay, C4: tien, B5: tienQuay, C5: thu, C6: r.n });
  t.so('lech', await t.o('D4')); t.so('kiem', await t.o('B7')); await t.chup('check', 5, 'Phiếu đối chiếu: số lượng, tiền hàng, tiền đã thu đều lệch 0, ô Kiểm báo Khớp', [c(t, 'A3'), c(t, 'D7')]);
};
export const caSai = async (t) => {
  await khaiThue(await noi(t.goc, t.env('SEED_ADMIN_PASSWORD'))); const k = await kiot(t), so = await ban(t, k);
  await vao(t); await chonAV(t); const a = await lapPhieu(t, so), b = await lapPhieu(t, so), r = await timDon(t, so);
  await t.chup('trung-phieu', 'ca-sai', `Một số đơn ${so} ra hai phiếu bán: ${a.ct} và ${b.ct}`, [r.ds.first().locator('td').nth(1), r.ds.last().locator('td').nth(1)]);
  await t.phieu(); await dien(t, { B2: so, C2: a.ct, B3: 2, C3: 2, B4: 3e5, C4: 3e5, B5: 3e5, C5: 3e5, C6: r.n }); const q = await t.o('B7');
  await dien(t, { C6: 0 }); const q0 = await t.o('B7');
  t.saiDung('Một đơn ở quầy bị lập hai phiếu bán', r.n === 2 && q === 'Trùng chứng từ', `tìm ra ${r.n} phiếu; ${q}`); t.saiDung('Đơn chưa có chứng từ', q0 === 'Thiếu chứng từ', q0);
};
