import { randomUUID } from 'node:crypto';
import { chuanBi } from './chuan-bi.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const menu = async (t, ten) => { await t.page.getByRole('button', { name: ten, exact: true }).click(); await t.page.waitForTimeout(900); };
const bang = (t) => [t.page.locator('.tbl'), t.page.getByText(/^\d+ liên hệ$/)];
const dem = async (t) => t.tien(await t.page.getByText(/^\d+ liên hệ$/).innerText());
const homNay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
const api = (t) => `http://127.0.0.1:${t.env('API_PORT')}`;
const TEN = 'Hỏi thăm khách vừa mua', LOI = ', cảm ơn bạn đã mua ở shop. Đồ mặc có vừa ý không? Cần đổi size thì nhắn shop nhé.';
const soan = (t) => t.page.locator('#composer');
const moMua = async (t) => { await t.mo('/#/inbox'); await menu(t, 'Danh bạ'); const s = t.page.getByLabel('Lần mua cuối'); await s.waitFor(); return s; };
const moi = async (t, ...ds) => { for (const [r, ngay] of ds) { await t.dien('E' + r, 'x'); if (ngay) await t.dien('F' + r, ngay); } };

export default async (t) => {
  const p = t.page; await chuanBi(api(t));
  const s = await moMua(t);
  await s.selectOption({ label: '30 ngày chưa mua lại' }); await p.getByText('Không có liên hệ khớp bộ lọc').waitFor(); t.so('lau-chua-mua', 0);
  await s.selectOption({ label: 'Chọn khoảng ngày…' }); await p.getByLabel('Từ', { exact: true }).fill(homNay()); await p.getByLabel('đến', { exact: true }).fill(homNay()); await p.locator('.tbl').waitFor(); await p.waitForTimeout(1200);
  t.so('vua-mua', await dem(t));
  await t.chup('vua-mua', 1, 'Danh bạ lọc theo lần mua cuối từ hôm nay: còn Anh Bình và Cô Chi', bang(t));
  const bo = p.getByRole('button', { name: 'Bỏ khách từ chối nhận tin', exact: true }); await bo.click(); await p.waitForTimeout(1200);
  t.so('duoc-hoi', await dem(t)); if (!/Cô Chi/.test(await p.locator('.tbl tbody').innerText())) throw new Error('Không phải Cô Chi');
  await t.chup('bo-tu-choi', 2, 'Bật thêm Bỏ khách từ chối nhận tin, danh bạ còn một mình Cô Chi', bang(t));
  await menu(t, 'Cài đặt'); await p.getByRole('button', { name: /^Tin nhắn nhanh / }).click(); await p.getByRole('heading', { name: 'Tin nhắn nhanh' }).waitFor();
  await p.getByRole('button', { name: 'Thêm', exact: true }).and(p.locator('.page button')).first().click();
  await p.getByLabel('Tên', { exact: true }).fill(TEN); await p.getByLabel(/^Nội dung/).fill(`Chào {ten_khach}${LOI}`);
  await p.getByRole('button', { name: 'Lưu', exact: true }).click(); await p.locator('.tbl').getByText(TEN, { exact: true }).waitFor(); await p.waitForTimeout(400);
  await t.chup('loi-nhan', 3, 'Lời hỏi thăm khách vừa mua đã lưu trong Tin nhắn nhanh', p.locator('.tbl'));
  await menu(t, 'Hộp thư'); await p.getByRole('option').filter({ hasText: 'Cô nhận được áo rồi' }).click(); await p.waitForTimeout(600);
  await p.getByRole('button', { name: 'Tin nhắn nhanh', exact: true }).click(); await p.locator('.pitem').filter({ hasText: TEN }).click();
  const khung = await soan(t).inputValue(); t.so('nhap', khung === `Chào Cô Chi${LOI}` ? 'Đúng tên Cô Chi' : khung); t.so('da-gui', await p.locator('.msgs').getByText('cảm ơn bạn đã mua').count());
  await t.chup('nhap-co-chi', 4, 'Lời hỏi thăm nằm trong ô soạn của Cô Chi, đã điền đúng tên, chưa gửi', p.locator('.dinput'));
  await t.phieu(); await t.dien('B9', 30); await moi(t, [2, '05/01'], [5, '05/01']);
  for (const [id, x] of [['qua-moc', 'B10'], ['cho-nhan', 'B11'], ['bi-loai', 'B12'], ['hoi-truoc', 'B13'], ['ket-qua', 'B14']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phiếu khách cũ với mốc 30 ngày: 2 người chờ nhắn, 1 người bị loại, 1 người phải hỏi trước', [o(t, 'A2'), o(t, 'G14')]);
};
export const caSai = async (t) => {
  const p = t.page; await chuanBi(api(t)); await t.mo('/#/inbox');
  await p.getByRole('option').filter({ hasText: 'Áo khoác còn màu đen' }).click(); const dai = p.getByText('Khách đã từ chối nhận tin chào hàng. Chỉ trả lời điều khách hỏi.'); await dai.waitFor(); await p.waitForTimeout(500);
  const o1 = p.getByLabel('Tin chào hàng'), mo = await o1.isDisabled();
  await t.chup('khach-tu-choi', 'ca-sai', 'Khung chat của Anh Bình báo khách đã từ chối nhận tin chào hàng, ô Tin chào hàng bị khóa', dai);
  // gọi thẳng máy chủ: tin chào hàng tới khách đã từ chối phải bị chặn, không tin nào được tạo
  const g = api(t), { data: { token } } = await (await fetch(`${g}/api/v1/auth/dev-login`, { method: 'POST' })).json(), h = { authorization: `Bearer ${token}` };
  const hoi = (await (await fetch(`${g}/api/v1/conversations?limit=50`, { headers: h })).json()).data.find((x) => x.title === 'Anh Bình');
  const r = await fetch(`${g}/api/v1/messages`, { method: 'POST', headers: { ...h, 'content-type': 'application/json', 'idempotency-key': randomUUID() }, body: JSON.stringify({ conversationId: hoi.conversationId, text: 'Mời anh xem mẫu mới', purpose: 'marketing' }) }), loi = (await r.json()).error;
  t.saiDung('Nhắn chào hàng cho khách đã từ chối', mo && !r.ok, `ô Tin chào hàng ${mo ? 'bị khóa' : 'VẪN BẤM ĐƯỢC'}; máy chủ trả ${r.status}: ${loi?.message ?? ''}`);
  await t.phieu(); await t.dien('B9', 30); await moi(t, [2, '05/01'], [4], [5, '05/01']); const f = await t.o('G4'), k = await t.o('B14'), l = await t.o('B12'), n = await t.o('B11');
  t.saiDung('Mời Chị Hà trên phiếu dù chị đã từ chối', f === 'Sai: khách đã từ chối' && k === 'Phải bỏ người đã từ chối' && l === 0 && n === 2, `${f}; bị loại ${l}; chờ nhắn ${n}; ${k}`);
  await t.dien('E4', ''); await t.dien('E6', 'x'); const c = await t.o('G6'); t.saiDung('Mời khách chưa hỏi', c === 'Chưa hỏi mà đã mời', c);
};
