// Chạy bộ công cụ cho khóa V3.1 (đặt KHOA=v3.1 giúp, chạy được trên cả Windows).
//   node tools/v3/ca-hai.mjs          kiểm
//   node tools/v3/ca-hai.mjs --ghi    sinh lại trang, bảng tiến độ rồi kiểm
//   node tools/v3/ca-hai.mjs chay V3.1.B2.C02 [--lam-lai] [--nhap]
//   node tools/v3/ca-hai.mjs thu     thử bộ kiểm phần AI và gói
//   node tools/v3/ca-hai.mjs goi --ra <thư mục> [--xem-thu]
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
const a = process.argv.slice(2), chay = (t, ...x) => { const r = spawnSync(process.execPath, [join(import.meta.dirname, t), ...x], { stdio: 'inherit', env: { ...process.env, KHOA: 'v3.1' } }); if (r.status) process.exit(r.status); };
if (['chay', 'goi'].includes(a[0])) chay(`${a[0]}.mjs`, ...a.slice(1));
else if (a[0] === 'thu') { const r = spawnSync(process.execPath, ['--test', join(import.meta.dirname, 'ai.test.mjs')], { stdio: 'inherit', env: { ...process.env, KHOA: 'v3.1' } }); process.exit(r.status ?? 1); }
else { chay('sinh.mjs', ...(a.includes('--ghi') ? a.filter((x) => x !== '--ghi') : ['--check'])); chay('kiem.mjs'); }
