import { chuanBi } from '../C04-cham-khach-quay-lai/chuan-bi.mjs';

const o = (t, x) => t.page.locator(`[data-o=${x}]`);
const menu = async (t, ten) => { await t.page.getByRole('button', { name: ten, exact: true }).click(); await t.page.waitForTimeout(900); };
const nut = (t, ten) => t.page.getByRole('button', { name: ten, exact: true });
const bam = async (t, ten) => { await nut(t, ten).click(); await t.page.waitForTimeout(1200); };
const bang = (t) => [t.page.locator('.tbl'), t.page.getByText(/^\d+ liên hệ$/)];
const dem = async (t) => t.tien(await t.page.getByText(/^\d+ liên hệ$/).innerText());
const ten = async (t) => t.page.locator('.tbl tbody').innerText();
const co = (chu, ...ds) => { for (const d of ds) if (!chu.includes(d)) throw new Error(`Thiếu ${d} trong: ${chu}`); };
const san = (t) => chuanBi(`http://127.0.0.1:${t.env('API_PORT')}`);
const DUNG = ['Cơ hội', 'Cơ hội', 'Cơ hội', 'Không mời', 'Đã mua'], VIEC = ['Xem kho, báo size M', 'Soạn đơn gửi anh', 'Gửi ảnh áo màu be'];
const cot = async (t, c, ds) => { for (const [i, v] of ds.entries()) await t.dien(`${c}${i + 2}`, v); };

export default async (t) => {
  const p = t.page; await san(t); await t.mo('/#/inbox');
  // cách cũ: mở và đọc từng cuộc chat của 5 khách
  for (const tin of ['Còn size M không shop', 'Ok em, gửi luôn nhé', 'Áo len này có màu be', 'Áo khoác còn màu đen', 'Cô nhận được áo rồi']) { await p.getByRole('option').filter({ hasText: tin }).first().click(); await p.locator('.msgs').getByText(tin).first().waitFor(); }
  await p.waitForTimeout(500); await t.chup('cach-cu', 1, 'Cách cũ: mở Hộp thư và đọc từng tin, đang đọc tin của Cô Chi', p.locator('.msgs').getByText('Cô nhận được áo rồi').first());
  // cách mới: lọc danh bạ
  await menu(t, 'Danh bạ'); await bam(t, 'Đang hỏi'); await bam(t, 'Bỏ khách từ chối nhận tin');
  t.so('co-hoi-loc', await dem(t)); co(await ten(t), 'Nguyễn Thu Hương', 'Anh Khoa', 'Chị An');
  await t.chup('co-hoi', 2, 'Danh bạ bật Đang hỏi và Bỏ khách từ chối nhận tin: còn 3 khách', bang(t));
  await bam(t, 'Đang hỏi'); await bam(t, 'Đã mua'); t.so('da-mua-loc', await dem(t)); co(await ten(t), 'Cô Chi');
  await bam(t, 'Đã mua'); await bam(t, 'Khách từ chối nhận tin'); t.so('tu-choi-loc', await dem(t)); co(await ten(t), 'Anh Bình');
  await t.chup('khong-moi', 3, 'Danh bạ bật Khách từ chối nhận tin: còn một mình Anh Bình', bang(t));
  await t.phieu(); await cot(t, 'B', DUNG); await cot(t, 'C', DUNG); await cot(t, 'D', DUNG); await cot(t, 'E', VIEC);
  await t.chup('bang-co-hoi', 4, 'Phiếu đã xếp 5 khách theo hai cách, soát lại và ghi việc tiếp theo cho 3 cơ hội', [o(t, 'D2'), o(t, 'F6')]);
  await t.dien('B11', 5); await t.dien('C11', 2);
  for (const [id, x] of [['dung-cu', 'B9'], ['dung-moi', 'C9'], ['loi-moi', 'C10'], ['toc-cu', 'B12'], ['toc-moi', 'C12'], ['he-so', 'C13'], ['co-hoi', 'B14'], ['ket-qua', 'B17']]) t.so(id, await t.o(x));
  await t.chup('result', 5, 'Phần đo của phiếu với số phút ví dụ 5 và 2: hệ số 2,5 và 3 cơ hội bán hàng', [o(t, 'A9'), o(t, 'C17')]);
};
export const caSai = async (t) => {
  const p = t.page; await san(t); await t.mo('/#/inbox'); await menu(t, 'Danh bạ'); await bam(t, 'Đang hỏi'); const n = await dem(t); co(await ten(t), 'Anh Bình');
  // phần tự làm: Chị An vừa mua, đổi nhãn rồi lọc lại
  await t.mo('/#/inbox'); await p.getByRole('option').filter({ hasText: 'Áo len này có màu be' }).first().click(); await p.waitForTimeout(600);
  for (const x of [/Đã mua/, /Đang hỏi/]) { await p.locator('.dlabels').getByText(x).click(); await p.waitForTimeout(900); }
  await menu(t, 'Danh bạ'); await bam(t, 'Đang hỏi'); await bam(t, 'Bỏ khách từ chối nhận tin'); const a = await dem(t); await bam(t, 'Đang hỏi'); await bam(t, 'Đã mua'); const b = await dem(t);
  t.saiDung('Đổi nhãn Chị An thì danh sách đổi theo', a === 2 && b === 2, `Đang hỏi còn ${a}, Đã mua ${b}`);
  await t.phieu(); await cot(t, 'B', DUNG); await cot(t, 'C', DUNG.with(3, 'Cơ hội')); await cot(t, 'D', DUNG); await cot(t, 'E', VIEC); await t.dien('B11', 5); await t.dien('C11', 1);
  const f = await t.o('F5'), h = await t.o('C13'), k = await t.o('B17'), d = await t.o('C9'), s = await t.o('C10'), m = await t.o('C12');
  await t.chup('nhanh-ma-sai', 'ca-sai', 'Cách mới chỉ mất 1 phút nhưng xếp sai Anh Bình, phiếu không cho tính hệ số', [o(t, 'A5'), o(t, 'F17')]);
  t.saiDung('Quên bỏ khách từ chối khi lọc', n === 4 && f === 'Cách mới xếp sai' && h === 'Sửa lỗi trước' && d === 4 && s === 1 && m === 4 && k === 'Cách mới còn xếp sai', `lọc ra ${n} khách; ${f}; đúng ${d}, sai ${s}, mỗi phút ${m}; ${h}; ${k}`);
  await t.dien('C5', 'Không mời'); await t.dien('C11', ''); const c = await t.o('C13'); t.saiDung('Quên bấm giờ cách mới', c === 'Chưa đủ số', c);
};
