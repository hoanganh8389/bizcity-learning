// Bộ kiểm phải bắt được lỗi: chép repo sang thư mục tạm, làm hỏng một chỗ, rồi kiểm.
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { validate } from './validate.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'bizcity-learning-'));
after(() => rmSync(tmp, { recursive: true, force: true }));
cpSync(root, tmp, { recursive: true, filter: (s) => !['.git', 'node_modules'].includes(basename(s)) });

function broken(file, from, to) {
  const p = join(tmp, file), before = readFileSync(p, 'utf8');
  assert.ok(before.includes(from), `không thấy "${from}" trong ${file}`);
  writeFileSync(p, before.replace(from, () => to));
  try { return validate(tmp).errors.join('\n'); } finally { writeFileSync(p, before); }
}
const ch = 'curriculum/V00-ownership/chapters/00.03.md';

test('repo hiện tại đạt', () => assert.deepEqual(validate(tmp).errors, []));
test('bắt sai giờ học', () => assert.match(broken(ch, 'business: 60', 'business: 61'), /V00 business/));
test('bắt nâng trạng thái một phía', () => assert.match(broken(ch, 'readiness: DRAFT', 'readiness: E2E_VERIFIED'), /readiness không thống nhất/));
test('bắt công khai khi chưa duyệt', () => assert.match(broken(ch, 'public_ready: false', 'public_ready: true'), /PUBLIC_APPROVED/));
test('bắt đáp án sai', () => assert.match(broken('cases/AN-VIET/answers/F-001.yml', 'cash: 13000000', 'cash: 14000000'), /F-001 cash/));
test('bắt biến thể sai', () => assert.match(broken('cases/AN-VIET/answers/F-004.yml', 'receivable: 5700000', 'receivable: 6000000'), /F-004 receivable/));
test('bắt liên kết hỏng', () => assert.match(broken('README.md', 'smallwins/SW-003/README.md', 'smallwins/SW-999/README.md'), /liên kết hỏng/));
test('bắt sửa câu tầm nhìn', () => assert.match(broken('CANON/VISION.md', 'nhiều doanh nghiệp', 'mọi doanh nghiệp'), /tầm nhìn/));
test('bắt chuỗi giống khóa', () => assert.match(broken('README.md', '# BizCity', 'ghp_' + 'a'.repeat(36) + ' # BizCity'), /khóa bí mật/));
test('bắt nguồn không ghim commit', () => assert.match(broken('sources/repo-registry.yml', 'ref: 8f2340d449bb38ca2dccb3b59f2f0f732bb947e3', 'ref: main'), /40 ký tự/));
test('bắt sai phút khóa 5 buổi', () => assert.match(broken('learning-paths/khoa-5-buoi/index.yml', '[60, 0, 0, 10, 50,', '[60, 0, 0, 20, 40,'), /khóa 5 buổi technical/));
