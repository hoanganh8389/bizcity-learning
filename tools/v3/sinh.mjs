// Sinh trang học, phiếu .xlsx, mục lục và bảng tiến độ từ registry.json + bai.json + evidence. Không sửa tay các tệp sinh ra.
//   node tools/v3/sinh.mjs [--check]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CO_AI, dongBangDiem, trangAI, trangGoi } from './ai.mjs';
import { BAN, GOC, KHOA, MA, V3, bam, danhMuc, docJson, luotChay, thuMuc, tinhPhieu } from './chung.mjs';

const GITHUB = 'https://github.com/hoanganh8389/bizcity-learning/blob/main';
const CHE_DO = { APP_LAB: 'Làm trên phần mềm thử', HYBRID_LAB: 'Phần mềm thử và phiếu mẫu', SIMULATED_WORKSHEET: 'Phiếu mẫu, số liệu giả' };
const TEN_APP = { kiot: 'Open Kiot', cake: 'Open Cake', ketoan: 'Open Kế Toán' }, REPO = { kiot: 'open-kiot', cake: 'open-cake', ketoan: 'open-ketoan' };
const vn = (v, u) => (typeof v === 'number' ? new Intl.NumberFormat('vi-VN').format(v) : v) + (u ? (u === 'đ' ? 'đ' : ` ${u}`) : '');

/** Trạng thái một bài, tính từ bằng chứng chứ không khai tay. */
export function trangThai(b, goc = GOC) {
  const d = thuMuc(b, goc), c = { id: b.id, title: b.title, mode: b.mode, dir: b.dir, learner_status: 'UNKNOWN', production_status: 'UNKNOWN', external_recognition_status: 'UNKNOWN' };
  const P = existsSync(join(goc, V3, 'public.json')) ? docJson(join(goc, V3, 'public.json'))[b.id] : null;
  if (!existsSync(join(d, 'bai.json'))) return { ...c, stage: 'QUEUED', FE: null, VR: [0, 0, 0, 0, 0], gates: {}, next_action: 'Soạn bài và chạy thử' };
  const bai = docJson(join(d, 'bai.json')), luot = luotChay(b, goc), sha = existsSync(join(d, 'kich-ban.mjs')) ? bam(readFileSync(join(d, 'kich-ban.mjs'), 'utf8').replace(/\r/g, '')) : '';
  const cuoi = (k) => luot.filter((r) => r.kind === k).at(-1), moi = (r) => r && r.kich_ban_sha === sha && (!r.phieu_sha || (existsSync(join(d, 'phieu.json')) && r.phieu_sha === bam(readFileSync(join(d, 'phieu.json'), 'utf8').replace(/\r/g, '')))) && JSON.stringify(r.expected) === JSON.stringify(bai.expected);
  const ch = cuoi('chinh'), ll = cuoi('lam-lai'), ok = ch?.result === 'PASS' && moi(ch), lai = ok && ll?.result === 'PASS' && moi(ll) && ll.started_at > ch.started_at;
  const dl = existsSync(join(d, 'evidence/doc-lap.json')) ? docJson(join(d, 'evidence/doc-lap.json')) : null, docLap = dl?.result === 'PASS', rs = bai.ra_soat ?? {};
  const gates = { G01: 'PASS', G02: rs.anh ? 'PASS' : 'PENDING', G03: ok ? 'PASS' : 'PENDING', G04: ok && ch.ca_sai.length ? 'PASS' : 'PENDING', G05: lai && docLap ? 'PASS' : 'PENDING', G06: 'PENDING', G07: rs.loi_hua ? 'PASS' : 'PENDING', G08: 'N/A' };
  const VR = [ok ? 2 : 0, docLap ? 2 : lai ? 1 : 0, ok ? 2 : 0, ok && ch.ca_sai.length ? 2 : 0, docLap && dl.tu_lam ? 2 : lai ? 1 : 0];
  const san = lai && docLap && ['G02', 'G05', 'G07'].every((g) => gates[g] === 'PASS') && VR.reduce((x, y) => x + y) >= 9;
  const stage = bai.hold ? 'HOLD' : !ch ? 'PREFLIGHT' : !moi(ch) ? 'RETEST_PENDING' : ch.result !== 'PASS' ? 'TESTED_FAIL' : !lai ? 'RETEST_PENDING' : !san ? 'EVIDENCE_REVIEW' : P?.ok ? 'PUBLIC_VERIFIED' : 'PAGE_READY';
  return { ...c, stage, FE: bai.FE, VR, gates, run_id: ch?.run_id ?? null, replay_run_id: lai ? ll.run_id : null, doc_lap: dl ? dl.result : null, elapsed_sec: ch?.elapsed_sec ?? null, app: ch?.app ?? null, so_anh: ch?.shots.length ?? 0, public_url: P?.ok ? P.url : null, public_checked_at: P?.ok ? P.checked_at : null, hold_reason: bai.hold ?? null, next_action: bai.hold ? bai.next_action ?? null : { PREFLIGHT: 'Chạy lượt đầu', TESTED_FAIL: 'Sửa rồi chạy lại', RETEST_PENDING: 'Chạy lại từ dữ liệu gốc', EVIDENCE_REVIEW: docLap ? 'Rà ảnh và lời hứa' : 'Phiên độc lập làm theo trang', PAGE_READY: 'Công khai rồi kiểm URL', PUBLIC_VERIFIED: 'Người học thật làm thử' }[stage] };
}

/** Tài liệu dùng chung hai bản khóa nằm ở v3. */
const CHUNG = KHOA === 'v3' ? '' : '../v3/';
function anhXa(R, T) {
  const k = { COPY_ONLY: 'Giữ nguyên thao tác và đáp án', RETEST: 'Sửa từ bài cũ, chạy lại', NEW: 'Bài mới, kiểm từ đầu' };
  return ['<!-- Sinh từ registry.json bằng tools/v3/sinh.mjs, không sửa tay. -->', '# Ánh xạ V3.0 sang V3.1', '', `Bài cũ lấy ở commit [${R.ke_thua.commit.slice(0, 8)}](https://github.com/hoanganh8389/bizcity-learning/tree/${R.ke_thua.commit}/learning-paths/khoa-5-buoi/v3). Bài “sửa” và “mới” không được dùng lượt chạy V3.0 làm bằng chứng đạt.`, '',
    '| Bài V3.1 | Bài V3.0 nguồn | Kiểu đổi | Cách học | Trạng thái | Khoảng trống phần mềm |', '|---|---|---|---|---|---|',
    ...R.bai.map((b) => `| ${b.id.slice(MA.length + 1)} ${b.title} | ${b.old.map((o) => `[${o.id}](../v3/${o.dir}/README.md)`).join(', ') || '—'} | ${k[b.change_type]} | ${CHE_DO[b.mode]} | ${T.find((t) => t.id === b.id).stage} | ${kw(b.feature_gap ?? '—')} |`), '',
    '## Bài V3.0 không chuyển sang', '', 'Giữ trong bản V3.0 cùng toàn bộ bằng chứng.', '', ...R.luu_kho.map((b) => `- ${b.id} [${b.title}](../v3/${b.dir}/README.md)`), ''].join('\n');
}

const kw = (s) => s.replace(/\|/g, '\\|');
function trang(b, i, R) {
  const d = thuMuc(b); if (!existsSync(join(d, 'bai.json'))) return null;
  const x = docJson(join(d, 'bai.json')), m = R.modules.find((k) => b.dir.startsWith(k.dir)), run = luotChay(b).filter((r) => r.kind === 'chinh').at(-1);
  const anh = (k) => { const s = run?.shots.find((y) => y.file.slice(3, -4) === k); return s ? `\n![${s.alt}](${run.dir}/${s.file})\n` : ''; };
  const canh = (j, nhan) => (R.bai[j] && existsSync(join(thuMuc(R.bai[j]), 'bai.json')) ? `[${nhan}: ${R.bai[j].title}](../../${R.bai[j].dir}/README.md)` : '');
  const L = [`<!-- Sinh từ bai.json bằng tools/v3/sinh.mjs, không sửa tay. -->`, `[Khóa học](../../README.md) › ${m.title} › Bài ${Number(b.id.slice(-2))}`, '', `# ${b.title}`, '', x.mo_dau, '', `**15 phút · ${CHE_DO[b.mode === "APP_LAB" && x.phieu ? "HYBRID_LAB" : b.mode]}**`, '',
    '## Sau bài này', '', `**“${x.claim}”**`, '', x.ket_qua, '', '## Chuẩn bị', '', ...x.chuan_bi.map((s) => `- ${s}`), ...(x.app ? [`- Chưa có bản thử? Nhờ người phụ trách máy làm theo [trang dựng bản thử](../../${CHUNG}CHUAN-BI.md).`] : []), ...(x.phieu ? [`- Tải phiếu: [phieu.xlsx](phieu.xlsx). Ô vàng để điền, ô xanh tự tính.`] : []), '',
    '## Làm theo từng bước', ''];
  x.steps.forEach((s, k) => L.push(`### ${k + 1}. ${s.tieu_de}`, '', s.lam, anh(s.anh), `**Bạn sẽ thấy:** ${s.thay}`, ...(s.neu_sai ? ['', `**Nếu chưa đúng:** ${s.neu_sai}`] : []), ''));
  L.push('## Kiểm kết quả', '', '| Kiểm gì | Con số đúng | Lần chạy mẫu |', '|---|---:|---:|', ...x.expected.map((e) => `| ${kw(e.nhan)} | ${vn(e.value, e.unit)} | ${vn(run?.actual.find((y) => y.id === e.id)?.value ?? '', run ? e.unit : '')} |`), '',
    `## Thử làm sai: ${x.ca_sai.tieu_de}`, '', x.ca_sai.lam, anh(x.ca_sai.anh), `**Điều đúng phải xảy ra:** ${x.ca_sai.thay}`, '',
    '## Đến lượt bạn (7 phút)', '', x.tu_lam.de, '', '<details><summary>Xem đáp án sau khi đã tự làm</summary>', '', x.tu_lam.dap_an, '', '</details>', '', '- [ ] Tôi tự làm được', '- [ ] Tôi tự kiểm được', '- [ ] Tôi làm lại được mà không nhìn hướng dẫn', '',
    '## Giữ lại', '', x.giu_lai, '', '## Khi nào được nói “tôi làm được”', '', ...x.dieu_kien_dat.map((s) => `- ${s}`), '', ...(x.luu_y ? ['## Cần nhớ', '', ...x.luu_y.map((s) => `- ${s}`), ''] : []),
    '---', '', [canh(i - 1, '← Bài trước'), '[Mục lục](../../README.md)', canh(i + 1, 'Bài sau →')].filter(Boolean).join(' · '), '', `<sub>${b.id} · ${run?.app ? `chạy trên ${TEN_APP[run.app.ten]} bản [${run.app.commit.slice(0, 8)}](https://github.com/hoanganh8389/${REPO[run.app.ten]}/tree/${run.app.commit})` : 'phiếu mẫu'} · ${run ? `cập nhật ${run.started_at.slice(0, 10)}` : ''} · dữ liệu mẫu, không phải khách thật</sub>`, '');
  return L.join('\n').replace(/\n{3,}/g, '\n\n');
}

function mucLuc(R, T) {
  const L = KHOA === 'v3' ? ['<!-- Sinh bằng tools/v3/sinh.mjs, không sửa tay. -->', '# Khóa 5 buổi: làm chủ phần mềm, khách hàng, doanh số và nguồn vốn', '', 'Dành cho chủ cửa hàng và chủ doanh nghiệp nhỏ. Không cần biết lập trình hay kế toán.', '', '5 buổi, 26 bài, mỗi bài 15 phút và mang về một kết quả tự tay làm được. Cả khóa 390 phút (6 giờ 30 phút).', '', '**Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.**', '', 'Lần đầu học, nhờ người phụ trách máy [dựng bản thử](CHUAN-BI.md), rồi bắt đầu từ bài 1. Muốn bán thử ngay, mở [Bán đơn hàng đầu tiên](B3-ban-hang/C01-ban-don-dau-tien/README.md).', ''] : ['<!-- Sinh bằng tools/v3/sinh.mjs, không sửa tay. -->', `# Khóa 5 buổi ${BAN}: làm chủ công nghệ để bán tốt hơn và giữ được tiền`, '', 'Dành cho chủ cửa hàng và chủ doanh nghiệp nhỏ. Không cần biết lập trình hay kế toán.', '', '5 buổi, 26 bài, mỗi bài 15 phút và mang về một kết quả tự tay làm được. Cả khóa 390 phút (6 giờ 30 phút).', '', 'Bản này đang được soạn. Muốn học đủ 26 bài ngay, mở [khóa V3.0](../v3/README.md).', ''];
  for (const m of R.modules) { L.push(`## Buổi ${m.id[1]}. ${m.title}`, '', `${m.minutes} phút · ${m.app}`, '', ...R.bai.filter((b) => b.dir.startsWith(m.dir)).map((b) => { const t = T.find((x) => x.id === b.id); return `${Number(b.id.slice(-2))}. ${['PAGE_READY', 'PUBLIC_VERIFIED'].includes(t.stage) ? `[${b.title}](${b.dir}/README.md)` : `${b.title} (đang soạn)`}`; }), ''); }
  L.push('---', '', KHOA === 'v3' ? '<sub>Cho người biên soạn: [tiến độ](SCOREBOARD.md) · [điều phối](DIEU-PHOI.md) · [đánh giá khả thi](DANH-GIA-KHA-THI.md) · [khung chương trình V3.0](curriculum.md) · [cách chấm](CACH-CHAM.md) · [sổ lỗi](SO-LOI.md)</sub>' : '<sub>Cho người biên soạn: [tiến độ](SCOREBOARD.md) · [trợ lý AI](AI.md) · [gói](GOI.md) · [ánh xạ từ V3.0](ANH-XA.md) · [khung chương trình V3.1](curriculum.md) · [cách chấm](../v3/CACH-CHAM.md) · [sổ lỗi](SO-LOI.md)</sub>', '');
  return L.join('\n');
}
function bangDiem(R, T, F) {
  const dem = (f) => T.filter(f).length, pub = dem((t) => t.stage === 'PUBLIC_VERIFIED'), on = (s) => ['PAGE_READY', 'PUBLIC_VERIFIED'].includes(s.stage), dx = (v) => (v ? '✅' : '—');
  return ['<!-- Sinh bằng tools/v3/sinh.mjs, không sửa tay. -->', `# Bảng tiến độ khóa ${BAN}`, '', `## Đích Giai đoạn 1: ${pub}/26 trang công khai đã kiểm`, '', 'Chỉ đếm bài có URL mở được không cần đăng nhập, đủ ảnh, đã chạy, đã chạy lại và đã có một phiên độc lập làm theo trang. Trạng thái tính từ bằng chứng, không khai tay.', '',
    '| Chỉ số | Kết quả |', '|---|---:|', `| Chạy đúng và chạy lại đúng từ dữ liệu gốc | ${dem((t) => t.replay_run_id)}/26 |`, `| Phiên AI độc lập làm theo trang và đạt | ${dem((t) => t.doc_lap === 'PASS')}/26 |`, `| Trang đủ điều kiện công khai | ${dem(on)}/26 |`, `| **Trang công khai đã kiểm URL** | **${pub}/26** |`, `| Lỗi đã đóng / đã ghi | ${F.filter((f) => f.trang_thai === 'DONG').length}/${F.length} |`, '| Video (Giai đoạn 2) | 0/26 |', '| Người học thật đã làm đạt (G06) | 0/26 |', '',
    '## Theo buổi', '', '| Buổi | Trang công khai | Đủ điều kiện | Tổng |', '|---|---:|---:|---:|', ...R.modules.map((m) => { const k = T.filter((t) => t.dir.startsWith(m.dir)); return `| ${m.id} ${m.title} | ${k.filter((t) => t.stage === 'PUBLIC_VERIFIED').length} | ${k.filter(on).length} | ${k.length} |`; }), '',
    ...(CO_AI ? dongBangDiem() : []), '## 26 bài', '', '| Bài | Kiểu | FE | VR /10 | Chạy | Chạy lại | Làm độc lập | G01–05, G07 | Trạng thái | URL | Việc tiếp |', '|---|---|---:|---:|---|---|---|---|---|---|---|',
    ...T.map((t) => `| ${t.id.slice(MA.length + 1)} ${t.stage === 'QUEUED' ? t.title : `[${t.title}](${t.dir}/)`} | ${{ APP_LAB: 'A', HYBRID_LAB: 'B', SIMULATED_WORKSHEET: 'C' }[t.mode]} | ${t.FE ?? '—'} | ${t.VR.reduce((a, b) => a + b)} | ${dx(t.run_id && t.gates.G03 === 'PASS')} | ${dx(t.replay_run_id)} | ${dx(t.doc_lap === 'PASS')} | ${['G01', 'G02', 'G03', 'G04', 'G05', 'G07'].filter((g) => t.gates[g] === 'PASS').length}/6 | ${t.stage} | ${t.public_url ? `[mở](${t.public_url})` : '—'} | ${kw(t.hold_reason ?? t.next_action ?? '')} |`), '',
    `Kiểu A: làm trên phần mềm thử. B: phần mềm thử kèm phiếu mẫu. C: phiếu mẫu. Ý nghĩa FE, VR và G01–08 ở [Cách chấm](${CHUNG}CACH-CHAM.md).`, '', 'Bài có ô “Làm độc lập” ✅ nghĩa là một phiên AI mới, chỉ được xem trang học, đã làm ra đúng kết quả. Đó không phải người học thật: trạng thái người học, vận hành thật và công nhận bên ngoài của cả 26 bài vẫn là chưa biết.', ''].join('\n');
}
function soLoi(F) {
  return ['<!-- Sinh từ failures.jsonl bằng tools/v3/sinh.mjs, không sửa tay. -->', `# Sổ lỗi khóa ${BAN}`, '', 'Mỗi lỗi gặp khi tự chạy bài một dòng, kể cả lỗi đã sửa. Lỗi của phần mềm sửa ở repo phần mềm đó; ở đây chỉ ghi cách bài học xử lý.', '', '| Mã | Bài | Loại | Mức | Gặp gì | Đúng ra | Xử lý | Trạng thái |', '|---|---|---|---|---|---|---|---|', ...F.map((f) => `| ${[f.id, f.bai.join(', '), f.loai, f.muc, f.thuc_te, f.dung_ra, f.xu_ly, { DONG: 'Đã đóng', MO: 'Còn mở' }[f.trang_thai]].map(kw).join(' | ')} |`), ''].join('\n');
}

async function phieuXlsx(check, loi) {
  const X = (await import('exceljs')).default;
  for (const b of danhMuc().bai) {
    const p = join(thuMuc(b), 'phieu.json'), f = join(thuMuc(b), 'phieu.xlsx'); if (!existsSync(p)) continue;
    const j = docJson(p), kq = tinhPhieu(j.rows), cu = new X.Workbook();
    const o = (v) => (v && typeof v === 'object' ? (v.formula ? `=${v.formula}` : '') : v ?? '');
    if (existsSync(f) && !process.argv.includes('--phieu')) { await cu.xlsx.readFile(f); const s = cu.worksheets[0]; if (j.rows.every((h, r) => h.every((v, c) => ((k) => (k.isMerged && k.master !== k ? '' : o(k.value)))(s.getCell(r + 1, c + 1)) === v))) continue; }
    if (check) { loi.push(`${b.dir}/phieu.xlsx lệch phieu.json`); continue; }
    const w = new X.Workbook(), s = w.addWorksheet('Phiếu', { pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 } }); w.created = w.modified = new Date('2027-01-02T00:00:00Z');
    j.rows.forEach((h, r) => h.forEach((v, c) => { const e = s.getCell(r + 1, c + 1), ct = typeof v === 'string' && v[0] === '='; e.value = ct ? { formula: v.slice(1), result: kq[r][c] } : v === '' ? null : v; const so = ct ? kq[r][c] : v; const O = String.fromCharCode(65 + c) + (r + 1); if (j.nhap.includes(O) && (j.tien?.includes(O) || [h[0], j.rows[Math.max(...(j.dau ?? [1]).filter((x) => x <= r + 1)) - 1]?.[c]].some((x) => String(x).includes('(đ)')))) e.numFmt = '#,##0'; else if (j.chu?.includes(O)) e.numFmt = '@'; else if (ct && /ROUND\(.*,\s*[1-9]\d?\)/.test(v)) e.numFmt = 'General'; else if (typeof so === 'number') e.numFmt = Number.isInteger(so) ? '#,##0' : '#,##0.0#'; e.alignment = { wrapText: true, vertical: 'top' }; e.border = Object.fromEntries(['top', 'left', 'bottom', 'right'].map((k) => [k, { style: 'thin', color: { argb: 'FFD0D7DE' } }])); const nen = j.nhap.includes(String.fromCharCode(65 + c) + (r + 1)) ? 'FFFFF8C5' : ct ? 'FFEEF6FF' : (j.dau ?? [1]).includes(r + 1) ? 'FFF6F8FA' : null; if (nen) e.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: nen } }; if ((j.dau ?? [1]).includes(r + 1)) e.font = { bold: true }; }));
    j.rows[0].forEach((_, c) => { s.getColumn(c + 1).width = Math.min(46, Math.max(14, ...j.rows.map((h) => String(h[c] ?? '').length * 0.9))); });
    // gop: { "A16:I16": 45 } gộp ô cho câu dài, kèm chiều cao hàng; chu: ô ngày gõ tay giữ nguyên chữ đã gõ ở mọi vùng
    for (const [vung, cao] of Object.entries(j.gop ?? {})) { s.mergeCells(vung); s.getRow(Number(vung.match(/\d+/)[0])).height = cao; }
    await w.xlsx.writeFile(f); console.log('ghi', b.dir, 'phieu.xlsx');
  }
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/v3/sinh.mjs')) {
  const check = process.argv.includes('--check'), loi = [], R = danhMuc(), T = R.bai.map((b) => trangThai(b)), F = existsSync(join(GOC, V3, 'failures.jsonl')) ? readFileSync(join(GOC, V3, 'failures.jsonl'), 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)) : [];
  const ghi = (f, s) => { const p = join(GOC, V3, f), cu = existsSync(p) ? readFileSync(p, 'utf8').replace(/\r/g, '') : null; if (cu === s) return; if (check) loi.push(`${f} cũ: chạy npm run v3`); else { writeFileSync(p, s); console.log('ghi', f); } };
  R.bai.forEach((b, i) => { const s = trang(b, i, R); if (s) ghi(`${b.dir}/README.md`, s); });
  ghi('README.md', mucLuc(R, T)); ghi('SCOREBOARD.md', bangDiem(R, T, F)); ghi('SO-LOI.md', soLoi(F)); if (CO_AI) { ghi('AI.md', trangAI()); ghi('GOI.md', trangGoi()); } if (R.luu_kho) ghi('ANH-XA.md', anhXa(R, T)); ghi('scoreboard.json', JSON.stringify({ curriculum_version: BAN, muc_tieu: 'PUBLIC_VERIFIED/26', dat: T.filter((t) => t.stage === 'PUBLIC_VERIFIED').length, bai: T.map((t) => ({ ...t, url_du_kien: `${GITHUB}/${V3}/${t.dir}/README.md` })) }, null, 1) + '\n');
  await phieuXlsx(check, loi);
  if (loi.length) { console.error(loi.join('\n')); process.exit(1); }
  console.log(`${BAN}: ${T.filter((t) => t.stage === 'PUBLIC_VERIFIED').length}/26 công khai · ${T.filter((t) => t.stage === 'PAGE_READY').length} đủ điều kiện · ${T.filter((t) => t.stage === 'HOLD').length} giữ lại`);
}
