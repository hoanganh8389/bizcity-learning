import { diaChi, env } from '../../../../../tools/v3/lab.mjs';
import { dongTon, docTon, mayBan, chonQuay, moMenu } from '../../kich-ban/kiot.mjs';
import { BAN_KIOT, c, chonAV, dien, kiot, moMan, vao } from '../C01-don-hang-tu-quay-toi-so/ke-toan.mjs';
import { chuanBi } from './chuan-bi.mjs';

/** Số người học tự đếm: két thiếu 20.000đ, kệ đủ hàng. */
const DEM = { ket: 980000, a: 97, b: 99 };
export default async (t) => {
  const p = t.page, k = await kiot(t); const so = await chuanBi(diaChi('kiot', BAN_KIOT), env('kiot').KIOT_DEV_KEY, t.goc, t.env('SEED_ADMIN_PASSWORD'));
  await mayBan(k); await chonQuay(k); await moMenu(k, 'Tổng quan', 'Đơn hàng'); const cong = p.locator('tr:visible').filter({ hasText: 'Tổng cộng' }).last(); await cong.waitFor();
  const don = t.tien((await cong.innerText()).match(/(\d+) đơn/)[1]), ban = t.tien((await cong.locator('td,th').allInnerTexts()).find((x) => /^\d[\d.]{4,}$/.test(x.trim()))); t.so('so-don', don); t.so('tien-ban', ban);
  await t.chup('don-hang', 1, 'Open Kiot, màn Đơn hàng hôm nay: 3 đơn, tổng 500.000', [p.locator('tr:visible').filter({ hasText: so[0] }).first(), p.locator('tr:visible').filter({ hasText: so[2] }).first(), cong]);
  await mayBan(k); await p.getByRole('button', { name: 'Chốt ca', exact: true }).first().click(); const phai = p.getByTestId('shift-expected'); await phai.waitFor(); const ket = t.tien(await phai.innerText()); t.so('ket-phai-co', ket);
  await t.chup('ket', 2, 'Hộp chốt ca: tiền đầu ca 500.000, két phải có 1.000.000', [p.getByText('Tiền đầu ca', { exact: true }).locator('..'), phai.locator('..')]); await p.keyboard.press('Escape'); await phai.waitFor({ state: 'hidden' });
  await moMenu(k, 'Kho', 'Báo cáo tồn kho'); const a = await docTon(k, 'SP-A'), b = await docTon(k, 'SP-B'); t.so('ton-a', a); t.so('ton-b', b);
  await t.chup('ton-kho', 3, 'Báo cáo tồn kho: Sản phẩm A còn 97, túi đựng còn 99', [dongTon(k, 'SP-A'), dongTon(k, 'SP-B')]);
  await vao(t); await chonAV(t); await moMan(t, 'Tổng hợp', 'Chứng từ chờ vào sổ'); await p.getByRole('button', { name: 'Tất cả chứng từ' }).first().click(); await p.waitForTimeout(1500);
  const ds = p.locator('tr:visible').filter({ hasText: /HD-\d+-\d+/ }), n = await ds.count(), co = (await ds.allInnerTexts()).map((x) => x.match(/HD-\d+-\d+/)[0]); t.so('so-chung-tu', n);
  const tong = t.tien((await p.locator('tr:visible').filter({ hasText: 'Tổng cộng' }).last().innerText()).match(/\d[\d.]{4,}/)[0]); t.so('tien-so', tong);
  const thieu = so.filter((x) => !co.includes(x)); t.so('don-thieu', thieu.length === 1 && thieu[0] === so[2] ? 50000 : 0);
  await t.chup('chung-tu', 4, 'Open Kế Toán, chứng từ của hôm nay: chỉ có hai chứng từ, tổng 450.000', [ds.first(), p.locator('tr:visible').filter({ hasText: 'Tổng cộng' }).last()]);
  await t.phieu(); await dien(t, { B2: don, C2: n, B3: ban, C3: tong, B4: ket, C4: DEM.ket, B5: a, C5: DEM.a, B6: b, C6: DEM.b });
  t.so('lech-tien', await t.o('D3')); t.so('lech-ket', await t.o('D4')); t.so('so-muc', await t.o('B7')); if (await t.o('B9') !== 'Còn mục chưa giao') throw new Error('Chưa giao việc mà phiếu không nhắc');
  await t.chup('lech', 5, 'Bảng kiểm cuối ngày: 3 mục lệch, hai mục kho khớp, kết luận Còn mục chưa giao', [c(t, 'A2'), c(t, 'E9')]);
  await dien(t, { F2: 'Hoa', F3: 'Hoa', F4: 'Nam' }); t.so('ket-luan', await t.o('B9')); await t.chup('check', 6, 'Mỗi mục lệch đã có người xử lý, kết luận Đã giao hết việc', [c(t, 'A2'), c(t, 'F9')]);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { B2: 3, C2: 2, B3: 5e5, C3: 45e4, B4: 5e5, C4: DEM.ket, B5: 97, C5: 97, B6: 99, C6: 99, F2: 'Hoa', F3: 'Hoa', F4: 'Nam' });
  await t.chup('quen-tien-dau-ca', 'ca-sai', 'Lấy tiền bán 500.000 làm số tiền két phải có: bảng báo lệch âm 480.000', [c(t, 'A4'), c(t, 'E4')]);
  const l = await t.o('D4'); t.saiDung('Quên tiền đầu ca khi kiểm két', l === -480000, `lệch ${l}`);
  await dien(t, { B4: 1e6, F4: '' }); const k = await t.o('B9'); t.saiDung('Có mục lệch mà chưa ghi ai xử lý', k === 'Còn mục chưa giao', k);
};
