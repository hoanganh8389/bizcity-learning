import { randomUUID } from 'node:crypto';
// Chạy các ca biến thể An Việt trên bản thử Open Kế Toán v0.6.1 và so với đáp án.
//   1. KT_PASSWORD=... node tools/an-viet-f001.mjs  nap http://127.0.0.1:18088
//   2. KT_PASSWORD=... node tools/an-viet-thu-bai.mjs http://127.0.0.1:18088
// Chạy một lần trên một bản thử vừa nạp F-001. Chỉ nhận địa chỉ trên chính máy này; không in khóa hay mật khẩu.
const goc = process.argv[2] ?? 'http://127.0.0.1:18088';
if (!['127.0.0.1', 'localhost'].includes(new URL(goc).hostname) || !process.env.KT_PASSWORD) {
  console.error('Dùng: KT_PASSWORD=... node tools/an-viet-thu-bai.mjs http://127.0.0.1:<cổng>'); process.exit(2);
}
const NGAY = process.env.KT_NGAY ?? '2027-01-01', TRUOC = '2026-12-31', CN = 'AV01', KHO = 'AV01-KHH';
let ve, hong = 0;
async function goi(method, path, body, khoa) {
  const r = await fetch(goc + (path.startsWith('/mcp') ? path : `/api/v1${path}`), {
    method, signal: AbortSignal.timeout(30000), body: body && JSON.stringify(body),
    headers: { ...(body && { 'content-type': 'application/json' }), accept: 'application/json', ...(method !== 'GET' && { 'idempotency-key': randomUUID() }), ...(khoa ? { 'x-api-key': khoa } : { authorization: `Bearer ${ve}` }) } });
  const j = await r.json().catch(() => null);
  return { ma: r.status, data: j?.data, loi: j?.error?.message ?? '', j };
}
async function can(...a) { const r = await goi(...a); if (r.ma >= 400) throw new Error(`${a[0]} ${a[1].split('?')[0]}: ${r.ma} ${r.loi} ${JSON.stringify(r.j?.error?.details ?? '').slice(0, 300)}`); return r.data; }
function so(bai, viec, thay, dung) {
  const ok = JSON.stringify(thay) === JSON.stringify(dung); if (!ok) hong++;
  console.log(`${ok ? 'khớp' : 'LỆCH'}  ${bai}  ${viec}: ${JSON.stringify(thay)}${ok ? '' : ` (đáp án ${JSON.stringify(dung)})`}`);
}
const ghi = (bai, viec, x) => console.log(`xem   ${bai}  ${viec}: ${typeof x === 'string' ? x : JSON.stringify(x)}`);
const q = (d = NGAY, cn = CN) => `from=${d}&to=${d}&branchCodes=${cn}`;
const ton = async (sku, cn = CN) => (await can('GET', `/inventory/stock-movement?${q(NGAY, cn)}`)).rows.find((r) => r.sku === sku)?.closingQty ?? 0;
const lai = async (d = NGAY) => { const r = await can('GET', `/reports/gross-profit?${q(d)}`); return { doanh_thu: r.totals?.revenue ?? r.totals?.netRevenue ?? 0, gia_von: r.totals?.cogs ?? r.totals?.cost ?? 0, tho: r.totals }; };
const no = async () => (await can('GET', `/partners/KH-BINH/balances?asOf=${NGAY}`)).accounts[0]?.balance ?? 0;
const tien = async () => (await can('GET', `/reports/cash-balances?${q()}`)).totals.closing;
const dong = (sku, qty, unitPrice, taxCode, them = {}) => [{ lineKey: '1', sku, name: sku === 'SP-A' ? 'Sản phẩm A' : 'Sản phẩm có hạn', unit: 'Cái', qty, unitPrice, amountBeforeTax: qty * unitPrice, taxCode, taxAmount: 0, warehouseCode: KHO, ...them }];
const tong = (n) => ({ beforeTax: n, tax: 0, total: n });
const ban = { version: 1, branchCode: CN, docDate: NGAY, docType: 'sale', docKey: `hoc:${CN}:sale:1`, docNo: 'BH0001', partner: { code: 'KH-BINH', name: 'Khách mẫu Bình' }, lines: dong('SP-A', 60, 1.5e5, 'KCT'), payments: [{ methodCode: 'TM', amount: 3e6 }], totals: tong(9e6) };
async function vaoSo(docNo) {
  const d = (await can('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=100`)).find((x) => x.docNo === docNo);
  const k = await can('POST', '/documents/post', { ids: [d.id] }); if (k.posted !== 1) throw new Error(`${docNo} chưa vào sổ: ${JSON.stringify(k.errors)}`);
}
const soPhieu = async (docKey) => (await can('GET', `/documents?search=${encodeURIComponent(docKey)}&pageSize=50`)).filter((d) => d.docKey === docKey).length;

const bai = {
  async 'SW-014'() {
    const { docDate, ...thieu } = { ...ban, docKey: 'hoc:thieu:1', docNo: 'THIEU1' };
    const r = await goi('POST', '/documents', thieu);
    so('SW-014', 'thiếu ngày chứng từ thì bị từ chối', r.ma, 400); ghi('SW-014', 'lý do đọc được', `${r.loi} ${JSON.stringify(r.j?.error?.details ?? '').slice(0, 200)}`);
  },
  async 'SW-015 và SW-018'() {
    const k = await can('POST', '/api-keys', { name: 'Bài học chỉ đọc', scopes: ['reports:read'] });
    const khoa = k.key ?? k.token ?? k.apiKey ?? k.secret; if (!khoa) throw new Error('không thấy khóa trong các trường: ' + Object.keys(k));
    const d = await goi('GET', `/reports/gross-profit?${q()}`, null, khoa);
    so('SW-018', 'khóa chỉ đọc xem báo cáo', d.ma, 200);
    const g = await goi('POST', '/documents/cancel', { docKey: ban.docKey, reason: 'thử vượt quyền' }, khoa);
    so('SW-018', 'khóa chỉ đọc hủy chứng từ bị từ chối', g.ma, 403); ghi('SW-018', 'lý do', g.loi);
    so('SW-018', 'chứng từ còn nguyên, khách vẫn nợ', await no(), 6e6);
    const mcp = (method, params) => goi('POST', '/mcp', { jsonrpc: '2.0', id: 1, method, params }, khoa);
    const l = await mcp('tools/list', {}); const ds = l.j?.result?.tools ?? [];
    ghi('SW-015', `MCP tools/list mã ${l.ma}, số công cụ ${ds.length}`, ds.map((t) => t.name).join(', ') || JSON.stringify(l.j).slice(0, 300));
    const so4 = (rows) => ['1111', '1311', '1561', '632'].map((m) => { const x = rows.find((r) => r.code === m); return m === '632' ? (x?.debit ?? 0) : (x?.closingDebit ?? 0) - (x?.closingCredit ?? 0); });
    const cuoi = new Date(Date.UTC(+NGAY.slice(0, 4), +NGAY.slice(5, 7), 0)).toISOString().slice(0, 10);
    for (const [den, dung] of [[cuoi, [13e6, 6e6, 4e6, 6e6]], [NGAY, [13e6, 6e6, 1e7, 0]]]) {
      const r = await mcp('tools/call', { name: 'accounting.report.trial_balance', arguments: { from: NGAY, to: den } });
      const ai = so4(r.j.result.structuredContent.data.rows), man = so4((await can('GET', `/reports/trial-balance?from=${NGAY}&to=${den}`)).rows);
      so('SW-015', `AI đọc sổ đến ${den}: tiền, khách nợ, hàng, giá vốn`, ai, dung); so('SW-015', 'khớp báo cáo cùng kỳ', ai, man);
    }
    const w = await mcp('tools/call', { name: 'accounting.entry.reverse', arguments: { docKey: ban.docKey, reason: 'thử vượt quyền' } });
    so('SW-015', 'khóa chỉ đọc nhờ AI hủy chứng từ: bị từ chối', [Boolean(w.j?.error || w.j?.result?.isError), await no()], [true, 6e6]); ghi('SW-015', 'trả lời', JSON.stringify(w.j?.error ?? w.j?.result?.content ?? w.j).slice(0, 300));
    await can('DELETE', `/api-keys/${k.id}`);
    so('SW-018', 'thu hồi rồi thì khóa không dùng được', (await goi('GET', `/reports/gross-profit?${q()}`, null, khoa)).ma, 401);
  },
  async 'SW-023'() {
    const a = await lai(); ghi('SW-023', 'báo cáo lãi gộp', a.tho);
    so('SW-023', 'lãi gộp', a.doanh_thu - a.gia_von, 3e6);
    const b = await lai(TRUOC); so('SW-023', 'ngày trước khi bán: lãi gộp', b.doanh_thu - b.gia_von, 0);
    so('SW-023', 'tồn, phải thu cùng ngày', [await ton('SP-A'), await no()], [40, 6e6]);
    ghi('SW-023', 'chứng từ gốc', (await can('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=50&branchCode=${CN}`)).map((d) => `${d.docNo} (${d.docType})`).join(', '));
  },
  async 'SW-016'() {
    const r = await goi('POST', '/documents', ban);
    so('SW-016', 'gửi lại y nguyên', r.data?.status, 'unchanged');
    so('SW-016', 'số phiếu cùng mã', await soPhieu(ban.docKey), 1);
    const x = await goi('POST', '/documents', { ...ban, lines: dong('SP-A', 60, 1.6e5, 'KCT'), totals: tong(9.6e6) });
    ghi('SW-016', 'cùng mã, cùng phiên bản, khác tiền', `mã ${x.ma}, trạng thái ${x.data?.status ?? ''}, ${x.loi}`);
    const a = await lai(); so('SW-016', 'doanh thu và giá vốn không đổi', [a.doanh_thu, a.gia_von], [9e6, 6e6]);
  },
  async 'SW-010 và SW-013'() {
    for (const c of ['C001', 'C002']) await can('POST', '/partners', { code: c, name: 'Nguyễn Thị Mẫu', kind: 'customer' });
    const t = await can('GET', `/partners?search=${encodeURIComponent('Nguyễn Thị Mẫu')}`);
    so('SW-013', 'hai khách trùng tên vẫn là hai hồ sơ', (t.rows ?? t).map((p) => p.code).filter((c) => /^C00[12]$/.test(c)).sort(), ['C001', 'C002']);
  },
  async 'SW-020'() {
    await can('PUT', '/catalog/products/SP-LO?new=1', { name: 'Sản phẩm có hạn', unit: 'Cái', postingGroupCode: 'HH-BANLE', units: [{ unit: 'Cái', ratio: 1, isDefault: true }] });
    for (const [n, lo, han] of [[1, 'LO-XA', '2027-06-30'], [2, 'LO-GAN', '2027-02-28']]) {
      const qty = n === 1 ? 50 : 20;
      await can('POST', '/documents', { version: 1, branchCode: CN, docDate: NGAY, docType: 'purchase', docKey: `hoc:${CN}:lo:${n}`, docNo: `NL000${n}`, partner: { code: 'NCC-MAU', name: 'Nhà cung cấp mẫu' }, lines: dong('SP-LO', qty, 1e5, 'KKKN', { lotNo: lo, expDate: han }), payments: [], totals: tong(qty * 1e5) });
      await vaoSo(`NL000${n}`);
    }
    await can('POST', '/documents', { ...ban, docKey: `hoc:${CN}:lo:ban`, docNo: 'BL0001', lines: dong('SP-LO', 30, 1.5e5, 'KCT'), payments: [{ methodCode: 'TM', amount: 4.5e6 }], totals: tong(4.5e6) });
    await vaoSo('BL0001');
    const l = await can('GET', '/lots?search=SP-LO&split=1'), ds = l.rows ?? l;
    const con = Object.fromEntries(ds.map((x) => [x.lotNo ?? x.lot_no, Number(x.qty ?? x.onHand ?? x.closingQty ?? x.stock)]));
    so('SW-020', 'xuất 30: lô gần hạn 20 hết trước, 10 lấy lô sau', [con['LO-GAN'] ?? 0, con['LO-XA']], [0, 40]); if (!('LO-XA' in con)) ghi('SW-020', 'dòng lô', ds[0]);
    const tk = await can('GET', `/kho/kiem-ke/so-ton?branchCode=${CN}&warehouse=${KHO}&date=${NGAY}`), d = tk.lines.find((x) => x.sku === 'SP-A');
    const bb = await goi('POST', '/kho/kiem-ke', { countDate: NGAY, branchCode: CN, warehouseCode: KHO, purpose: 'Bài học F-003', lines: [{ ...d, countedQty: 38 }] });
    if (bb.ma >= 400) throw new Error(`biên bản: ${bb.ma} ${bb.loi}`);
    so('SW-020', 'biên bản kiểm kê: sổ, đếm', [d.bookQty, bb.data.lines?.[0]?.countedQty], [40, 38]);
    so('SW-020', 'biên bản nháp không tự sửa tồn', await ton('SP-A'), 40);
  },
  async 'SW-027'() {
    await can('POST', '/branches', { code: 'AV02', name: 'An Việt - Cửa hàng 2' });
    await can('POST', '/warehouses', { code: 'AV02-KHH', name: 'Kho An Việt 2', branchCode: 'AV02', typeCode: 'KHH' });
    const truoc = await ton('SP-LO');
    const p = await can('POST', '/kho/transfers', { docDate: NGAY, fromBranchCode: CN, fromWarehouse: KHO, toBranchCode: 'AV02', toWarehouse: 'AV02-KHH', note: 'Bài học F-010', mode: 'ship', lines: [{ lineKey: '1', sku: 'SP-LO', name: 'Sản phẩm có hạn', unit: 'Cái', qty: 10 }] });
    const id = p.id ?? p.transfer?.id;
    const q11 = await goi('POST', `/kho/transfers/${id}/receive`, { receivedDate: NGAY, lines: [{ lineKey: '1', receivedQty: 11 }], note: 'thử nhận 11' });
    so('SW-027', 'nhận 11 khi chỉ chuyển 10 bị chặn', q11.ma, 400); ghi('SW-027', 'lý do', q11.loi);
    await can('POST', `/kho/transfers/${id}/receive`, { receivedDate: NGAY, lines: [{ lineKey: '1', receivedQty: 9 }], note: 'Thiếu 1, chờ xác minh' });
    // Nhận thiếu: phần mềm ghi nhận đủ 10 rồi tự lập phiếu trả NHÁP cho món thiếu. Duyệt xuất phiếu trả thì B mới còn 9.
    so('SW-027', 'vừa nhận thiếu: B tạm ghi', await ton('SP-LO', 'AV02'), 10);
    const nhap = (await can('GET', `/kho/transfers?from=${NGAY}&to=${NGAY}&status=draft`)).find((x) => JSON.stringify(x.lines).includes('SP-LO'));
    so('SW-027', 'phiếu trả nháp tự lập, số lượng', nhap?.lines.reduce((t, l) => t + l.qty, 0), 1);
    await can('POST', `/kho/transfers/${nhap.id}/ship`, {});
    const a = (await ton('SP-LO')) - truoc, b = await ton('SP-LO', 'AV02');
    so('SW-027', 'duyệt phiếu trả: A, B, còn đang xác minh', [a, b, -a - b], [-10, 9, 1]);
  },
  async 'F-008'() {
    // Giới hạn theo chi nhánh là công tắc của đơn vị, mặc định tắt: thử cả hai trạng thái. Kế toán viên có quyền hủy nên ca hủy mới thử đúng chi nhánh.
    const cn2 = (await can('GET', '/branches')).find((b) => b.code === 'AV02'), chu = ve;
    const congTac = (value) => can('PUT', '/settings/values/bizcity.authz.branch_scope', { value, reason: 'Bài học F-008' });
    const nguoi = async (role) => {
      const mk = `Hoc-${randomUUID()}`, email = `nguoi-b-${role}@hoc.local`;
      const u = await can('POST', '/users', { email, fullName: 'Người phụ trách B (mẫu)', role, password: mk });
      await can('POST', `/users/${u.id ?? u.user?.id}/roles`, { role, scopeType: 'branch', scopeId: String(cn2.id), reason: 'Bài học F-008' });
      return (await can('POST', '/auth/login', { tenantCode: process.env.KT_DON_VI ?? 'demo', email, password: mk })).token;
    };
    const xem = async (cn) => (await goi('GET', `/inventory/stock-movement?${q(NGAY, cn)}`)).ma;
    const B = await nguoi('accountant');
    try {
      ve = B; ghi('F-008', 'công tắc TẮT (mặc định): người của B xem kho A', await xem(CN));
      ve = chu; await congTac('on'); ve = B;
      so('F-008', 'công tắc BẬT: người của B xem kho B', await xem('AV02'), 200);
      so('F-008', 'công tắc BẬT: người của B xem kho A bị từ chối', await xem(CN), 403);
      const h = await goi('POST', '/documents/cancel', { docKey: ban.docKey, reason: 'thử vượt quyền' });
      so('F-008', 'công tắc BẬT: người của B hủy đơn của A bị từ chối', h.ma, 403); ghi('F-008', 'lý do', h.loi);
    } finally { ve = chu; await congTac('off'); }
    so('F-008', 'đơn của A còn nguyên', await no(), 6e6);
  },
  async 'SW-025 và SW-026'() {
    const t = await can('GET', `/reports/aging?asOf=${NGAY}&branchCodes=${CN}`); ghi('SW-026', 'tuổi nợ', JSON.stringify(t.totals ?? t).slice(0, 400));
    so('SW-026', 'khách chưa trả: phải thu và tiền giữ nguyên', await no(), 6e6);
  },
  async 'SW-021'() {
    const t0 = await tien(), tra = (so, qty) => ({ version: 1, branchCode: CN, docDate: NGAY, docType: 'sale_return', docKey: `hoc:${CN}:tra:${so}`, docNo: `TL000${so}`, originalDocKey: ban.docKey, partner: ban.partner, lines: dong('SP-A', qty, 1.5e5, 'KCT'), payments: [], totals: tong(qty * 1.5e5) });
    await can('POST', '/documents', tra(1, 2)); await vaoSo('TL0001'); await can('POST', '/inventory/costing', { period: NGAY.slice(0, 7) });
    const r = (await can('GET', `/inventory/stock-movement?${q()}`)).rows.find((x) => x.sku === 'SP-A');
    so('SW-021', 'sau trả 2: phải thu, giá trị tồn, tiền thay đổi', [await no(), r.closingValue, (await tien()) - t0], [5.7e6, 4.2e6, 0]);
    const n = await goi('POST', '/documents', tra(2, 100));
    let kq = `mã ${n.ma}, trạng thái ${n.data?.status ?? ''} ${n.data?.error?.message ?? n.loi}`;
    if (n.ma < 400) { const d = (await can('GET', `/documents?from=${NGAY}&to=${NGAY}&pageSize=100`)).find((x) => x.docNo === 'TL0002'); const k = await goi('POST', '/documents/post', { ids: [d.id] }); kq += `; vào sổ: ${JSON.stringify(k.data ?? k.loi).slice(0, 300)}; khách nợ sau đó ${await no()}`; }
    ghi('SW-021', 'trả 100 khi chỉ bán 60', kq);
  },
};
ve = (await can('POST', '/auth/login', { tenantCode: process.env.KT_DON_VI ?? 'demo', email: process.env.KT_EMAIL ?? 'admin@ketoan.local', password: process.env.KT_PASSWORD }).catch((e) => { console.error('LỖI ' + e.message); process.exit(1); })).token;
// Tập dượt SW-030: sao lưu -> "don-sau" (một đơn phát sinh sau sao lưu) -> khôi phục -> "nhap-bu" (nhập lại danh sách đối chiếu hai đơn).
const sau = { ...ban, docKey: `hoc:${CN}:sale:2`, docNo: 'BH0002', lines: dong('SP-A', 1, 1.5e5, 'KCT'), payments: [{ methodCode: 'TM', amount: 1.5e5 }], totals: tong(1.5e5) };
const tapDuot = {
  async 'don-sau'() { await can('POST', '/documents', sau); await vaoSo('BH0002'); so('SW-030', 'trước sự cố: có đơn 1, đơn 2', [await soPhieu(ban.docKey), await soPhieu(sau.docKey)], [1, 1]); },
  async 'nhap-bu'() {
    so('SW-030', 'sau khôi phục: còn đơn 1, mất đơn 2', [await soPhieu(ban.docKey), await soPhieu(sau.docKey)], [1, 0]);
    so('SW-030', 'nhập bù đơn 1 đã có: nhận ra là trùng', (await can('POST', '/documents', ban)).status, 'unchanged');
    await can('POST', '/documents', sau); await vaoSo('BH0002');
    so('SW-030', 'sau nhập bù: mỗi đơn đúng một lần', [await soPhieu(ban.docKey), await soPhieu(sau.docKey)], [1, 1]); so('SW-030', 'tồn', await ton('SP-A'), 39);
  },
};
const viec = process.argv[3];
if (viec && !tapDuot[viec]) { console.error('Việc thứ hai chỉ nhận: don-sau, nhap-bu'); process.exit(2); }
for (const [ten, chay] of Object.entries(viec ? { [viec]: tapDuot[viec] } : bai)) { try { await chay(); } catch (e) { hong++; console.log(`LỖI   ${ten}  ${e.message}`); } }
console.log(hong ? `${hong} chỗ lệch hoặc lỗi` : 'Mọi ca có đáp án đều khớp');
process.exitCode = hong ? 1 : 0;
