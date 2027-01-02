import { c, chonAV, dien, moMan, vao } from '../C01-don-hang-tu-quay-toi-so/ke-toan.mjs';

const TIEN = [120000, 130000, 250000];
const hop = (t) => t.page.getByText('Lý do chi', { exact: true }).last();
/** Các ô của dòng hạch toán: diễn giải, TK Nợ, TK Có, số tiền. */
const o = (t) => t.page.locator('tr:visible').filter({ has: t.page.locator('input') }).filter({ hasNot: t.page.locator('input[placeholder="🔍"], input[type=checkbox]') }).last().locator('input');
const ghi = async (t) => { await t.page.getByRole('button', { name: 'Ghi', exact: true }).last().click(); await hop(t).waitFor({ state: 'hidden' }); await t.page.waitForTimeout(900); };
const goTien = async (t, v) => { await o(t).nth(3).fill(String(v)); await t.page.getByText('Hạch toán', { exact: true }).last().click(); await t.page.waitForTimeout(400); };
const tongChi = (t) => t.page.getByText(/^Tổng chi \(/).first().locator('..');
const docTong = async (t) => { await t.page.getByRole('button', { name: 'Tìm kiếm' }).first().click(); await t.page.waitForTimeout(1500); return t.tien((await tongChi(t).innerText()).split('\n').filter((x) => /^-?[\d.]+$/.test(x.trim()))[0]); };
const chonDau = (t) => t.page.locator('tr:visible').filter({ hasText: 'Trả tiền giao hàng' }).first().locator('input[type=checkbox]');
/** Gõ mới ba phiếu, trả về số ô đã gõ. */
const goMoi = async (t, chup) => {
  const p = t.page; let n = 0;
  for (const v of TIEN) {
    await p.getByRole('button', { name: 'Chi tiền', exact: true }).first().click(); await hop(t).waitFor();
    await p.getByPlaceholder('Chi tiền cho …').fill('Trả tiền giao hàng'); n++;
    await o(t).nth(1).click(); await p.keyboard.type('64174', { delay: 30 }); await p.waitForTimeout(700); await p.keyboard.press('Enter'); await p.waitForTimeout(200); n++;
    await goTien(t, v); n++; if (chup && v === TIEN[0]) await chup(); await ghi(t);
  }
  return n;
};
/** Chép phiếu đầu danh sách rồi sửa số tiền; quen = số thứ tự phiếu quên sửa. */
const chep = async (t, quen = -1, chup) => {
  const p = t.page; let n = 0;
  for (const [i, v] of TIEN.entries()) {
    await p.locator('tr:visible input[type=checkbox]:checked').first().uncheck({ timeout: 500 }).catch(() => {});
    await chonDau(t).check(); await p.getByRole('button', { name: 'Copy', exact: true }).first().click(); await hop(t).waitFor(); await p.waitForTimeout(700);
    if (i !== quen) { await goTien(t, v); n++; } if (chup && !i) await chup(); await ghi(t);
  }
  return n;
};
export default async (t) => {
  const p = t.page; await vao(t); await chonAV(t); await moMan(t, 'Quỹ', 'Thu, chi tiền'); if (await docTong(t) !== 0) throw new Error('Tổng chi phải bắt đầu từ 0');
  const a = await goMoi(t, () => t.chup('go-moi', 1, 'Phiếu chi gõ mới: tự gõ lý do chi, tài khoản 64174 và số tiền 120.000', [o(t).nth(0).locator('xpath=ancestor::tr/td[1]'), o(t).nth(3)]));
  const t1 = await docTong(t); await t.chup('tong-lan-1', 2, 'Ba phiếu gõ mới, ô Tổng chi 500.000', tongChi(t));
  const b = await chep(t, -1, () => t.chup('chep-phieu', 3, 'Phiếu chi chép từ phiếu cũ: lý do và tài khoản đã có sẵn, chỉ sửa số tiền thành 120.000', [o(t).nth(0).locator('xpath=ancestor::tr/td[1]'), o(t).nth(3)]));
  const t2 = await docTong(t); await t.chup('tong-lan-2', 4, 'Sáu phiếu chi, ô Tổng chi 1.000.000', tongChi(t));
  t.so('o-go', a); t.so('o-chep', b); t.so('tong-1', t1); t.so('tong-2', t2 - t1);
  await t.phieu(); await dien(t, { B2: 3, C2: 3, B3: a, C3: b, B6: t1, C6: t2 - t1, B8: 0, C8: 0 });
  t.so('bot', await t.o('D3')); t.so('phan-tram', await t.o('B9')); t.so('kiem', await t.o('B10')); if (await t.o('D4') !== 'Tự bấm giờ') throw new Error('Ô phút phải để người học tự đo');
  await t.chup('check', 5, 'Phiếu so hai cách: 9 ô còn 3 ô, hai cách cùng ra 500.000, ô phút để trống cho bạn tự đo', [c(t, 'A2'), c(t, 'D10')]);
};
export const caSai = async (t) => {
  await vao(t); await chonAV(t); await moMan(t, 'Quỹ', 'Thu, chi tiền'); await goMoi(t); const t1 = await docTong(t); await chep(t, 0); const t2 = await docTong(t);
  await t.phieu(); await dien(t, { B2: 3, C2: 3, B3: 9, C3: 3, B6: t1, C6: t2 - t1, B8: 0, C8: 0 });
  await t.chup('quen-sua-tien', 'ca-sai', 'Chép phiếu 250.000 mà quên sửa thành 120.000: lệch tiền 130.000, ô Kiểm báo Có cách ra số sai', [c(t, 'A5'), c(t, 'C10')]);
  const l = await t.o('C7'), k = await t.o('B10'); t.saiDung('Chép phiếu cũ mà quên sửa số tiền', l === 130000 && k === 'Có cách ra số sai', `phần mềm nhận phiếu, tổng lệch ${l}; ${k}`);
};
