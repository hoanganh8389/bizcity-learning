// Người phụ trách máy chạy trước buổi học: nạp năm phiếu chi mẫu của An Việt trên bản thử Open Kế Toán, tổng 2.600.000đ.
//   KT_PASSWORD='...' node chuan-bi.mjs nap http://127.0.0.1:18088   lập các phiếu còn thiếu (ba phiếu của bài C02 và hai phiếu của bài này)
//   KT_PASSWORD='...' node chuan-bi.mjs go  http://127.0.0.1:18088   hủy cả năm phiếu, tiền mặt về lại 13.000.000đ
// Chạy "nap" lại không tạo trùng. Lập và hủy bằng đúng chức năng của phần mềm, không sửa cơ sở dữ liệu. Chỉ nhận địa chỉ trên chính máy này.
// Đã "go" rồi mà muốn dạy lại thì trả bản thử về ban đầu trước: phiếu hủy vẫn để lại dòng ghi âm trong báo cáo chi tiết chi phí.
import { noi } from '../C01-don-hang-tu-quay-toi-so/chuan-bi.mjs';

// Ba khoản đầu trùng với bài C02.
/** Khoản giao hàng cố ý có hai phiếu giống hệt nhau: người học phải tự tìm ra và đi hỏi, phần mềm không kết luận hộ. */
const DU = [['Trả tiền thuê cửa hàng', '64172', 1200000], ['Trả tiền điện nước', '64173', 300000], ['Trả tiền giao hàng', '64174', 500000], ['Trả tiền giao hàng', '64174', 500000], ['Mua túi đựng hàng', '64121', 100000]], NGAY = '2027-01-02', CN = 'AV01';

export async function chuanBi(goc, matKhau, viec = 'nap') {
  const goi = await noi(goc, matKhau), co = (await goi('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=50&branchCode=${CN}`)).filter((d) => d.docType === 'payment' && !['cancelled', 'voided'].includes(d.status));
  if (viec === 'go') for (const d of co) await goi('POST', '/documents/cancel', { docKey: d.docKey, reason: 'Trả về dữ liệu gốc sau buổi học' });
  else {
    const con = co.map((d) => d.description);
    for (const [description, tk, amount] of DU) { const i = con.indexOf(description); if (i >= 0) { con.splice(i, 1); continue; } await goi('POST', '/vouchers', { docType: 'payment', branchCode: CN, docDate: NGAY, description, lines: [{ debitAccount: tk, creditAccount: '1111', amount, description }] }); }
  }
  return (await goi('GET', `/reports/cash-balances?from=2027-01-01&to=2027-01-31&branchCodes=${CN}`)).totals.closing;
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('C03-tien-lang-phi-o-dau/chuan-bi.mjs')) {
  const [viec, goc = 'http://127.0.0.1:18088'] = process.argv.slice(2);
  if (!['nap', 'go'].includes(viec) || !process.env.KT_PASSWORD) { console.error("Dùng: KT_PASSWORD='...' node chuan-bi.mjs nap|go http://127.0.0.1:<cổng>"); process.exit(2); }
  const tien = await chuanBi(goc, process.env.KT_PASSWORD, viec), dung = viec === 'nap' ? 10400000 : 13000000;
  console.log(`${tien === dung ? 'khớp' : 'LỆCH'}  tiền mặt còn ${tien} (đáp án ${dung})`); process.exitCode = tien === dung ? 0 : 1;
}
