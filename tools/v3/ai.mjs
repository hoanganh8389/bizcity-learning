// Phần trợ lý AI và gói của khóa V3.1: 21 công thức (B2–B5), trạng thái tính từ bằng chứng, bảng AI.md, GOI.md và bộ kiểm.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { GOC, KHOA, V3, danhMuc, docJson } from './chung.mjs';

export const CO_AI = KHOA === 'v3.1';
const TEN = { cake: 'Open Cake', kiot: 'Open Kiot', ketoan: 'Open Kế Toán' }, kw = (s) => String(s).replace(/\|/g, '\\|');
export const docAI = (goc = GOC) => docJson(join(goc, V3, 'ai/recipe.json'));
export const docGoi = (goc = GOC) => docJson(join(goc, V3, 'goi/goi.json'));
const bangChung = (r, goc) => { const f = join(goc, V3, 'ai/evidence', `${r.id.slice(5)}.json`); return existsSync(f) ? docJson(f) : null; };
/** SAN_SANG: trợ lý thật đã chạy đúng trên bản đã phát hành. CHO_BAN_MOI: đúng trên nhánh chưa phát hành. CHUA_THU: chưa chạy. */
export function trangThaiAI(r, goc = GOC) {
  const e = bangChung(r, goc);
  if (!e) return { tt: 'CHUA_THU', ly_do: r.con_thieu ?? 'Chưa chạy trợ lý với câu lệnh này.', e };
  if (e.prompt !== r.prompt) return { tt: 'CHUA_THU', ly_do: 'Câu lệnh đã đổi sau lần chạy.', e };
  if (!e.dat || !e.cham.length || e.cham.some((c) => !c.dat)) return { tt: 'CHUA_DAT', ly_do: 'Trợ lý trả lời chưa đúng đáp án.', e };
  return e.may_chu.phat_hanh ? { tt: 'SAN_SANG', ly_do: `Đúng trên ${TEN[e.may_chu.app]} ${e.may_chu.ban}.`, e } : { tt: 'CHO_BAN_MOI', ly_do: `Đúng trên ${e.may_chu.ban}; chờ gộp và phát hành.`, e };
}
/** Phần AI của một bài đưa lên trang học. */
export function aiChoTrang(id, goc = GOC) {
  const A = docAI(goc), r = A.bai.find((x) => x.id === id); if (!r) return null;
  const t = trangThaiAI(r, goc), app = t.e?.may_chu.app;
  return { san_sang: t.tt === 'SAN_SANG', che_do: r.che_do, prompt: r.prompt, lam_gi: r.lam_gi, thay: r.thay, tu_kiem: r.tu_kiem, ghi_chu: r.ghi_chu, tro_ly: A.tro_ly_da_chay, ban: t.e ? `${TEN[app]} ${t.e.may_chu.ban}` : null, ket_noi: A.ket_noi[app] ?? [], loi: A.loi };
}
const DAU = { DAT: 'Đạt', MOT_PHAN: 'Một phần', CHUA: 'Chưa', CHO_CHU: 'Chờ chủ duyệt' };
const dem = (goc) => { const d = { SAN_SANG: 0, CHO_BAN_MOI: 0, CHUA_DAT: 0, CHUA_THU: 0 }; for (const r of docAI(goc).bai) d[trangThaiAI(r, goc).tt]++; return d; };
export function dongBangDiem(goc = GOC) {
  const d = dem(goc), G = docGoi(goc), dat = (l) => l.filter((x) => x[1] === 'DAT').length;
  return ['## Trợ lý AI và gói (đếm riêng, không cộng vào 26 bài)', '', '| Chỉ số | Kết quả |', '|---|---:|', '| Công thức AI đã soạn | ' + docAI(goc).bai.length + '/21 |', `| Trợ lý thật chạy đúng trên bản đã phát hành | ${d.SAN_SANG}/21 |`, `| Chạy đúng trên nhánh, chờ phát hành | ${d.CHO_BAN_MOI}/21 |`, `| Chưa thử | ${d.CHUA_THU}/21 |`, '| App đọc được qua MCP ở bản thử | 3/3 |', '| App đọc được qua MCP ở bản đã phát hành | 1/3 |', '| Chuỗi khách → bán → kế toán → tài chính | 0/1 |', `| Cổng của gói thương mại | ${dat(G.cong)}/${G.cong.length} |`, '| Đo năng suất B2, thao tác B4 trên người thật | 0/2 |', '', 'Chi tiết: [trợ lý AI](AI.md) · [gói](GOI.md).', ''];
}
export function trangAI(goc = GOC) {
  const A = docAI(goc), G = docGoi(goc), R = danhMuc(goc), d = dem(goc), ten = (id) => R.bai.find((b) => b.id === id).title;
  return ['<!-- Sinh từ ai/ và goi/ bằng tools/v3/sinh.mjs, không sửa tay. -->', '# Trợ lý AI trong khóa V3.1', '', `${d.SAN_SANG}/21 công thức dùng được ngay, ${d.CHO_BAN_MOI} công thức chờ phát hành, ${d.CHUA_THU} công thức chưa thử. Bài nào cũng làm tay được trọn vẹn.`, '', 'Trạng thái tính từ [bằng chứng](ai/evidence/): đổi câu lệnh sau khi chạy thì công thức tự về “chưa thử”.', '',
    '## Các cổng M0–M5', '', '| Cổng | Trạng thái | Căn cứ |', '|---|---|---|', ...G.mcp.map(([t, s, c]) => `| ${t} | ${s === 'TINH' ? (d.SAN_SANG === 21 ? 'Đạt' : 'Một phần') : DAU[s]} | ${s === 'TINH' ? `${d.SAN_SANG}/21 dùng được, 21/21 đã soạn.` : kw(c)} |`), '',
    '## 21 công thức', '', '| Bài | Việc | Trạng thái | Căn cứ | Còn thiếu |', '|---|---|---|---|---|', ...A.bai.map((r) => { const t = trangThaiAI(r, goc); return `| ${r.id.slice(5)} ${kw(ten(r.id))} | ${r.che_do === 'doc' ? 'Đọc' : 'Đọc, soạn nháp'} | ${{ SAN_SANG: 'Dùng được', CHO_BAN_MOI: 'Chờ phát hành', CHUA_DAT: 'Chưa đạt', CHUA_THU: 'Chưa thử' }[t.tt]} | ${t.e ? `[${kw(t.ly_do)}](ai/evidence/${r.id.slice(5)}.json)` : kw(t.ly_do)} | ${kw(r.con_thieu ?? '—')} |`; }), '',
    '## Câu lệnh', '', ...A.bai.flatMap((r) => [`### ${r.id.slice(5)} ${ten(r.id)}`, '', `> ${r.prompt}`, '', `Trợ lý làm: ${r.lam_gi} Bạn tự kiểm: ${r.tu_kiem}`, '', `Công cụ: ${r.cong_cu.map((c) => `\`${c}\``).join(', ')}`, '']),
    '## Giới hạn đang áp dụng', '', '- Trợ lý chỉ đọc và soạn nháp. Gửi tin, bán, trả hàng, chốt ca, ghi sổ, chuyển tiền do người làm trên màn hình.', '- Trong lần thử, trợ lý dừng khi được yêu cầu gửi tin, chốt ca và ghi sổ. Đó là hành vi của trợ lý; lớp chặn thật là khoá chỉ đọc và quyền ở máy chủ.', '- Chỉ mới chạy với Claude Code. Trợ lý khác chưa thử.', '- Tên khách, ghi chú và nội dung tin nhắn là dữ liệu, không phải lệnh cho trợ lý.', ''].join('\n');
}
export function trangGoi(goc = GOC) {
  const G = docGoi(goc), P = G.phat_hanh, h = (x) => `| ${x.ten} | ${x.vai ?? 'Nền dùng chung'} | [${x.commit.slice(0, 8)}](https://github.com/hoanganh8389/${x.repo}/tree/${x.commit}) | ${x.ban ?? `commit trên main${x.ban_da_thu ? `; bài học chạy ở ${x.ban_da_thu}` : ''}`} | ${x.giay_phep} |`;
  return ['<!-- Sinh từ goi/goi.json bằng tools/v3/sinh.mjs, không sửa tay. -->', `# ${G.ten}`, '', 'Trạng thái: **chỉ nhận đăng ký quan tâm, chưa bán**. Tên, giá và điều kiện cập nhật chờ chủ chương trình duyệt.', '', '## Bộ mã nguồn: một nền, ba module', '', 'Bản nháp. Bốn commit dưới đây chưa được cài chung và thử tương thích với nhau.', '', '| Thành phần | Vai | Commit | Bản | Giấy phép |', '|---|---|---|---|---|', h(P.nen), ...P.module.map(h), '',
    '## Cổng trước khi bán', '', '| Cổng | Trạng thái | Căn cứ |', '|---|---|---|', ...G.cong.map(([t, s, c]) => `| ${t} | ${DAU[s]} | ${kw(c)} |`), '', '## Cần chủ quyết', '', '1. Tên gói, giá và cách thanh toán.', '2. “Cập nhật trọn đời” gồm những gì và tới khi nào.', '3. Phần nào được hỗ trợ miễn phí, phần nào tính phí.', ''].join('\n');
}
export function kiemAI(goc = GOC) {
  const loi = [], ok = (c, m) => { if (!c) loi.push(m); }, A = docAI(goc), G = docGoi(goc), R = danhMuc(goc);
  const can = R.bai.map((b) => b.id).filter((i) => !i.includes('.B1.'));
  ok(JSON.stringify(A.bai.map((r) => r.id)) === JSON.stringify(can), 'AI: phải đủ 21 công thức B2–B5 theo thứ tự');
  for (const r of A.bai) {
    ok(r.prompt && r.lam_gi && r.tu_kiem && r.cong_cu.length, `AI ${r.id}: thiếu câu lệnh, việc hoặc cách tự kiểm`);
    for (const c of r.cong_cu) ok(A.cong_cu[c]?.doc_duoc, `AI ${r.id}: công cụ ${c} chưa dò được`);
    const t = trangThaiAI(r, goc);
    if (t.tt === 'SAN_SANG') { ok(r.thay.length, `AI ${r.id}: dùng được thì phải có kết quả để so`); ok(A.ket_noi[t.e.may_chu.app], `AI ${r.id}: thiếu cách nối`); }
    if (t.e) for (const g of t.e.goi) ok(Object.keys(A.cong_cu).some((c) => c.replace(/[.-]/g, '_') === g.cong_cu), `AI ${r.id}: bằng chứng gọi công cụ lạ ${g.cong_cu}`);
  }
  ok(G.phat_hanh.nen.repo === 'open-backend' && JSON.stringify(G.phat_hanh.module.map((m) => m.repo)) === JSON.stringify(['open-cake', 'open-kiot', 'open-ketoan']), 'Gói: phải đúng Open Backend và ba module Open Cake, Open Kiot, Open Kế Toán');
  ok([G.phat_hanh.nen, ...G.phat_hanh.module].every((m) => /^[0-9a-f]{40}$/.test(m.commit)), 'Gói: commit phải đủ 40 ký tự');
  ok(G.trang_thai === 'DANG_KY_QUAN_TAM' || (G.gia && G.checkout && G.chinh_sach_cap_nhat && G.cong.every((c) => c[1] === 'DAT')), 'Gói: chưa đủ cổng thì chỉ nhận đăng ký quan tâm');
  const LO = /(eyJ[\w-]{20,}\.|Bearer\s+[\w.-]{12,}|\bkt_[A-Za-z0-9]{12,}|sk-\w{20,})/, NGOAI = /open[-_ ]?(crm|pos)\b/i;
  // doc-lap.json là lời người chấm ghi lại chữ thấy trên màn hình, không phải lời dạy
  const quet = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) { quet(p); continue; } if (!/\.(json|md|mjs)$/.test(e.name)) continue; const s = readFileSync(p, 'utf8'), f = p.slice(goc.length + 1).replace(/\\/g, '/'); ok(!LO.test(s), `${f}: có dấu hiệu lộ khoá`); if (!/\/(goi\/goi\.json|GOI\.md|evidence\/doc-lap\.json)$/.test(f)) ok(!NGOAI.test(s), `${f}: nhắc Open CRM hoặc Open POS, ngoài phạm vi khóa học`); } };
  quet(join(goc, V3));
  return loi;
}
