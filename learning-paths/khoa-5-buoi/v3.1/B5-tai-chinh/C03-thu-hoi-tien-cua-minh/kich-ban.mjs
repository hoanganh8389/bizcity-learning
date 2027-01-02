import { chuanBi } from './chuan-bi.mjs';

const vao = async (t) => {
  const p = t.page; await t.mo('/dang-nhap'); const o = p.locator('.login-card input');
  await o.nth(0).fill('demo'); await o.nth(1).fill('admin@ketoan.local'); await o.nth(2).fill(t.env('SEED_ADMIN_PASSWORD'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByText('Xin chào').waitFor(); await p.waitForTimeout(1200);
};
const dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); }, c = (t, k) => t.page.locator(`[data-o=${k}]`);
const SO = { A2: 'Bình', B2: 6e6, C2: '01/01/2027', A3: 'Lan', B3: 1e6, C3: '15/01/2027', A4: 'Hoa', B4: 2e6, C4: '15/02/2027' };
const XEP = { D2: 'có', E2: 'không', F2: 3e6, D3: 'có', E3: 'không', F3: 1e6, D4: 'không', E4: 'không', F4: 2e6 }, TIEN = { B6: 13e6, B8: 4e6 }, NHAC = { B12: 'Bình', D12: 'anh', B13: 'BH0001', B14: '3 triệu', B15: 'thứ Sáu này' };

export default async (t) => {
  await chuanBi(t.goc, t.env('SEED_ADMIN_PASSWORD')); const p = t.page; await vao(t);
  await p.locator('button, a').filter({ hasText: 'Khoản phải thu quá hạn' }).first().click(); await p.getByText('Khoản công nợ và đối trừ').first().waitFor(); await p.waitForTimeout(1500);
  await p.locator('select:visible').filter({ hasText: 'Ghi Nợ' }).first().selectOption({ label: 'Ghi Nợ' }); await p.waitForTimeout(1500);
  const d = (x) => p.locator('tr:visible').filter({ hasText: x }).first(), doc = async (x) => [t.tien(await d(x).locator('td').nth(10).innerText()), (await d(x).locator('td').nth(0).innerText()).trim()];
  const [b, l, h] = [await doc('Khách mẫu Bình'), await doc('Khách mẫu Lan'), await doc('Khách mẫu Hoa')]; t.so('no-binh', b[0]); t.so('han-binh', b[1]);
  await t.chup('start', 1, 'Khoản công nợ bên Ghi Nợ: Khách mẫu Bình 6.000.000, Khách mẫu Lan 1.000.000, Khách mẫu Hoa 2.000.000', ['Bình', 'Lan', 'Hoa'].map((x) => d('Khách mẫu ' + x)));
  await t.phieu(); await dien(t, { ...SO, B2: b[0], C2: b[1], B3: l[0], C3: l[1], B4: h[0], C4: h[1] }); t.so('tong-no', await t.o('B7'));
  await t.chup('chep-so', 2, 'Chép tên, số nợ và hạn trả của ba khách sang phiếu, tổng nợ ra 9.000.000', c(t, 'B7'));
  await dien(t, XEP); t.so('viec-binh', await t.o('H2')); t.so('viec-hoa', await t.o('H4')); t.so('ke-hoach', (await t.o('G2')) + (await t.o('G3')) + (await t.o('G4')));
  await t.chup('xep-viec', 3, 'Việc cần làm: Bình thu trước, Lan thu tiếp, Hoa chờ tới hẹn', ['H2', 'H3', 'H4'].map((x) => c(t, x)));
  await dien(t, TIEN); for (const [id, k] of [['tien-kh', 'C6'], ['no-kh', 'C7'], ['tang-them', 'C10']]) t.so(id, await t.o(k));
  await t.chup('result', 4, 'Nếu thu đúng kế hoạch: tiền mặt 17.000.000, khách còn nợ 5.000.000, cộng ba chỗ vẫn 26.000.000', [c(t, 'C6'), c(t, 'C10')]);
  await dien(t, NHAC); await t.chup('cau-nhac', 5, 'Câu nhắc lịch sự đủ tên khách, số hoá đơn, số tiền và ngày hẹn', c(t, 'A16'));
  await dien(t, { I2: 1e6 }); t.so('tien-that', await t.o('D6')); t.so('no-that', await t.o('D7'));
  await t.chup('check', 6, 'Đã nhận thật 1.000.000: tiền mặt 14.000.000, khách còn nợ 8.000.000, khác với cột kế hoạch', [c(t, 'D6'), c(t, 'D7')]);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { ...SO, ...XEP, ...TIEN, ...NHAC, I2: 1e6, E2: 'có' });
  await t.chup('cai-nhau', 'ca-sai', 'Khoản của Bình đang cãi nhau: việc cần làm là gỡ vướng trước, Lan lên thu trước, tiền theo kế hoạch còn 14.000.000', [c(t, 'G2'), c(t, 'H3')]);
  const a = [await t.o('H2'), await t.o('G2'), await t.o('C6'), await t.o('H3'), await t.o('A16')]; t.saiDung('Khoản đang cãi nhau không được tính vào kế hoạch', a.join() === 'Gỡ vướng trước,0,14000000,Thu trước,Khoản này đang cãi nhau: gỡ vướng trước, chưa nhắc tiền', a.join('; '));
  await dien(t, { E2: 'không', D2: 'không', D3: 'không' }); const n = await t.o('A16'); t.saiDung('Khoản chưa đến hạn thì không soạn câu nhắc', n === 'Khoản này chưa tới hẹn: chưa nhắc trả', n);
  await dien(t, { A2: 'Mai', B2: 2e6, D2: 'có', F2: 2e6, A3: 'Nam', B3: 5e6, D3: 'có', F3: 3e6, A4: 'Tú', B4: 4e6, D4: 'có', E4: 'có', F4: 4e6, B6: 9e6, B8: 6e6 });
  const k = [await t.o('H2'), await t.o('H3'), await t.o('H4'), await t.o('C6'), await t.o('C7'), await t.o('C9')]; t.saiDung('Bài tự làm: Nam trước, Mai sau, Tú gỡ vướng', k.join() === 'Thu tiếp,Thu trước,Gỡ vướng trước,14000000,6000000,26000000', k.join('; '));
};
