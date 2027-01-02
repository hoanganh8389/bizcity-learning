// Bộ kiểm V3 phải bắt được lỗi: chép khóa sang thư mục tạm, làm hỏng một chỗ rồi kiểm.
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { GOC, V3, danhMuc, luotChay, tinhPhieu } from './chung.mjs';
import { kiemV3 } from './kiem.mjs';
import { trangThai } from './sinh.mjs';

const tmp = mkdtempSync(join(tmpdir(), 'hoc-v3-')); after(() => rmSync(tmp, { recursive: true, force: true }));
cpSync(join(GOC, V3), join(tmp, V3), { recursive: true });
const b = danhMuc(tmp).bai.find((x) => x.id === 'V3.B3.C01'), d = join(V3, b.dir), luot = luotChay(b, tmp).filter((r) => r.result === 'PASS').at(-1);
const sua = (f, doi, xem) => { const p = join(tmp, f), cu = readFileSync(p); writeFileSync(p, doi(cu)); try { return xem(); } finally { writeFileSync(p, cu); } };
const thay = (x, y) => (s) => { const t = s.toString(); assert.ok(t.includes(x), `không thấy ${x}`); return t.replace(x, () => y); };
const loi = () => kiemV3(tmp).join('\n');

test('khóa hiện tại đạt', () => assert.equal(loi(), ''));
test('bắt thiếu hoặc sai mã bài', () => assert.match(sua(`${V3}/registry.json`, thay('V3.B5.C06', 'V3.B5.C07'), loi), /26 mã/));
test('bắt ảnh bị thay', () => assert.match(sua(`${d}/${luot.dir}/${luot.shots[0].file}`, (s) => Buffer.concat([s, Buffer.from('x')]), loi), /ảnh đổi sau khi chạy/));
test('bắt khai đạt khi số lệch', () => assert.match(sua(`${d}/${luot.dir}/run.json`, (s) => { const j = JSON.parse(s); j.actual[0].value = -1; return JSON.stringify(j); }, loi), /số không khớp/));
test('bắt từ nội bộ trên trang học', () => assert.match(sua(`${d}/bai.json`, thay('Ghi số đơn ra giấy', 'Ghi số đơn vào sandbox'), loi), /từ nội bộ/));
test('đổi đáp án sau khi chạy thì phải chạy lại', () => assert.equal(sua(`${d}/bai.json`, thay('"value": 300000', '"value": 300001'), () => trangThai(b, tmp).stage), 'RETEST_PENDING'));
test('đổi kịch bản sau khi chạy thì phải chạy lại', () => assert.equal(sua(`${d}/kich-ban.mjs`, (s) => `${s}\n// đổi`, () => trangThai(b, tmp).stage), 'RETEST_PENDING'));
test('phiếu tính đúng công thức', () => assert.deepEqual(tinhPhieu([[300000, '=INT(A1/100000)', '=IF(B1=3,"Đúng","Sai")'], [150000, '=SUM(A1:A2)', '=COUNTIF(C1:C1,"Đúng")'], ['x', '=AVERAGE(A1:A2)', '=IF(A3<>"x",1,0)']]), [[300000, 3, 'Đúng'], [150000, 450000, 1], ['x', 225000, 0]]));
