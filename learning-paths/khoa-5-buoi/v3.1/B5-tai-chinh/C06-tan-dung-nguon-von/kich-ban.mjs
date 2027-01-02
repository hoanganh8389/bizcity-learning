const c = (t, k) => t.page.locator(`[data-o=${k}]`), dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); };
/** Cuộn tới đúng vùng cần xem rồi mới chụp. */
const chup = async (t, ten, k, alt, ...o) => { await c(t, o.flat().at(-1)).evaluate((e) => e.scrollIntoView({ block: 'center' })); await t.chup(ten, k, alt, o.map((x) => Array.isArray(x) ? x.map((y) => c(t, y)) : c(t, x))); };
const DAU = { B2: 'Nhập 100 cái Sản phẩm A', B3: 13e6, B4: 6e6, B5: 2e6, B6: 'có' };
const TUAN = { B8: 1e6, C8: 1e6, D8: 1e6, E8: 1e6, B11: 3e6, C11: 3e6, D11: 2e6, E11: 3e6, C9: 3e6, C10: 5e6, C12: 10e6, E13: 11e5 };
const VIEC = { B18: 'Tâm', C18: '10/02/2027', B19: 'Tôi', C19: '10/02/2027', B20: 'Vy', C20: '12/02/2027', B24: 44e5 };

export default async (t) => {
  await t.phieu(); await dien(t, DAU); await chup(t, 'start', 1, 'Phần đầu kế hoạch: nhập 100 cái, tiền 13.000.000, khách nợ 6.000.000, dự phòng 2.000.000', 'B2', 'B6');
  await dien(t, TUAN); t.so('tuan4-10', await t.o('E14')); await chup(t, 'bon-tuan', 2, 'Bốn tuần nếu đúng kế hoạch: còn lại 11.000.000, 7.000.000, 6.000.000, 2.900.000', 'B14', 'E14');
  t.so('cham-10', await t.o('E15')); t.so('kl-10', await t.o('B16')); await chup(t, 'khach-cham', 3, 'Nếu khách chưa trả nợ, tuần 4 còn âm 100.000, kết luận Có tuần hết tiền', 'B15', 'E15', 'B16');
  await dien(t, { C12: 7e6, B2: 'Nhập 70 cái Sản phẩm A' }); t.so('tuan4-7', await t.o('E14')); t.so('cham-7', await t.o('E15')); t.so('ket-luan', await t.o('B16'));
  await chup(t, 'result', 4, 'Nhập 70 cái: khách chưa trả nợ thì tuần 4 vẫn còn 2.900.000, đủ chi và giữ được dự phòng', 'B15', 'E15', 'B16');
  await dien(t, VIEC); t.so('no-30', await t.o('B23'));
  await chup(t, 'check', 5, 'Người lo, hạn của ba việc và ba con số nhìn lại vào ngày thứ 30', ['B18', 'C20'], ['B22', 'B24']);
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { ...DAU, ...TUAN, B2: 'Nhập 70 cái Sản phẩm A', C12: 7e6, ...VIEC, E13: '' });
  await chup(t, 'quen-tra', 'ca-sai', 'Xoá khoản phải trả: tuần 4 tăng lên 7.000.000 nhưng kết luận nhắc chưa ghi tiền phải trả', 'E13', 'E14', 'B16');
  const a = [await t.o('E14'), await t.o('B16')]; t.saiDung('Quên khoản phải trả lại cho vốn huy động', a[0] === 7e6 && a[1] === 'Chưa ghi tiền phải trả cho vốn huy động', a.join('; '));
  await dien(t, { E13: 11e5, C9: 7e6 }); const b = await t.o('B16'); t.saiDung('Dự định thu nhiều hơn số khách đang nợ', b === 'Thu nhiều hơn số khách đang nợ', b);
  await dien(t, { B2: 'Sửa quầy hàng', B3: 8e6, B4: 5e6, B5: 3e6, B6: 'không', B8: 15e5, C8: 15e5, D8: 15e5, E8: 15e5, B11: 2e6, C11: 2e6, D11: 2e6, E11: 2e6, C9: '', D9: 2e6, C10: 3e6, C12: 4e6, E13: '' });
  const s = [await t.o('E14'), await t.o('E15'), await t.o('B16')]; await dien(t, { C10: '' }); s.push(await t.o('E15'), await t.o('B16'));
  t.saiDung('Bài tự làm: sửa quầy, người nhà góp rồi đổi ý', s.join() === '7000000,5000000,Đủ chi và giữ được dự phòng,2000000,Đủ chi nhưng lẹm vào dự phòng', s.join('; '));
};
