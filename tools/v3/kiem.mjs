// Kiểm khóa V3: 26 mã, 390 phút, khuôn bài, ảnh và băm, không khai đạt khi thiếu bằng chứng, không lộ khoá.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CO_AI, kiemAI } from './ai.mjs';
import { GOC, MA, V3, bam, danhMuc, docJson, luotChay, thuMuc, tinhPhieu } from './chung.mjs';
import { trangThai } from './sinh.mjs';

const KHOA = ['fixture', 'FE', 'mo_dau', 'claim', 'ket_qua', 'chuan_bi', 'steps', 'expected', 'ca_sai', 'tu_lam', 'giu_lai', 'dieu_kien_dat'];
const LO = /(eyJ[\w-]{20,}\.|Bearer\s+[\w.-]{12,}|postgres(ql)?:\/\/\S+:\S+@|ghp_\w{20,}|sk-\w{20,}|account_id=)/;
const NOI_BO = /\b(TODO|sandbox|fixture|cohort|AOV|DOM|API|UNKNOWN|PENDING|SIMULATED|chưa kiểm chứng|chưa phải con số)\b/i;
export function kiemV3(goc = GOC) {
  const loi = [], R = danhMuc(goc), ok = (c, m) => { if (!c) loi.push(m); };
  const ma = R.modules.flatMap((m, i) => Array.from({ length: [5, 5, 5, 5, 6][i] }, (_, k) => `${MA}.${m.id}.C0${k + 1}`));
  ok(JSON.stringify(R.bai.map((b) => b.id)) === JSON.stringify(ma), 'V3: danh mục phải đúng 26 mã theo thứ tự');
  ok(new Set(R.bai.map((b) => b.dir)).size === 26, 'V3: thư mục bài trùng');
  ok(R.bai.reduce((s, b) => s + b.minutes, 0) === 390 && R.modules.reduce((s, m) => s + m.minutes, 0) === 390, 'V3: tổng phải là 390 phút');
  for (const b of R.bai) {
    const d = thuMuc(b, goc), T = (m) => `${b.id}: ${m}`; if (!existsSync(join(d, 'bai.json'))) continue;
    const x = docJson(join(d, 'bai.json')), thieu = KHOA.filter((k) => x[k] == null); ok(!thieu.length, T(`bai.json thiếu ${thieu.join(', ')}`)); if (thieu.length) continue;
    ok(x.steps.length >= 3 && x.expected.length, T('cần ít nhất 3 bước và một đáp án')); ok(!x.hold || x.next_action, T('giữ lại phải có việc tiếp theo'));
    const { fixture, app, FE, hold, next_action, ra_soat, ...chu } = x, xau = JSON.stringify(chu).match(NOI_BO); ok(!xau, T(`trang học có từ nội bộ "${xau?.[0]}"`));
    if (x.phieu) { ok(existsSync(join(d, 'phieu.json')) && existsSync(join(d, 'phieu.xlsx')), T('thiếu phiếu')); if (existsSync(join(d, 'phieu.json'))) try { tinhPhieu(docJson(join(d, 'phieu.json')).rows); } catch (e) { loi.push(T(`phiếu: ${e.message}`)); } }
    const luot = luotChay(b, goc);
    for (const r of luot) for (const s of r.shots) { const p = join(d, r.dir, s.file); if (!existsSync(p)) loi.push(T(`thiếu ảnh ${r.dir}/${s.file}`)); else ok(bam(readFileSync(p)) === s.sha256, T(`ảnh đổi sau khi chạy: ${r.dir}/${s.file}`)); }
    for (const r of luot) ok(r.result !== 'PASS' || (r.actual.length >= r.expected.length && r.expected.every((e) => r.actual.some((a) => a.id === e.id && a.value === e.value)) && r.ca_sai.some((c) => c.dat)), T(`${r.run_id} khai đạt nhưng số không khớp`));
    const ch = luot.filter((r) => r.kind === 'chinh').at(-1), t = trangThai(b, goc);
    if (ch?.result === 'PASS') for (const a of [...x.steps.map((s) => s.anh), x.ca_sai.anh]) ok(!a || ch.shots.some((s) => s.file.slice(3, -4) === a), T(`không có ảnh "${a}" trong lượt cuối`));
    if (['PAGE_READY', 'PUBLIC_VERIFIED'].includes(t.stage)) ok(ch.shots.length >= 4, T('trang công khai cần ít nhất 4 ảnh'));
    for (const f of ['bai.json', 'kich-ban.mjs', 'phieu.json', 'README.md', 'evidence/doc-lap.json']) if (existsSync(join(d, f))) ok(!LO.test(readFileSync(join(d, f), 'utf8')), T(`${f} có dấu hiệu lộ khoá`));
  }
  ok(!LO.test(readFileSync(join(goc, V3, 'curriculum.md'), 'utf8')), 'V3: curriculum.md còn liên kết riêng');
  if (CO_AI) loi.push(...kiemAI(goc));
  return loi;
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/v3/kiem.mjs')) { const l = kiemV3(); if (l.length) { console.error(l.join('\n')); process.exit(1); } console.log('V3 đạt: 26 bài, 390 phút, ảnh và số khớp bằng chứng.'); }
