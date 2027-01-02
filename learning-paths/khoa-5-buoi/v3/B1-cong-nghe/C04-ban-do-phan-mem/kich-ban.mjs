const dien = async (t, chup = async () => {}) => {
  await t.phieu();
  await t.dien('B2', 'Open Cake'); await chup('start', 1, 'Dòng cuộc trò chuyện với khách đã điền Open Cake và báo Đúng chỗ', 'C2');
  await t.dien('B3', 'Open Kiot'); await t.dien('B4', 'Open Kiot'); await chup('don-hang', 2, 'Hai dòng đơn bán và hàng ở quầy điền Open Kiot, báo Đúng chỗ', 'C4');
  await t.dien('B5', 'Open Kế Toán'); await t.dien('B6', 'Open Kế Toán'); await chup('so-tien', 3, 'Đủ 5 dòng đúng chỗ sau khi điền Open Kế Toán', 'B17');
  await t.dien('B9', 'Chưa'); await chup('tach-rieng', 4, 'Ghi nhận ba bản thử chưa tự gửi số cho nhau', 'C9');
  await t.dien('B14', 'Open Kiot'); await t.dien('B15', 350000);
};
export default async (t) => {
  await dien(t, (ten, k, alt, o) => t.chup(ten, k, alt, t.page.locator(`[data-o=${o}]`)));
  for (const [id, o] of [['dung-cho', 'B17'], ['tach-rieng', 'C9'], ['kiem-ai', 'B18'], ['ket-qua', 'B20']]) t.so(id, await t.o(o));
  await t.chup('result', 5, 'Bản đồ hoàn chỉnh: câu trả lời của AI khớp với số trong phần mềm', t.page.locator('[data-o=B20]'));
};
export const caSai = async (t) => {
  await dien(t); await t.dien('B9', 'Có');
  await t.chup('tuong-tu-noi', 'ca-sai', 'Ghi Có ở dòng tự gửi số: phiếu báo sai và chưa cho hoàn thành', t.page.locator('[data-o=C9]'));
  const c = await t.o('C9'), k = await t.o('B20'); t.saiDung('Tưởng các phần mềm tự gửi số cho nhau', c.startsWith('Sai') && k.startsWith('Xem lại'), `${c}; ${k}`);
};
