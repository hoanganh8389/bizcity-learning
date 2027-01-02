const N = 5e6, c = (t, k) => t.page.locator(`[data-o=${k}]`), dien = async (t, v) => { for (const [k, x] of Object.entries(v)) await t.dien(k, x); };
/** Cuộn tới đúng vùng cần xem rồi mới chụp. */
const chup = async (t, ten, k, alt, ...o) => { await c(t, o.at(-1)).evaluate((e) => e.scrollIntoView({ block: 'center' })); await t.chup(ten, k, alt, o.map((x) => c(t, x))); };
const NGOAI = { B3: N, F3: N, C4: N, E4: N, B5: N, E5: N }, THU = { B6: N, D6: -N }, CHON = { F12: 'x', F13: 'x' }, VAY = { B15: N, B16: 5, B17: 1e5, B20: 15e5 }, HO_SO = { B24: 'x', B25: 'x', B27: 'x' };

export default async (t) => {
  await t.phieu(); await dien(t, NGOAI); await chup(t, 'start', 1, 'Ba cách góp thêm, trả chậm, vay đã điền, cột Kiểm báo Khớp', 'G3', 'G4', 'G5');
  await dien(t, THU); for (const [id, k] of [['tien-tang', 'B7'], ['no-tang', 'E7'], ['von-tang', 'F7']]) t.so(id, await t.o(k));
  await chup(t, 'thu-no', 2, 'Ba cách làm tiền mặt tăng, hai cách làm mình nợ thêm, một cách làm vốn của chủ tăng', 'B7', 'F7');
  await dien(t, CHON); await chup(t, 'chon', 3, 'Bảng mỗi cách đổi lấy gì, đã chọn vay tiền và thu tiền khách đang nợ', 'F12', 'F13');
  await dien(t, VAY); for (const [id, k] of [['moi-thang', 'B18'], ['tong-phi', 'B19'], ['con-lai', 'B21'], ['tra-noi', 'B22']]) t.so(id, await t.o(k));
  await chup(t, 'thu-tra', 4, 'Thử trả khoản vay mẫu: mỗi tháng 1.100.000, còn lại 400.000, trả được mỗi tháng', 'B18', 'B22');
  await dien(t, HO_SO); t.so('ket-luan', await t.o('B29')); await chup(t, 'check', 5, 'Hồ sơ đã có ba thứ, kết luận còn thiếu 2 thứ', 'B29');
};
export const caSai = async (t) => {
  await t.phieu(); await dien(t, { ...NGOAI, ...THU, ...CHON, ...VAY, ...HO_SO, B20: 8e5 });
  await chup(t, 'thang-e', 'ca-sai', 'Tháng bán chậm chỉ dư 800.000: thiếu 300.000, phiếu ghi Không đủ trả, đừng ký', 'B20', 'B22');
  const a = [await t.o('B21'), await t.o('B22')]; t.saiDung('Thử bằng tháng bán chậm', a[0] === -3e5 && a[1] === 'Không đủ trả, đừng ký', a.join('; '));
  await dien(t, { E5: 0 }); const b = [await t.o('G5'), await t.o('B29')]; t.saiDung('Vay mà quên ghi nợ', b[0] === 'Lệch' && b[1] === 'Xem lại cột Kiểm ở bảng đầu', b.join('; '));
  await dien(t, { E5: 3e6, F5: 2e6, B15: 3e6, B16: 6, B17: 8e4, B20: 5e5 }); const s1 = [await t.o('G5'), await t.o('B18'), await t.o('B21'), await t.o('B19')];
  await dien(t, { B16: 10 }); const s2 = [await t.o('B18'), await t.o('B21'), await t.o('B19')]; t.saiDung('Bài tự làm: vay 3 triệu và góp 2 triệu', [...s1, ...s2].join() === 'Khớp,580000,-80000,480000,380000,120000,800000', [...s1, ...s2].join('; '));
};
