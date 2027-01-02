import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { moCa, themHang } from '../../kich-ban/kiot.mjs';

// Chạy trên bản Kiot có tài khoản thật (--ban 5), đăng nhập bằng tài khoản chủ.
async function dangNhap(t) {
  const p = t.page; await t.mo('/#/ban-hang'); await p.getByLabel('Email').fill('chu@an-viet.example'); await p.locator('input[type=password]').fill(t.env('LAB_PW'));
  await p.getByRole('button', { name: 'Đăng nhập', exact: true }).click(); await p.getByRole('combobox', { name: 'Tìm sản phẩm' }).waitFor(); await p.waitForTimeout(1200);
}
const tong = (p) => p.getByTestId('receipt-total');
async function ban(t, ma, sl, dua) {
  const p = t.page; await themHang(t, ma, sl);
  await p.keyboard.press('F7'); await p.getByLabel('Khách đưa').fill(String(dua)); await p.waitForTimeout(700);
  await p.getByRole('button', { name: 'Xác nhận (Enter)' }).click(); await tong(p).waitFor();
}
async function moDon(t) {
  const p = t.page; await p.getByRole('dialog').getByRole('button', { name: 'Đóng', exact: true }).first().click();
  await p.getByRole('button', { name: 'Tổng quan', exact: true }).click(); await p.getByText('Đơn hàng', { exact: true }).first().click();
  await p.getByText('Tổng cộng').waitFor(); await p.waitForTimeout(800);
}
const dongTong = (p) => p.locator('tr', { hasText: 'Tổng cộng' });
async function docMan(t) { const o = (await dongTong(t.page).locator('td').allInnerTexts()).map((x) => x.trim()); return { don: t.tien(o.find((x) => /^\d+ đơn$/.test(x))), tien: t.tien(o.find((x) => /^\d{1,3}(\.\d{3})+$/.test(x))) }; }
/** Bấm Xuất Excel, mở lại đúng tệp vừa tải: đếm dòng có Mã đơn, cộng cột Tổng tiền. */
async function xuat(t) {
  const p = t.page, cho = p.waitForEvent('download'); await p.getByRole('button', { name: 'Xuất Excel' }).click();
  const tai = await cho, duong = await tai.path(), X = (await import('exceljs')).default, w = new X.Workbook(); await w.xlsx.load(readFileSync(duong));
  const s = w.worksheets[0], dau = s.getRow(1).values, cMa = dau.indexOf('Mã đơn'), cTien = dau.indexOf('Tổng tiền'), ma = []; let tien = 0;
  s.eachRow((r) => { const m = String(r.getCell(cMa).value ?? ''); if (/^HD-/.test(m)) { ma.push(m); tien += Number(r.getCell(cTien).value); } });
  t.ghi(`Tệp ${tai.suggestedFilename()} sha256 ${createHash('sha256').update(readFileSync(duong)).digest('hex')}: ${ma.join(', ')}; tổng ${tien}`);
  return { don: ma.length, tien };
}
export default async (t) => {
  const p = t.page;
  await dangNhap(t); await moCa(t, 500000); await ban(t, 'SP-A', 2, 300000); await t.chup('start', 1, 'Đơn mẫu thứ nhất đã chốt, tổng 300.000 đồng', tong(p));
  await p.getByRole('button', { name: 'Bán đơn mới (Enter)' }).click(); await p.waitForTimeout(500);
  await ban(t, 'SP-B', 1, 50000); await t.chup('don-hai', 2, 'Đơn mẫu thứ hai đã chốt, tổng 50.000 đồng', tong(p));
  await moDon(t); const man = await docMan(t); t.so('don-man-hinh', man.don); t.so('tien-man-hinh', man.tien);
  await t.chup('man-hinh', 3, 'Danh sách đơn hàng, dòng Tổng cộng ghi 2 đơn và 350.000', dongTong(p));
  const tep = await xuat(t); t.so('don-trong-tep', tep.don); t.so('tien-trong-tep', tep.tien);
  await t.chup('xuat', 4, 'Nút Xuất Excel ở màn Đơn hàng', p.getByRole('button', { name: 'Xuất Excel' }));
  await t.phieu(); await t.dien('B2', man.don); await t.dien('B3', man.tien); await t.dien('C2', tep.don); await t.dien('C3', tep.tien);
  await t.chup('check', 5, 'Số đơn và tổng tiền trong tệp khớp với màn hình', p.locator('[data-o=D3]'));
  for (const [o, v] of [['B6', 'Máy tính cửa hàng'], ['C6', 'Ổ cứng rời ở nhà'], ['B7', 'Chủ cửa hàng'], ['C7', 'Chị Mai quản lý'], ['B8', 'Hôm nay'], ['C8', 'Hôm nay'], ['B9', 'Anh Nam giữ máy']]) await t.dien(o, v);
  t.so('ket-qua', await t.o('B13')); await t.chup('result', 6, 'Phiếu giữ bản sao đủ hai nơi cất, người giữ và người giúp', p.locator('[data-o=B13]'));
};
export const caSai = async (t) => {
  const p = t.page;
  await dangNhap(t); await moCa(t, 500000); await ban(t, 'SP-A', 2, 300000); await p.getByRole('button', { name: 'Bán đơn mới (Enter)' }).click(); await p.waitForTimeout(500); await ban(t, 'SP-B', 1, 50000);
  await moDon(t); const man = await docMan(t), loc = p.getByLabel('Lọc: Mã đơn'); await loc.fill('0001'); await p.waitForTimeout(1200);
  const thieu = await xuat(t); await loc.fill(''); await p.waitForTimeout(1200); const du = await xuat(t);
  await t.phieu(); await t.dien('B2', man.don); await t.dien('B3', man.tien); await t.dien('C2', thieu.don); await t.dien('C3', thieu.tien);
  await t.chup('tep-thieu', 'ca-sai', 'Tệp xuất khi còn bộ lọc chỉ có 1 đơn: phiếu báo Lệch và nhắc xuất lại', p.locator('[data-o=D2]'));
  const k = await t.o('B13');
  t.saiDung('Quên bỏ bộ lọc trước khi xuất', thieu.don === 1 && thieu.tien === 300000 && k.startsWith('Tệp chưa khớp') && du.don === 2 && du.tien === 350000, `tệp có ${thieu.don} đơn, ${thieu.tien}; phiếu: ${k}; bỏ lọc rồi xuất lại được ${du.don} đơn, ${du.tien}`);
};
