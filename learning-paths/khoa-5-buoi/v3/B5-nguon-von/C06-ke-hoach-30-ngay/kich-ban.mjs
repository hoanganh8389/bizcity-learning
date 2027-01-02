const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const chup = (t) => async (ten, k, alt, x) => { await o(t, x).scrollIntoViewIfNeeded(); await t.chup(ten, k, alt, o(t, x)); };
const dien = async (t, chup = async () => {}) => {
  for (const [r, v] of [[2, 9e6], [3, 3e6], [4, 6e6], [5, 6e6], [6, 3e6], [7, 4e6], [8, 13e6]]) await t.dien('B' + r, v);
  await chup('start', 1, 'Bảy số từ buổi 5 bài 1, hai ô Kiểm đều báo Khớp', 'B8');
  await t.dien('B10', 5e6); await t.dien('B11', 3e6); await t.dien('C11', 'Lan'); await t.dien('D11', '15/01/2027'); await t.dien('B12', 2e6); await t.dien('C12', 'Hoa'); await t.dien('D12', '25/01/2027');
  await chup('hai-viec', 2, 'Hai việc để có 5.000.000: thu khách nợ 3.000.000 và góp thêm 2.000.000, đều có người lo và hạn', 'B12');
  await t.dien('B13', 11e6); await t.dien('B14', 0); await chup('dong-tien', 3, 'Còn lại 0 đồng nếu vốn bên ngoài chưa về, 2.000.000 nếu mọi việc đúng hạn', 'B15');
  for (const [r, ai, cho, thieu] of [[19, 'chỉ tôi', 'Thư mục riêng', 'Chưa thử lấy lại'], [20, 'chỉ tôi', 'Open Cake', 'Hỏi lại đồng ý'], [21, 'kế toán', 'Open Kiot', 'Mới 1 ca'], [22, 'đối tác', 'Thư mục chung', 'Thiếu nhân sự']]) { await t.dien('B' + r, 'x'); await t.dien('C' + r, ai); await t.dien('D' + r, cho); await t.dien('E' + r, thieu); }
  await chup('mang-theo', 4, 'Bốn thứ mang theo từ buổi 1 đến buổi 4, có người được xem, nơi cất và chỗ còn thiếu', 'B22');
};
export default async (t) => {
  await t.phieu(); await dien(t, chup(t));
  t.so('von-gom', (await t.o('B11')) + (await t.o('B12')));
  for (const [id, x] of [['chua-ve', 'B15'], ['dung-han', 'B16'], ['no-d30', 'B17'], ['ket-luan', 'B23']]) t.so(id, await t.o(x));
  await chup(t)('result', 5, 'Kết luận của phiếu: bắt đầu được, nhớ xác minh vốn ngoài', 'B23');
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t); await t.dien('B14', 22e5);
  await chup(t)('tien-am', 'ca-sai', 'Phải trả 2.200.000 cho vốn bên ngoài trong 30 ngày: tiền còn lại âm 200.000', 'B16');
  const c = await t.o('B16'), k = await t.o('B23'); t.saiDung('Vay ngắn ngày mà phải trả ngay trong tháng', c === -2e5 && k === 'Tiền sẽ âm, sửa lại kế hoạch', `còn lại ${c}; ${k}`);
};
