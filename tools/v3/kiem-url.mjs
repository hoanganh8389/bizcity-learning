// Kiểm trang công khai như một người chưa đăng nhập: mở trang, đúng tiêu đề, mọi ảnh tải được, máy tính và điện thoại. Ghi v3/public.json.
//   node tools/v3/kiem-url.mjs [V3.Bx.Cyy …]     (LAB_ROOT đặt thì lưu ảnh chụp trang vào LAB_ROOT/trang)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { GOC, V3, danhMuc, docJson } from './chung.mjs';
import { trangThai } from './sinh.mjs';

const P = join(GOC, V3, 'public.json'), cu = existsSync(P) ? docJson(P) : {}, chon = process.argv.slice(2), R = danhMuc();
const ds = R.bai.filter((b) => (chon.length ? chon.includes(b.id) : ['PAGE_READY', 'PUBLIC_VERIFIED'].includes(trangThai(b).stage)));
const main = execFileSync('git', ['-C', GOC, 'ls-remote', 'origin', 'refs/heads/main'], { encoding: 'utf8' }).slice(0, 40);
const anhDir = process.env.LAB_ROOT ? join(process.env.LAB_ROOT, 'trang') : null; if (anhDir) mkdirSync(anhDir, { recursive: true });
const br = await chromium.launch();
async function kiem(b) {
  const url = `https://github.com/hoanganh8389/bizcity-learning/blob/main/${V3}/${b.dir}/README.md`, loi = [];
  for (const [ten, viewport] of [['may-tinh', { width: 1440, height: 900 }], ['dien-thoai', { width: 390, height: 844 }]]) {
    const c = await br.newContext({ viewport, locale: 'vi-VN' }), p = await c.newPage();
    try {
      const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); if (r.status() !== 200) { loi.push(`${ten}: HTTP ${r.status()}`); continue; }
      const A = p.locator('article'); await A.first().waitFor({ timeout: 20000 }); await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      if ((await A.locator('h1').first().innerText()).trim() !== b.title) loi.push(`${ten}: sai tiêu đề`);
      const im = A.locator('img'), n = await im.count(); if (n < 4) loi.push(`${ten}: chỉ có ${n} ảnh`);
      const hong = await p.waitForFunction(() => { const x = [...document.querySelectorAll('article img')], c = x.find((i) => !(i.complete && i.naturalWidth > 0)); c?.scrollIntoView(); return x.length > 0 && !c; }, null, { timeout: 45000, polling: 250 }).then(() => 0, () => 1); if (hong) loi.push(`${ten}: có ảnh không tải được`);
      if (await A.first().evaluate((e) => e.scrollWidth > e.clientWidth + 4)) loi.push(`${ten}: tràn ngang`);
      if (anhDir) await p.screenshot({ path: join(anhDir, `${b.id}-${ten}.png`) });
    } catch (e) { loi.push(`${ten}: ${e.message.split('\n')[0]}`); } finally { await c.close(); }
  }
  cu[b.id] = { ok: !loi.length, url, http: loi.length ? loi : 200, commit: main, checked_at: new Date().toISOString(), viewports: ['1440x900', '390x844'] };
  console.log(loi.length ? 'LỖI ' : 'đạt ', b.id, b.title, loi.join('; '));
}
const hang = [...ds]; await Promise.all(Array.from({ length: 4 }, async () => { for (let b; (b = hang.shift());) await kiem(b); })); await br.close();
writeFileSync(P, JSON.stringify(Object.fromEntries(Object.entries(cu).sort(([x], [y]) => x.localeCompare(y))), null, 1) + '\n');
process.exitCode = ds.every((b) => cu[b.id].ok) ? 0 : 1;
