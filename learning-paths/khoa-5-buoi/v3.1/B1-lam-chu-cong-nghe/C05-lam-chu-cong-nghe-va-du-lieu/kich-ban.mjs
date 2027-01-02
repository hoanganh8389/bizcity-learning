const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dong = async (t, r, ...v) => { for (const [i, c] of [...'BCDEF'].entries()) if (v[i]) await t.dien(c + r, v[i]); };
const MAI = 'Chị Mai', NAM = 'Anh Nam giữ máy', THANH = 'Anh Thành làm web', HEN = 'Anh Nam, 09/01';
const PM = [[2, MAI, NAM, 'Số phiên bản ở góc dưới', 'Đã kiểm'], [5, MAI, MAI, 'Màn Nhân viên, vai Chủ', 'Đã kiểm'], [6, MAI, 'Chị Mai và anh Nam', 'Danh bạ có 2 khách', 'Đã kiểm']];
const GIAY = [[3, THANH, THANH, 'Trang quản lý tên miền', 'Đã kiểm'], [4, MAI, NAM, 'Hóa đơn thuê máy', 'Đã kiểm']];
const SAO = [[7, MAI, NAM, '', 'Chờ', HEN], [8, MAI, NAM, '', 'Chờ', HEN]];
const dien = async (t, ds) => { for (const x of ds) await dong(t, ...x); };

export default async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await p.getByRole('button', { name: 'Cài đặt', exact: true }).click(); await p.getByText('Nhân viên & quyền').first().click();
  const hang = p.locator('tr').filter({ hasText: 'Chủ shop (dev)' }); await hang.waitFor(); await p.waitForTimeout(600);
  t.so('nguoi-chu', t.tien((await p.getByText(/^Chủ \(\d+\)$/).first().innerText()).match(/\d+/)[0]));
  await t.chup('start', 1, 'Màn Nhân viên có một người mang vai Chủ', hang);
  await p.getByRole('button', { name: 'Danh bạ', exact: true }).click(); await p.locator('.tbl').waitFor(); await p.waitForTimeout(900);
  t.so('so-khach', t.tien(await p.getByText(/^\d+ liên hệ$/).innerText())); t.so('nut-xuat', await p.getByRole('button', { name: /xuất|excel|sao lưu/i }).count());
  const pb = p.getByText(/^Open Backend phiên bản/); if (!/\d+\.\d+/.test(await pb.innerText())) throw new Error('Không thấy số phiên bản');
  await t.chup('danh-ba', 2, 'Danh bạ có 2 khách, góc dưới bên phải ghi phiên bản Open Backend', [p.locator('.tbl'), p.getByText(/^\d+ liên hệ$/)]);
  await t.phieu(); await t.dien('B10', MAI); await dien(t, PM);
  await t.chup('tu-kiem', 3, 'Phiếu ghi ba thứ bạn vừa tự thấy: bản cài, tài khoản chủ và dữ liệu khách', [o(t, 'G2'), o(t, 'G6')]);
  await dien(t, GIAY);
  await t.chup('ten-mien', 4, 'Tên miền đứng tên người làm web nên phiếu báo Người khác đứng tên', [o(t, 'G3'), o(t, 'G4')]);
  await dien(t, SAO);
  for (const [id, x] of [['cua-minh', 'B11'], ['nguoi-khac', 'B12'], ['con-cho', 'B13'], ['ket-qua', 'B14']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phiếu đủ 7 dòng: 4 thứ của mình, 1 thứ người khác đứng tên, 2 việc còn chờ', [o(t, 'A11'), o(t, 'B14')]);
};
export const caSai = async (t) => {
  await t.phieu(); await t.dien('B10', MAI); await dien(t, [...PM, ...GIAY]); await dong(t, 7, MAI, NAM, '', 'Đã kiểm'); await dien(t, SAO.slice(1));
  await t.chup('nghe-noi', 'ca-sai', 'Ghi Đã kiểm cho bản sao lưu khi chưa thấy tệp, phiếu báo Chưa có bằng chứng', [o(t, 'A7'), o(t, 'G14')]);
  const g = await t.o('G7'), k = await t.o('B14'), c = await t.o('B13'); t.saiDung('Nghe nói có sao lưu rồi ghi Đã kiểm', g === 'Chưa có bằng chứng' && k === 'Còn dòng phải điền' && c === 1, `${g}; còn chờ ${c}; ${k}`);
  await t.dien('E7', 'Chờ'); const h = await t.o('G7'); t.saiDung('Để Chờ mà không hẹn ngày hỏi', h === 'Thiếu ngày hẹn', h);
};
