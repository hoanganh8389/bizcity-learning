// Dựng và trả ba hệ thử về dữ liệu gốc. Chỉ đụng CSDL có tên bắt đầu bằng mã của hệ thử (blp2-kiot, blv3-cake, blp3-ketoan; Kế Toán bản 2 là blp4-ketoan, cổng 18089).
// Dùng: node tools/v3/lab.mjs <kiot|cake|ketoan> <goc|reset> [số bản] [vai Kiot]   · cần LAB_ROOT = thư mục chứa các bản clone kiot, cake, okt061.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, openSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const ROOT = process.env.LAB_ROOT;
const HE = {
  kiot: { thuMuc: 'kiot', db: () => 'blp2-kiot-db-1', user: 'kiot', csdl: (n) => `kiot_lab_${n}`, nguon: 'kiot', web: (n) => 5740 + n, api: (n) => 8740 + n },
  cake: { thuMuc: 'cake', db: () => 'blv3-cake-db-1', user: 'cake', csdl: () => 'cake', nguon: 'cake', web: () => 18110 },
  ketoan: { thuMuc: 'okt061', db: (n) => `blp${n + 2}-ketoan-db-1`, user: 'ketoan', csdl: () => 'ketoan', nguon: 'ketoan', web: (n) => 18087 + n },
};
export const he = (ten) => HE[ten] ?? (() => { throw new Error(`Không có hệ thử ${ten}`); })();
export const diaChi = (ten, n = 1) => `http://127.0.0.1:${he(ten).web(n)}`;
export const env = (ten) => Object.fromEntries(readFileSync(join(ROOT, he(ten).thuMuc, '.env'), 'utf8').split(/\r?\n/).map((l) => l.match(/^([A-Z_0-9]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"|"$/g, '')]));
export const commit = (ten) => execFileSync('git', ['-C', join(ROOT, he(ten).thuMuc), 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const sql = (h, n, ...cau) => execFileSync('docker', ['exec', h.db(n), 'psql', '-q', '-v', 'ON_ERROR_STOP=1', '-U', h.user, '-d', 'postgres', ...cau.flatMap((c) => ['-c', c])], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
// Kiot bản 4 trở lên: có tài khoản thật (chủ, quản lý, thu ngân) và màn đăng nhập; bản 1–3 chạy bằng khoá máy dev.
const coTaiKhoan = (n) => n >= 4;
const goc = (ten, n = 1) => `${he(ten).nguon}_goc${ten === 'kiot' && coTaiKhoan(n) ? '_nd' : ''}`;

/** Chụp CSDL đang chạy thành bản gốc. */
export function luuGoc(ten, tu, n = 1) { const h = he(ten); sql(h, n, `DROP DATABASE IF EXISTS ${goc(ten, n)} WITH (FORCE)`, `SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname='${tu ?? h.nguon}'`, `CREATE DATABASE ${goc(ten, n)} TEMPLATE ${tu ?? h.nguon}`); }
const cho = async (url) => { for (let i = 0; i < 200; i++) { if (await fetch(url, { signal: AbortSignal.timeout(2000) }).then((r) => r.ok, () => false)) return; await new Promise((x) => setTimeout(x, 400)); } throw new Error(`${url} không lên`); };
const tepPid = (n) => join(ROOT, 'lab', `kiot-${n}.json`);
const docPid = (n) => (existsSync(tepPid(n)) ? JSON.parse(readFileSync(tepPid(n), 'utf8')) : {});
/** Trả hệ thử về bản gốc: dừng máy chủ, chép lại CSDL, bật lại. Xoá CSDL khi máy chủ còn chạy làm nó tắt giữa chừng. */
export async function reset(ten, n = 1, vai) {
  const h = he(ten), d = h.csdl(n), chep = () => sql(h, n, `DROP DATABASE IF EXISTS ${d} WITH (FORCE)`, `CREATE DATABASE ${d} TEMPLATE ${goc(ten, n)}`);
  if (ten === 'kiot') { const cu = docPid(n); if (cu.api) try { process.kill(cu.api); } catch { /* đã tắt */ } await new Promise((x) => setTimeout(x, 300)); chep(); await moKiot(n, vai); return; }
  const api = h.db(n).replace('-db-', '-api-');
  execFileSync('docker', ['stop', '-t', '3', api], { stdio: 'ignore' }); chep(); execFileSync('docker', ['start', api], { stdio: 'ignore' });
  await cho(`${diaChi(ten, n)}/api/v1/system/health/ready`);
}
/** Bật một bản Kiot riêng cho từng lane: CSDL, cổng API và cổng web riêng. Web đang chạy thì giữ nguyên. */
async function moKiot(n, vai = 'owner') {
  const e = env('kiot'), d = join(ROOT, 'kiot'), log = openSync(join(ROOT, 'lab', `kiot-${n}.log`), 'a'), h = he('kiot');
  const chung = { ...process.env, ...e, ...(coTaiKhoan(n) && { VITE_KIOT_DEV_KEY: '', VITE_KIOT_TENANT: e.KIOT_TENANT }), INSPECTOR: 'off', KIOT_DEV_ROLE: vai, PORT: String(h.api(n)), DATABASE_URL: e.DATABASE_URL.replace(/\/[^/?]+(\?|$)/, `/${h.csdl(n)}$1`), KIOT_WEB_PORT: String(h.web(n)), KIOT_API_ORIGIN: `http://127.0.0.1:${h.api(n)}` };
  const chay = (app, ...a) => { const p = spawn(process.execPath, a, { cwd: join(d, 'apps', app), env: chung, detached: true, windowsHide: true, stdio: ['ignore', log, log] }); p.unref(); return p.pid; };
  const api = chay('api', '--import', 'tsx', 'src/main.ts'), web = (await fetch(diaChi('kiot', n)).then((r) => r.ok, () => false)) ? docPid(n).web : chay('web', join(d, 'apps/web/node_modules/vite/bin/vite.js'));
  writeFileSync(tepPid(n), JSON.stringify({ api, web }));
  await cho(`${diaChi('kiot', n)}/api/v1/system/health/ready`);
}
if (process.argv[1]?.replace(/\\/g, '/').endsWith('/v3/lab.mjs')) {
  const [ten, viec, n = '1', vai] = process.argv.slice(2);
  if (!ROOT || !HE[ten] || !['goc', 'reset'].includes(viec)) { console.error('Dùng: LAB_ROOT=… node tools/v3/lab.mjs <kiot|cake|ketoan> <goc|reset> [số bản] [vai Kiot]'); process.exit(2); }
  if (viec === 'goc') luuGoc(ten); else await reset(ten, Number(n), vai);
  console.log(`${ten} ${viec} xong`);
}
