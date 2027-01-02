const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dong = async (t, r, ...v) => { for (const [i, x] of v.entries()) await t.dien('BCD'[i] + r, x); };
const dien = async (t, chup = async () => {}) => {
  await t.phieu();
  await dong(t, 2, 'Open Cake', 'Open Kiot', 'Chép tay'); await chup('start', 1, 'Dòng khách hỏi mua: từ Open Cake sang Open Kiot, đang chép tay, ô Kiểm báo Đúng', ['A2', 'E2']);
  await dong(t, 3, 'Open Kiot', 'Open Kiot', 'Tự chạy'); await chup('kho', 2, 'Dòng trừ kho: bán và kho cùng nằm trong Open Kiot nên tự chạy', ['A3', 'E3']);
  await dong(t, 4, 'Open Kiot', 'Open Kế Toán', 'Chép tay'); await dong(t, 5, 'Open Kiot', 'Open Cake', 'Chép tay'); await chup('so-tien', 3, 'Đủ bốn dòng bản đồ đúng, ba chỗ còn chép tay', ['A14', 'B15']);
  for (const [r, a, b] of [[7, 8, 2], [8, 1, 20], [9, 8, 1]]) await dong(t, r, a, b); await chup('nhap-lai', 4, 'Cộng 44 phút nhập lại mỗi ngày, chép tiền bán sang Open Kế Toán tốn nhất', ['A7', 'E10']);
  await dong(t, 12, 'HD-2027-0001', 'HD-2027-0001'); await dong(t, 13, 300000, 300000);
};
export default async (t) => {
  await dien(t, (ten, k, alt, x) => t.chup(ten, k, alt, [x].flat().map((y) => o(t, y))));
  for (const [id, x] of [['dung', 'B14'], ['chep-tay', 'B15'], ['phut', 'D10'], ['ton-nhat', 'E8'], ['so-don', 'E12'], ['tien-don', 'E13'], ['ket-qua', 'B16']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Dò lại một đơn: số đơn và tiền khớp, bản đồ đã xong', [o(t, 'A12'), o(t, 'E16')]);
};
export const caSai = async (t) => {
  await dien(t); await t.dien('D4', 'Tự chạy');
  await t.chup('tuong-tu-chay', 'ca-sai', 'Ghi Tự chạy ở dòng tiền bán: phiếu báo bản thử chưa tự chạy', [[o(t, 'A4'), o(t, 'E4')], [o(t, 'A14'), o(t, 'B16')]]);
  const c = await t.o('E4'), k = await t.o('B16'); t.saiDung('Tưởng tiền bán tự vào sổ kế toán', c === 'Bản thử chưa tự chạy' && k === 'Xem lại bản đồ', `${c}; ${k}`);
  await t.dien('D4', 'Chép tay'); await t.dien('C13', 30000);
  const e = await t.o('D13'), m = await t.o('E13'), q = await t.o('B16'); t.saiDung('Chép thiếu một số 0', e === 270000 && m === 'Lệch' && q === 'Dò lại đơn bị lệch', `chênh ${e}; ${m}; ${q}`);
  await t.dien('C13', 300000); await t.dien('C7', '2 phút');
  const f = await t.o('D7'), g = await t.o('D10'), i = await t.o('B16'); t.saiDung('Gõ chữ vào ô số', [f, g, i].every((x) => x === 'Chỉ gõ chữ số'), `${f}; ${g}; ${i}`);
};
