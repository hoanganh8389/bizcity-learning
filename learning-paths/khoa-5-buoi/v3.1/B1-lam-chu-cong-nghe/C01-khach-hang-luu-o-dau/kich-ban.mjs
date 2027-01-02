const danhBa = async (t) => { const p = t.page; await p.getByRole('button', { name: 'Danh bạ', exact: true }).click(); await p.locator('.tbl').waitFor(); await p.waitForTimeout(900); };
const bang = (t) => [t.page.locator('.tbl'), t.page.getByText(/^\d+ liên hệ$/)];
const dem = async (t) => t.tien(await t.page.getByText(/^\d+ liên hệ$/).innerText());
const the = (p, chu) => p.locator('.card').filter({ has: p.getByRole('heading', { name: chu }) });
const docCo = async (p) => { const d = the(p, 'Thông tin đã lưu'); await d.getByText('Cỡ', { exact: true }).waitFor(); return (await d.innerText()).match(/Cỡ\s*\n\s*(\S+)/)?.[1] ?? ''; };

export default async (t) => {
  const p = t.page;
  await t.mo('/#/inbox'); await danhBa(t); t.so('lien-he', await dem(t));
  await t.chup('start', 1, 'Danh bạ của shop có 2 khách: Anh Khoa và Nguyễn Thu Hương', bang(t));
  await p.locator('.tbl').getByText('Nguyễn Thu Hương').click(); await p.getByText('Dòng thời gian').waitFor(); await p.waitForTimeout(1000);
  const dt = the(p, /^Danh tính/); t.so('noi-nhan', t.tien((await dt.locator('h3').innerText()).match(/\d+/)[0]));
  const dong = p.locator('.card').filter({ hasText: 'Dòng thời gian' }); t.so('lan-cham', await dong.getByText(/^(← vào|→ ra)$/).count());
  await t.chup('ho-so', 2, 'Hồ sơ Nguyễn Thu Hương: nhắn từ bình luận Facebook và Fanpage, ba lần trao đổi nằm chung một chỗ', [dt, dong]);
  const diaChi = p.url();
  await p.getByRole('button', { name: 'Thêm thông tin' }).click();
  const hop = p.getByRole('dialog'); await hop.getByLabel('Loại').selectOption({ label: 'Cỡ' }); await hop.getByLabel('Giá trị').fill('M');
  await t.chup('ghi-co', 3, 'Phiếu Thêm thông tin: loại Cỡ, giá trị M', [hop.getByLabel('Loại'), hop.getByLabel('Giá trị')]);
  await hop.getByRole('button', { name: 'Lưu', exact: true }).click(); await docCo(p);
  await danhBa(t); await p.getByPlaceholder('Tên, số điện thoại…').fill('huong'); await p.waitForTimeout(1200); t.so('tim-lai', await dem(t));
  await t.chup('tim-lai', 4, 'Gõ huong vào ô tìm, danh bạ còn đúng một khách là Nguyễn Thu Hương', bang(t));
  // trình duyệt khác, chưa từng mở phần mềm
  const khac = await p.context().browser().newContext({ locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });
  try { const q = await khac.newPage(); await q.goto(diaChi); t.so('noi-khac', await docCo(q)); } finally { await khac.close(); }
  await p.goto('about:blank'); await p.goto(diaChi); await docCo(p); await p.waitForTimeout(600);
  await t.chup('check', 5, 'Mở lại hồ sơ bằng địa chỉ đã chép, mục Thông tin đã lưu vẫn ghi Cỡ M', the(p, 'Thông tin đã lưu'));
  const kin = await fetch(`${t.goc}/api/v1/contacts`); t.ghi(`Chưa đăng nhập mà hỏi danh bạ: máy chủ trả ${kin.status}`); if (kin.status !== 401) throw new Error(`Danh bạ mở cho người chưa đăng nhập: ${kin.status}`);
};
export const caSai = async (t) => {
  const p = t.page; await t.mo('/#/inbox'); await danhBa(t);
  const loc = p.getByRole('button', { name: 'Khách từ chối nhận tin', exact: true }); await loc.click();
  const trong = p.getByText('Không có liên hệ khớp bộ lọc'); await trong.waitFor();
  await t.chup('quen-bo-loc', 'ca-sai', 'Còn bật bộ lọc Khách từ chối nhận tin nên danh bạ trống, khách không bị mất', loc);
  await loc.click(); await p.locator('.tbl').waitFor(); await p.waitForTimeout(900); const n = await dem(t);
  t.saiDung('Để quên bộ lọc rồi tưởng mất khách', n === 2, `đang lọc: trống; bỏ lọc: ${n} liên hệ`);
};
