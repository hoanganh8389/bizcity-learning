const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dien = async (t, chup = async () => {}) => {
  const hang = async (r, ...v) => { for (const [i, c] of ['B', 'C'].entries()) if (v[i] !== undefined) await t.dien(c + r, v[i]); };
  await hang(2, 14000000, 12000000); await hang(3, 80, 60); await hang(5, 14, 14); await hang(6, 14, 12); await chup('start', 1, 'Số liệu một tuần của hai quầy: trung bình mỗi đơn 175.000 và 200.000, Quầy 2 còn 2 ca lệch', 'C7');
  await hang(9, 'có', 'Lan'); await hang(10, 'chưa', 'Minh'); await hang(11, 'có', 'Hoa'); await chup('san-sang', 2, 'Ba việc hàng, nhân sự, kiểm tiền đều có người lo, nhân sự chưa xong', 'B10');
  await hang(14, 'x', 'Lan'); await hang(16, 175000); await hang(17, 180000); await chup('viec-thu', 3, 'Chọn một việc thử tuần tới là mời thêm một món, muốn đạt trung bình 180.000 mỗi đơn', 'B17');
};
const chup = (t) => (ten, k, alt, x) => t.chup(ten, k, alt, o(t, x));
export default async (t) => {
  await t.phieu(); await dien(t, chup(t));
  for (const [id, x] of [['tb-1', 'B4'], ['tb-2', 'C4'], ['lech-1', 'B7'], ['lech-2', 'C7'], ['san-sang', 'B18'], ['ket-luan', 'B19']]) t.so(id, await t.o(x));
  await chup(t)('result', 4, 'Kết luận của phiếu: chưa mở thêm, còn 1 việc chưa xong', 'B19');
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t); await t.dien('B10', 'có'); await t.dien('C10', '');
  await chup(t)('khong-ai-lo', 'ca-sai', 'Ba việc đều ghi có nhưng nhân sự không có người lo, phiếu báo còn việc chưa có người lo', 'B19');
  const n = await t.o('B18'), k = await t.o('B19'); t.saiDung('Ghi đủ ba việc nhưng bỏ trống người lo', n === 3 && k === 'Còn việc chưa có người lo', `${n} việc ghi có; ${k}`);
};
