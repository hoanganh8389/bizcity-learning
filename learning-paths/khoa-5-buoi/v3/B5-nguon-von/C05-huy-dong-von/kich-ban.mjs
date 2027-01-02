const hang = async (t, r, ...v) => { for (const [i, c] of [...'BCDEF'].entries()) await t.dien(c + r, v[i]); };
const dienDu = async (t, chup = async () => {}) => {
  const N = 5000000;
  await hang(t, 2, 0, 0, 0, 0, 0); await hang(t, 3, N, 0, 0, 0, N); await chup('start', 1, 'Phiếu sau khi điền cách giữ lại lợi nhuận và cách góp thêm vốn, cột Kiểm báo Khớp', 'G3');
  await hang(t, 4, 0, 0, N, N, 0); await hang(t, 5, N, 0, 0, N, 0); await chup('phai-tra', 2, 'Hai cách trả chậm và vay: cột Mình nợ người khác cùng tăng 5.000.000', 'E5');
  await hang(t, 6, N, -N, 0, 0, 0); await chup('thu-no', 3, 'Thu tiền khách nợ: tiền tăng 5.000.000, khách nợ giảm 5.000.000', 'C6');
};
export default async (t) => {
  await t.phieu();
  await dienDu(t, (ten, k, alt, o) => t.chup(ten, k, alt, t.page.locator(`[data-o=${o}]`)));
  await t.dien('H3', 'x'); await t.dien('H6', 'x');
  for (const [id, o] of [['tang-tien', 'B8'], ['tang-no', 'B9'], ['da-chon', 'B10'], ['ket-qua', 'B11']]) t.so(id, await t.o(o));
  await t.chup('result', 4, 'Phiếu hoàn chỉnh: đã chọn 2 cách để tìm hiểu tiếp', t.page.locator('[data-o=B11]'));
};
export const caSai = async (t) => {
  await t.phieu(); await dienDu(t); await t.dien('H3', 'x'); await t.dien('H6', 'x'); await t.dien('E5', 0);
  await t.chup('quen-ghi-no', 'ca-sai', 'Dòng vay báo Lệch khi quên ghi khoản nợ', t.page.locator('[data-o=G5]'));
  const g = await t.o('G5'), k = await t.o('B11'); t.saiDung('Vay mà quên ghi nợ', g === 'Lệch' && k.startsWith('Còn dòng lệch'), `${g}; ${k}`);
};
