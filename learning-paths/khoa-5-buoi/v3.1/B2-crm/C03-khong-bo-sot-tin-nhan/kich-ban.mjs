import { napKhach } from '../C02-tiep-can-nhieu-khach-hon/nap-khach.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const dong = async (t, r, ...v) => { for (const [i, c] of [...'ABCDE'].entries()) if (v[i]) await t.dien(c + r, v[i]); };
const NHAP = 'Dạ chị Hương ơi, váy hoa giá 390.000đ ạ. Size M em xem kho rồi báo chị trước 16 giờ hôm nay nhé!';
const GHI = 'Việc: báo chị Hương còn size M không. Hẹn: trước 16 giờ hôm nay.';
const tab = async (t, ten) => { await t.page.locator('.tabs2').getByText(ten).click(); await t.page.waitForTimeout(1000); };
const HUONG = ['Chị Hương', 'Xem kho size M rồi báo', 'Chủ shop', 16];
const BA_VIEC = [HUONG, ['Anh Khoa', 'Gửi bảng giá sỉ 20 bộ', 'Chủ shop', 17], ['Chị An', 'Trả lời áo len màu be', 'Chủ shop', 17]];

export default async (t) => {
  const p = t.page;
  await napKhach(`http://127.0.0.1:${t.env('API_PORT')}`);
  await t.mo('/#/inbox'); await tab(t, 'Chờ trả lời'); await p.getByText(/^chờ \d+/).first().waitFor();
  t.so('dang-cho', await p.getByRole('option').count());
  const dau = p.getByRole('option').first(); if (!/Còn size M không shop\?/.test(await dau.innerText())) throw new Error('Chị Hương không đứng đầu danh sách chờ');
  await dau.click(); await p.waitForTimeout(600);
  await t.chup('start', 1, 'Mục Chờ trả lời có 5 khách, người chờ lâu nhất là Nguyễn Thu Hương ở trên cùng', p.locator('.dlist .items'));
  await p.getByRole('button', { name: 'Chưa ai giữ' }).click();
  await t.chup('giao-viec', 2, 'Hộp Giao hội thoại để chọn người lo cho chị Hương', p.getByRole('button', { name: 'Chủ shop (dev)' }));
  await p.getByRole('button', { name: 'Chủ shop (dev)' }).click();
  const giu = p.getByRole('button', { name: /^Giữ: / }); await giu.waitFor();
  t.so('nguoi-lo', (await giu.innerText()).replace('Giữ: ', '').trim());
  await p.getByRole('button', { name: 'Ghi chú nội bộ' }).click();
  await p.getByLabel('Soạn ghi chú nội bộ').fill(GHI); await p.getByRole('button', { name: 'Lưu ghi chú' }).click();
  const ghi = p.locator('.msgs .note').filter({ hasText: 'Hẹn: trước 16 giờ' }); await ghi.waitFor();
  await t.chup('ghi-chu', 3, 'Ghi chú nội bộ màu vàng nêu việc cần làm và giờ hẹn 16 giờ', ghi);
  await p.getByRole('button', { name: 'Trả lời khách' }).click(); await p.getByLabel('Soạn tin').fill(NHAP);
  await t.chup('ban-nhap', 4, 'Lời nháp nằm trong ô soạn, chưa gửi', p.locator('.dinput'));
  // đóng thẻ rồi mở lại: thẻ mới không dùng chung bộ nhớ của thẻ cũ
  await p.waitForTimeout(1500); await p.goto('about:blank');
  const moi = await p.context().newPage(); await moi.goto(`${t.goc}/#/inbox?filter=mine`); await moi.getByRole('option').first().waitFor(); await moi.getByRole('option').first().click(); await moi.waitForTimeout(1200);
  t.so('con-nhap', (await moi.getByLabel('Soạn tin').inputValue()) === NHAP ? 'Còn nguyên' : 'Mất nháp'); await moi.close();
  await t.mo('/#/inbox'); await tab(t, 'Của tôi'); t.so('cua-toi', await p.getByRole('option').count()); await p.getByRole('option').first().click(); await p.waitForTimeout(900);
  t.so('da-gui', await p.locator('.msgs').getByText('Size M em xem kho').count());
  await t.chup('check', 5, 'Mở lại mục Của tôi: lời nháp vẫn trong ô soạn, khung chat chưa có tin mới', [p.getByRole('option').first(), p.locator('.dinput')]);
  await t.phieu(); for (const [i, v] of BA_VIEC.entries()) await dong(t, i + 2, ...v);
  await t.dien('B8', 15); t.so('viec-du', await t.o('B9')); t.so('sap-toi', await t.o('B11'));
  await t.dien('B8', 17); t.so('qua-hen', await t.o('B10')); t.so('ket-qua', await t.o('B12'));
  await t.chup('result', 6, 'Phiếu lúc 17 giờ: việc của chị Hương báo Quá hẹn vì hẹn trước 16 giờ', [o(t, 'A2'), o(t, 'F12')]);
};
export const caSai = async (t) => {
  await t.phieu(); for (const [i, v] of BA_VIEC.entries()) await dong(t, i + 2, ...v); await t.dien('B8', 17); await t.dien('D2', '');
  await t.chup('thieu-hen', 'ca-sai', 'Việc trả lời chị Hương chưa có giờ hẹn, phiếu báo Thiếu giờ hẹn', [o(t, 'A2'), o(t, 'F12')]);
  const f = await t.o('F2'), q = await t.o('B10'), d = await t.o('B9'), s = await t.o('B11'), k = await t.o('B12');
  t.saiDung('Giao việc mà quên giờ hẹn', f === 'Thiếu giờ hẹn' && q === 0 && d === 2 && s === 2 && k === 'Còn việc chưa đủ', `${f}; việc đủ ${d}, quá hẹn ${q}, sắp tới ${s}; ${k}`);
  await t.dien('D2', 16); await t.dien('C2', ''); const c = await t.o('F2'); t.saiDung('Có hẹn mà không ai lo', c === 'Thiếu người lo', c);
};
