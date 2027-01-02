// Đóng gói học liệu V3.1 cho trang /dao-tao/ của open-hub: chữ, ảnh WebP, phiếu, mã băm, commit nguồn.
//   node tools/v3/ca-hai.mjs goi --ra <thư mục> [--xem-thu]
// Chỉ lấy bài đủ điều kiện (PAGE_READY trở lên). --xem-thu: lấy cả bài đã chạy đạt nhưng còn chờ rà; gói đó không dùng để phát hành.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { aiChoTrang } from './ai.mjs';
import { BAN, GOC, V3, bam, danhMuc, docJson, luotChay, thuMuc } from './chung.mjs';
import { trangThai } from './sinh.mjs';

const a = process.argv, ra = a[a.indexOf('--ra') + 1], thu = a.includes('--xem-thu');
if (!a.includes('--ra') || !ra || BAN !== 'V3.1') { console.error('Dùng: node tools/v3/ca-hai.mjs goi --ra <thư mục> [--xem-thu]'); process.exit(2); }
const git = (...x) => execFileSync('git', ['-C', GOC, ...x], { encoding: 'utf8' }).trim();
const ban = git('status', '--porcelain', '--', V3) !== '';
if (ban && !thu) { console.error('Còn thay đổi chưa commit trong ' + V3 + ': gói phát hành phải dựng từ commit sạch.'); process.exit(1); }
const R = danhMuc(), W = docJson(join(GOC, V3, 'web.json')), dat = thu ? ['EVIDENCE_REVIEW', 'PAGE_READY', 'PUBLIC_VERIFIED'] : ['PAGE_READY', 'PUBLIC_VERIFIED'];
const duyet = /^approved_by_owner:\s*true\s*$/m.test(readFileSync(join(GOC, 'website/content-manifest.yml'), 'utf8'));
if (existsSync(ra) && !existsSync(join(ra, 'goi.json'))) { console.error(ra + ' không phải thư mục gói cũ, không ghi đè'); process.exit(2); }
rmSync(ra, { recursive: true, force: true }); mkdirSync(join(ra, 'tep'), { recursive: true });
const files = {}, ghi = (ten, d) => { writeFileSync(join(ra, 'tep', ten), d); files[ten] = bam(d); };
const br = await chromium.launch({ channel: existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined }), pg = await br.newPage();
const webp = (b) => pg.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return { w: i.width, h: i.height, d: c.toDataURL('image/webp', 0.86).split(',')[1] }; }, b.toString('base64'));
const bai = [];
for (const b of R.bai) {
  const t = trangThai(b); if (!dat.includes(t.stage)) continue;
  const d = thuMuc(b), x = docJson(join(d, 'bai.json')), run = luotChay(b).filter((r) => r.kind === 'chinh').at(-1), anh = {};
  for (const k of ['tra_loi', 'mo_ta', 'cot_loi', 'lop_phu']) if (!x[k]) throw new Error(b.id + ' thiếu ' + k);
  for (const k of new Set([...x.steps.map((s) => s.anh), x.ca_sai.anh].filter(Boolean))) {
    const s = run.shots.find((y) => y.file.slice(3, -4) === k), w = await webp(readFileSync(join(d, run.dir, s.file))), ten = `${b.slug}-${k}.webp`;
    ghi(ten, Buffer.from(w.d, 'base64')); anh[k] = [ten, w.w, w.h, s.alt];
  }
  if (x.phieu) ghi(`phieu-${b.slug}.xlsx`, readFileSync(join(d, 'phieu.xlsx')));
  const { fixture, FE, ra_soat, ke_thua, app, phieu, ...chu } = x;
  bai.push({ id: b.id, module: b.id.split('.')[2], so: Number(b.id.slice(-2)), slug: b.slug, title: b.title, seo_title: b.seo_title, mode: b.mode, minutes: b.minutes, app: app ?? null, commit_app: run.app?.commit ?? null, ngay: run.started_at.slice(0, 10), stage: t.stage, phieu: x.phieu ? `phieu-${b.slug}.xlsx` : null, video_url: x.video_url ?? null, ai: aiChoTrang(b.id), anh, ...chu });
}
await br.close();
const goi = { schema: 'bizcity_learning_pack@1', curriculum_version: BAN, source_commit: git('rev-parse', 'HEAD'), sach: !ban, xem_thu: thu, approved_by_owner: duyet, tong: R.bai.length, landing: W.landing,
  modules: R.modules.map((m) => ({ ...m, ...W.modules[m.id], bai: R.bai.filter((b) => b.dir.startsWith(m.dir)).map((b) => ({ id: b.id, slug: b.slug, title: b.title, minutes: b.minutes, co_trang: bai.some((y) => y.id === b.id) })) })), bai, files };
writeFileSync(join(ra, 'goi.json'), JSON.stringify(goi, null, 1) + '\n');
console.log(`${bai.length}/${R.bai.length} bài, ${Object.keys(files).length} tệp, commit ${goi.source_commit.slice(0, 8)}${ban ? ' + thay đổi chưa commit' : ''}`);
