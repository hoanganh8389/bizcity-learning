import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { chonQuay, mayBan, moMenu } from '../../kich-ban/kiot.mjs';

const SDT = '0900000001';
const nap = (t) => t.ghi(execFileSync(process.execPath, [join(import.meta.dirname, 'nap-don.mjs'), t.goc], { env: { ...process.env, KIOT_KEY: t.env('KIOT_DEV_KEY') }, encoding: 'utf8' }).trim());
const tong = (t) => t.page.locator('tr', { hasText: 'Tổng cộng' }).first();
const docTong = async (t) => { const s = (await tong(t).innerText()).replace(/\s+/g, ' '); return { don: Number(s.match(/(\d+) đơn/)[1]), tien: t.tien(s.match(/đơn ([\d.]+)/)[1]) }; };
const moDon = async (t) => { nap(t); await mayBan(t); await chonQuay(t); await moMenu(t, 'Tổng quan', 'Đơn hàng'); await tong(t).waitFor(); };
export default async (t) => {
  const p = t.page; await moDon(t);
  const het = await docTong(t); t.so('so-don', het.don); t.so('tong', het.tien);
  await t.chup('start', 1, 'Màn Đơn hàng của Quầy 1: bốn đơn trong ngày, tổng cộng 700.000 đồng', tong(t));
  await p.getByLabel('Lọc: SĐT').fill(SDT); await p.waitForTimeout(900);
  const loc = await docTong(t); t.so('don-khach', loc.don);
  await t.chup('tim-don', 2, 'Gõ số điện thoại 0900000001 vào ô lọc: còn hai đơn của Khách Mẫu 01', [p.getByLabel('Lọc: SĐT'), tong(t)]);
  await p.locator('tr', { hasText: '300.000' }).first().getByText(/HD-\d+-\d+/).click(); const h = p.getByTestId('order-detail'); await h.waitFor(); await p.waitForTimeout(600);
  const chu = (await h.innerText()).replace(/\s+/g, ' ');
  t.so('khach-tren-don', chu.match(/Khách Mẫu \d+/)?.[0] ?? ''); t.so('so-luong', t.tien(await h.locator('tbody tr').first().locator('td').nth(1).innerText())); t.so('tong-don', t.tien(chu.match(/Tổng ([\d.]+)/)[1]));
  await t.chup('result', 3, 'Chi tiết đơn: Khách Mẫu 01 mua 2 Sản phẩm A, tổng 300.000, trả tiền mặt', h);
  await p.getByRole('dialog').getByRole('button', { name: 'Đóng', exact: true }).last().click();
  await moMenu(t, 'Tổng quan', 'Khách hàng'); await p.getByLabel('Tìm khách').fill(SDT); await p.waitForTimeout(1200);
  await p.locator('tr', { hasText: 'Khách Mẫu 01' }).first().click(); await p.getByTestId('c-spent').waitFor(); await p.waitForTimeout(500);
  t.so('tong-chi', t.tien(await p.getByTestId('c-spent').innerText()));
  await t.chup('khach', 4, 'Lịch sử của Khách Mẫu 01: hai đơn, tổng chi 500.000 đồng', p.locator('section.ks-history'));
  await moMenu(t, 'Tổng quan', 'Ca bán'); await p.getByText('Ca đã chốt của quầy này').click(); const ca = p.locator('tr', { hasText: 'Khớp két' }).first(); await ca.waitFor();
  t.so('quay', (await ca.locator('td').first().innerText()).match(/Q\d+/)[0]);
  await ca.getByRole('button', { name: 'Xem' }).click(); await p.waitForTimeout(1000);
  const ban = p.getByText('Doanh thu', { exact: true }).last().locator('xpath=..'); t.so('ca-ban', t.tien((await ban.innerText()).replace('Doanh thu', '')));
  await t.chup('check', 5, 'Ca đã chốt của quầy Q1: bốn đơn, doanh thu 700.000 đồng', [p.getByRole('heading', { name: /Biên bản ca đã chốt/ }).or(p.getByText(/Biên bản ca đã chốt ·/)).first(), ban]);
};
export const caSai = async (t) => {
  const p = t.page; await moDon(t); const truoc = await docTong(t), ky = p.locator('select').filter({ has: p.locator('option', { hasText: 'Hôm qua' }) }).first();
  await ky.selectOption({ label: 'Hôm qua' }); await p.waitForTimeout(1200); const con = await p.getByText(/^HD-\d+-\d+$/).count();
  await t.chup('sai-ngay', 'ca-sai', 'Chọn nhầm kỳ Hôm qua: danh sách không có đơn nào', [ky, p.getByText('Không có đơn nào trong khoảng lọc.')]);
  await ky.selectOption({ label: 'Hôm nay' }); await tong(t).waitFor(); await p.waitForTimeout(800); const sau = await docTong(t);
  t.saiDung('Tìm đơn sai ngày rồi tưởng mất đơn', con === 0 && truoc.don === 4 && sau.don === 4, `Hôm qua: ${con} đơn; chọn lại Hôm nay: ${sau.don} đơn`);
};
