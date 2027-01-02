// Phần dùng chung của khóa 5 buổi V3: danh mục 26 bài, đọc bài, băm tệp, tính công thức phiếu.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const GOC = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
// KHOA=v3.1 đổi cả bộ công cụ sang khóa V3.1; để trống là V3.0.
export const KHOA = process.env.KHOA === 'v3.1' ? 'v3.1' : 'v3', MA = KHOA === 'v3.1' ? 'V3.1' : 'V3', BAN = KHOA === 'v3.1' ? 'V3.1' : 'V3.0';
export const V3 = `learning-paths/khoa-5-buoi/${KHOA}`;
export const docJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
export const bam = (d) => createHash('sha256').update(d).digest('hex');
export const danhMuc = (goc = GOC) => docJson(join(goc, V3, 'registry.json'));
export const thuMuc = (b, goc = GOC) => join(goc, V3, b.dir);

/** Các lượt chạy của một bài, cũ trước mới sau. */
export function luotChay(b, goc = GOC) {
  const d = join(thuMuc(b, goc), 'evidence');
  if (!existsSync(d)) return [];
  return readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory() && existsSync(join(d, e.name, 'run.json')))
    .map((e) => ({ ...docJson(join(d, e.name, 'run.json')), dir: `evidence/${e.name}` })).sort((a, c) => a.started_at.localeCompare(c.started_at));
}

/** Tính phiếu: ô là số, chữ hoặc công thức Excel (=, + - * /, so sánh, SUM AVERAGE MIN MAX IF COUNTIF ROUND INT). */
export function tinhPhieu(rows) {
  const so = (x) => (x === '' || x == null ? 0 : x), cot = (c) => [...c].reduce((n, k) => n * 26 + k.charCodeAt(0) - 64, 0) - 1, dang = new Set();
  const o = (dc) => {
    const [, c, r] = dc.match(/^([A-Z]+)(\d+)$/), v = rows[r - 1]?.[cot(c)] ?? '';
    if (typeof v !== 'string' || v[0] !== '=') return v;
    if (dang.has(dc)) throw new Error(`Công thức vòng ở ${dc}`);
    dang.add(dc); try { return tinh(v.slice(1)); } finally { dang.delete(dc); }
  };
  const vung = (a, b) => { const [, c1, r1] = a.match(/^([A-Z]+)(\d+)$/), [, c2, r2] = b.match(/^([A-Z]+)(\d+)$/), kq = []; for (let r = +r1; r <= +r2; r++) for (let c = cot(c1); c <= cot(c2); c++) kq.push(o(String.fromCharCode(65 + c) + r)); return kq; };
  const nums = (a) => a.flat().filter((x) => typeof x === 'number'), tong = (a) => nums(a).reduce((x, y) => x + y, 0);
  const F = { SUM: (...a) => tong(a), AVERAGE: (...a) => tong(a) / nums(a).length, MIN: (...a) => Math.min(...nums(a)), MAX: (...a) => Math.max(...nums(a)), IF: (d, a, b) => (d ? a : b), COUNTIF: (a, d) => a.filter((x) => String(x) === String(d)).length, ROUND: (x, n = 0) => Math.round(x * 10 ** n) / 10 ** n, INT: Math.floor, AND: (...a) => a.every(Boolean), OR: (...a) => a.some(Boolean) };
  const tinh = (s) => {
    const js = s.split(/("[^"]*")/).map((k, i) => (i % 2 ? k : k.replace(/([A-Z]+\d+):([A-Z]+\d+)/g, '§R($1,$2)§').replace(/§R\((\w+),(\w+)\)§|\b([A-Z]{1,2}\d+)\b/g, (m, a, b, c) => (a ? `V("${a}","${b}")` : `O("${c}")`))
      .replace(/<>/g, '!==').replace(/(?<![<>!=])=(?!=)/g, '===').replace(/&/g, '+').replace(/\b(SUM|AVERAGE|MIN|MAX|IF|COUNTIF|ROUND|INT|AND|OR)\(/g, 'F.$1('))).join('');
    return Function('F', 'V', 'O', `return (${js})`)(F, vung, (d) => so(o(d)));
  };
  return rows.map((h, r) => h.map((_, c) => o(String.fromCharCode(65 + c) + (r + 1))));
}
