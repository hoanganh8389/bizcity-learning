// Chạy một bài bằng trình duyệt thật, chụp từng bước, đối chiếu đáp án cố định trong bai.json, ghi evidence/<mã lượt>/run.json.
//   LAB_ROOT=… node tools/v3/chay.mjs V3.B3.C01 [--ban 1] [--lam-lai] [--nhap]
// --lam-lai: lượt chạy lại sau khi trả dữ liệu về gốc. --nhap: thử kịch bản, chỉ ghi vào LAB_ROOT/nhap, không vào repo.
// Kịch bản: kich-ban.mjs của bài, export default async (t) => { … } và (tuỳ chọn) export const caSai = async (t) => { … } (chạy trên dữ liệu gốc mới).
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { BAN, GOC, V3, bam, danhMuc, docJson, thuMuc, tinhPhieu } from './chung.mjs';
import { ROOT, commit, diaChi, env, reset } from './lab.mjs';

const a = process.argv.slice(2), ma = a.find((x) => x.startsWith('V3.')), co = (k) => a.includes(k), ban = Number(a[a.indexOf('--ban') + 1]) || 1;
const b = danhMuc().bai.find((x) => x.id === ma);
if (!b || !ROOT) { console.error('Dùng: LAB_ROOT=… node tools/v3/chay.mjs V3.Bx.Cxx [--ban n] [--lam-lai] [--nhap]'); process.exit(2); }
const d = thuMuc(b), bai = docJson(join(d, 'bai.json')), kb = await import(pathToFileURL(join(d, 'kich-ban.mjs')).href);
const bd = new Date(), lamLai = co('--lam-lai'), run_id = `${bd.toISOString().replace(/[-:]|\.\d+/g, '')}-${lamLai ? 'lam-lai' : 'chinh'}`;
const ra = co('--nhap') ? join(ROOT, 'nhap', ma) : join(d, 'evidence', run_id), tho = join(ROOT, 'tho', ma, run_id);
if (co('--nhap')) rmSync(ra, { recursive: true, force: true });
for (const x of [ra, tho]) mkdirSync(x, { recursive: true });

const br = await chromium.launch({ args: ['--lang=vi'], channel: existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined });
const run = { run_id, chapter_id: ma, kind: lamLai ? 'lam-lai' : 'chinh', curriculum_version: BAN, mode: b.mode, app: bai.app ? { ten: bai.app, commit: commit(bai.app), ban_goc: 'an-viet' } : null, fixture: bai.fixture, phieu_sha: existsSync(join(d, 'phieu.json')) ? bam(readFileSync(join(d, 'phieu.json'), 'utf8').replace(/\r/g, '')) : undefined, kich_ban_sha: bam(readFileSync(join(d, 'kich-ban.mjs'), 'utf8').replace(/\r/g, '')), started_at: bd.toISOString(), timezone: 'Asia/Ho_Chi_Minh', viewport: '1440x900', expected: bai.expected, actual: [], shots: [], ca_sai: [], vai: { bai: kb.vai ?? null, ca_sai: kb.vaiCaSai ?? null }, ghi_chu: [], result: 'FAIL' };
const LO = /(eyJ[\w-]{20,}|Bearer\s+\S{12,}|postgres:\/\/|password\s*[:=]\s*\S+|[\w.]+@gmail\.com)/i;
let stt = 0;

/** Vùng cần khoanh: gộp nhiều phần tử, bám theo chữ thay vì cả khối, không tràn khỏi bảng đang cuộn. o = true khi là ô bảng (viền nằm trong ô). */
async function vung(ds) {
  const r = [];
  for (const l of ds) r.push(await l.first().evaluate((e) => {
    let b = e.getBoundingClientRect(); const o = e.tagName === 'TD' || e.tagName === 'TR';
    if (!o && !e.children.length && e.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(e); b = g.getBoundingClientRect(); }
    let [x, y, x2, y2] = [Math.max(b.left, 8), Math.max(b.top, 8), Math.min(b.right, innerWidth - 16), Math.min(b.bottom, innerHeight - 5)];
    for (let p = e.parentElement; p && getComputedStyle(p).position !== 'fixed'; p = p.parentElement) if (/(auto|scroll|hidden)/.test(getComputedStyle(p).overflowX)) { const k = p.getBoundingClientRect(); x = Math.max(x, k.left); x2 = Math.min(x2, k.right); }
    return { x, y, x2, y2, o };
  }));
  const x = Math.min(...r.map((k) => k.x)), y = Math.min(...r.map((k) => k.y));
  return { x, y, width: Math.max(...r.map((k) => k.x2)) - x, height: Math.max(...r.map((k) => k.y2)) - y, o: r.every((k) => k.o) };
}
async function phien(ten, viec, vai) {
  const ten0 = ten;
  if (bai.app) await reset(bai.app, ban, vai);
  const ctx = await br.newContext({ viewport: { width: 1440, height: 900 }, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', acceptDownloads: true });
  const page = await ctx.newPage(); page.setDefaultTimeout(10000);
  const t = {
    page, goc: bai.app ? diaChi(bai.app, ban) : null, env: (k) => env(bai.app)[k], bai, lamLai,
    mo: async (r) => { await page.goto(t.goc + r); await page.waitForLoadState('networkidle', { timeout: 2500 }).catch(() => {}); },
    /** Chụp màn hình thật; o = locator cần khoanh ([a, b] gộp một khung, [[a], [b]] hai khung riêng). Khung khoanh vẽ trên bản sao, ảnh gốc giữ ở LAB_ROOT/tho. */
    chup: async (ten, step, alt, o) => {
      await page.waitForTimeout(500);
      const chu = (await page.locator('body').innerText()) + (await page.locator('input:visible').evaluateAll((x) => x.map((i) => i.value).join(' ')));
      if (LO.test(chu)) throw new Error(`Ảnh ${ten}: màn hình có dấu hiệu lộ khoá hoặc dữ liệu riêng, không lưu`);
      const box = o ? await Promise.all((Array.isArray(o) && Array.isArray(o[0]) ? o : [[o].flat()]).map(vung)) : null, goc = await page.screenshot(), file = `${String(++stt).padStart(2, '0')}-${ten}.png`;
      writeFileSync(join(tho, file), goc);
      let anh = goc;
      if (box) { const p = await ctx.newPage(); await p.setContent(`<body style="margin:0"><img style="display:block" src="data:image/png;base64,${goc.toString('base64')}">${box.map((b) => { const q = b.o ? -1 : 3; return `<div style="position:absolute;left:${b.x - 3 - q}px;top:${b.y - 3 - q}px;width:${b.width + 2 * q}px;height:${b.height + 2 * q}px;border:3px solid #d0021b;border-radius:8px"></div>`; }).join('')}`); await p.waitForTimeout(150); anh = await p.screenshot(); await p.close(); }
      writeFileSync(join(ra, file), anh);
      run.shots.push({ id: `${run_id}/${file}`, step, file, sha256: bam(anh), raw_sha256: bam(goc), phien: ten0, khoanh: !!box, source_kind: t.laPhieu ? 'WORKSHEET' : 'APP_UI', scope: t.laPhieu ? 'SIMULATED' : 'LAB', route: t.laPhieu ? 'phieu' : new URL(page.url()).hash || new URL(page.url()).pathname, at: new Date().toISOString(), alt });
    },
    /** Ghi một kết quả ĐỌC ĐƯỢC TRÊN MÀN HÌNH; so với expected cùng id. */
    so: (id, value) => { const e = bai.expected.find((x) => x.id === id); if (!e) throw new Error(`Không có expected ${id}`); run.actual.push({ id, value, khop: value === e.value }); },
    /** Ca sai: ghi điều hệ thống phải chặn hoặc người học phải phát hiện. */
    saiDung: (mo_ta, dat, thay) => run.ca_sai.push({ mo_ta, dat: !!dat, thay }),
    tien: (s) => Number(String(s).replace(/[^\d-]/g, '')),
    ghi: (s) => run.ghi_chu.push(s),
    /** Mở phiếu tính của bài; t.dien('B3', 500000) gõ vào ô, t.o('B9') đọc kết quả trên màn. */
    phieu: async (ten = 'phieu') => {
      const p = docJson(join(d, `${ten}.json`)); t.laPhieu = true;
      await page.exposeFunction('tinh', (rows) => tinhPhieu(rows)).catch(() => {});
      await page.setContent(HTML(p)); await page.evaluate((x) => globalThis.mo(x), p); await page.waitForFunction(() => globalThis.xong);
    },
    dien: async (o, v) => { const i = page.locator(`[data-o=${o}] input`); await i.focus(); await i.fill(String(v)); await i.press('Tab'); await page.waitForTimeout(80); const thay = await page.locator(`[data-o=${o}]`).getAttribute('data-v'); if (thay !== String(v).trim()) throw new Error(`Gõ ${v} vào ô ${o} nhưng phiếu nhận ${thay}`); },
    o: async (o) => { const s = (await page.locator(`[data-o=${o}]`).getAttribute('data-v')) ?? ''; return s !== '' && !Number.isNaN(Number(s)) ? Number(s) : s; },
    quayLaiApp: () => { t.laPhieu = false; },
  };
  try { await viec(t); } catch (e) { await page.screenshot({ path: join(tho, `loi-${ten}.png`) }).catch(() => {}); run.loi = `${ten}: ${e.message.split('\n').slice(0, 4).join(' ')}`; console.error('LỖI', run.loi, '\n  ảnh lỗi:', join(tho, `loi-${ten}.png`)); } finally { await ctx.close(); }
}
const HTML = (p) => `<html lang="vi"><style>body{font:16px/1.5 "Segoe UI",sans-serif;margin:32px;color:#1b1f24}h1{font-size:22px;margin:0 0 4px}p{color:#57606a;margin:0 0 16px}table{border-collapse:collapse}td,th{border:1px solid #d0d7de;padding:7px 12px;min-width:90px;max-width:430px}th{background:#f6f8fa;font-weight:500;color:#57606a;min-width:0}td.n{text-align:right;font-variant-numeric:tabular-nums}td.nhap{background:#fff8c5;padding:0}input{font:inherit;border:0;background:transparent;padding:7px 12px;width:100%;box-sizing:border-box}td.ct{background:#eef6ff}tr.dau td{font-weight:600;background:#f6f8fa}</style><h1></h1><p>Phiếu mẫu, số liệu giả. Ô vàng để điền, ô xanh tự tính.</p><table></table><script>
mo=async(p)=>{document.querySelector('h1').textContent=p.title;if(p.rows.length>20)document.body.style.zoom=.82;const f=new Intl.NumberFormat('vi-VN'),L=i=>String.fromCharCode(65+i);const ve=async()=>{const k=await tinh(p.rows),T=document.querySelector('table');T.innerHTML='<tr><th></th>'+p.rows[0].map((_,i)=>'<th>'+L(i)+'</th>').join('')+'</tr>';p.rows.forEach((h,r)=>{const tr=T.insertRow();if((p.dau||[1]).includes(r+1))tr.className='dau';tr.innerHTML='<th>'+(r+1)+'</th>';h.forEach((g,c)=>{const o=L(c)+(r+1),td=tr.insertCell();td.dataset.o=o;td.dataset.v=k[r][c];const s=typeof k[r][c]==='number';if(s)td.classList.add('n');if(p.nhap.includes(o)){td.classList.add('nhap');const i=document.createElement('input');i.value=typeof g==='number'?f.format(g):g;i.onfocus=()=>{i.value=p.rows[r][c]};i.setAttribute('aria-label','Ô '+o);i.onblur=()=>{const g=p.rows[r][c];i.value=typeof g==='number'?f.format(g):g};i.onchange=async()=>{const v=i.value.trim();p.rows[r][c]=v!==''&&!isNaN(v)?Number(v):v;await ve()};td.append(i)}else{if(typeof g==='string'&&g[0]==='=')td.classList.add('ct');td.textContent=s?f.format(k[r][c]):k[r][c]}})});globalThis.xong=true};await ve()}</script>`;

await phien('bài', kb.default, kb.vai);
if (!run.loi && kb.caSai) await phien('ca sai', kb.caSai, kb.vaiCaSai);
await br.close();
run.ended_at = new Date().toISOString(); run.elapsed_sec = Math.round((new Date(run.ended_at) - bd) / 1000);
const thieu = bai.expected.filter((e) => !run.actual.some((x) => x.id === e.id)).map((e) => e.id);
if (lamLai) { const giu = new Set(['bài', 'ca sai'].map((p) => run.shots.filter((x) => x.phien === p).at(-1)?.file)); for (const x of run.shots) if (!giu.has(x.file)) rmSync(join(ra, x.file)); run.shots = run.shots.filter((x) => giu.has(x.file)); } // lượt làm lại chỉ giữ ảnh cuối của mỗi phần
run.result = !run.loi && !thieu.length && run.actual.every((x) => x.khop) && run.ca_sai.length && run.ca_sai.every((x) => x.dat) ? 'PASS' : 'FAIL';
writeFileSync(join(ra, 'run.json'), JSON.stringify(run, null, 2) + '\n');
for (const x of run.actual) console.log(x.khop ? 'khớp' : 'LỆCH', x.id, x.value, x.khop ? '' : `(đáp án ${bai.expected.find((e) => e.id === x.id).value})`);
for (const x of run.ca_sai) console.log(x.dat ? 'ca sai đạt' : 'CA SAI TRƯỢT', x.mo_ta, '→', x.thay);
if (thieu.length) console.log('CHƯA ĐỌC:', thieu.join(', '));
console.log(run.result, run_id, `${run.shots.length} ảnh · ${run.elapsed_sec}s ·`, ra);
process.exitCode = run.result === 'PASS' ? 0 : 1;
