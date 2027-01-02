import { chuanBi } from './chuan-bi.mjs';
import { c, chonAV, dien, moBaoCao, moMan, ky, vao } from '../C01-don-hang-tu-quay-toi-so/ke-toan.mjs';

const TEN = [['thue', 'Trả tiền thuê cửa hàng'], ['dien-nuoc', 'Trả tiền điện nước'], ['giao-hang', 'Trả tiền giao hàng'], ['tui', 'Mua túi đựng hàng']];
export default async (t) => {
  await chuanBi(t.goc, t.env('SEED_ADMIN_PASSWORD')); const p = t.page; await vao(t); await chonAV(t);
  await moBaoCao(t, 'chi phí', 'Chi tiết chi phí theo khoản mục, đơn vị'); await ky(t, '01/01/2027', '31/01/2027');
  const d = (ten) => p.locator('tr:visible').filter({ hasText: ten }), chi = {};
  for (const [id, ten] of TEN) { chi[id] = 0; for (const r of await d(ten).all()) chi[id] += t.tien(await r.locator('td').nth(5).innerText()); t.so(id, chi[id]); }
  await t.chup('khoan-chi', 1, 'Chi tiết chi phí tháng 01/2027 có năm dòng, trong đó hai dòng Trả tiền giao hàng, tổng cộng 2.600.000', [...TEN.map(([, x]) => d(x).first()), d(TEN[2][1]).last(), d('Tổng cộng').last()]);
  await moMan(t, 'Quỹ', 'Thu, chi tiền'); await p.locator('.dgrid:visible').first().locator('thead tr').nth(1).locator('input[placeholder="🔍"]').nth(3).fill('giao hàng'); await p.waitForTimeout(1200);
  const ds = d(TEN[2][1]), n = await ds.count(), tien = []; for (const r of await ds.all()) tien.push(t.tien(await r.locator('td').nth(5).innerText())); t.so('so-phieu', n); t.so('moi-phieu', tien.every((x) => x === tien[0]) ? tien[0] : 0);
  await t.chup('hai-phieu', 3, 'Màn Thu, chi tiền lọc chữ giao hàng: hai phiếu chi khác số, cùng ngày 02/01/2027, cùng 500.000', [ds.first().locator('td').nth(2), ds.last().locator('td').nth(5)]);
  await t.phieu(); await dien(t, { B2: chi.thue, C2: 12e5, B3: chi['dien-nuoc'], C3: 3e5, B4: chi['giao-hang'], C4: 5e5, B5: chi.tui, C5: 1e5 });
  t.so('cong', await t.o('B6')); t.so('vuot', await t.o('D4')); t.so('so-khoan', await t.o('B7')); await t.chup('so-muc', 2, 'Phiếu so với mức bình thường: giao hàng vượt 500.000, cần xem lại; ba khoản kia bình thường', [c(t, 'A2'), c(t, 'E5')]);
  await dien(t, { B9: 'Giao hàng', B10: n, B11: tien[0], B12: 'Bên giao, 2 biên nhận', B13: 5e5 }); t.so('kiem', await t.o('B14'));
  await t.chup('check', 4, 'Phiếu đã ghi khoản đang nghi 500.000, người cần hỏi và mức tháng sau; ô Kiểm báo Đã có việc để kiểm', [c(t, 'A9'), c(t, 'B14')]);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { B2: 12e5, C2: 12e5, B3: 3e5, C3: 3e5, B4: 1e6, C4: 1e6, B5: 1e5, C5: 1e5, B9: 'Giao hàng', B10: 2, B11: 5e5, B12: 'Bên giao, 2 biên nhận', B13: 5e5 });
  await t.chup('lay-so-da-chi', 'ca-sai', 'Lấy chính số đã chi làm mức bình thường: giao hàng thành Bình thường, không còn khoản nào cần xem lại', [c(t, 'A4'), c(t, 'E14')]);
  const n = await t.o('B7'), k = await t.o('B14'); t.saiDung('Lấy số đã chi làm mức bình thường thì khoản vượt biến mất', n === 0 && k === 'Không có khoản vượt', `${n} khoản cần xem lại; ${k}`);
};
