// Bộ kiểm phần AI và gói phải bắt được lỗi. Chạy: node tools/v3/ca-hai.mjs thu
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { docAI, kiemAI, trangThaiAI } from './ai.mjs';
import { GOC, V3 } from './chung.mjs';

const tmp = mkdtempSync(join(tmpdir(), 'hoc-ai-')); after(() => rmSync(tmp, { recursive: true, force: true }));
cpSync(join(GOC, V3), join(tmp, V3), { recursive: true });
const sua = (f, doi, xem) => { const p = join(tmp, V3, f), cu = readFileSync(p, 'utf8'); writeFileSync(p, doi(cu)); assert.notEqual(readFileSync(p, 'utf8'), cu); try { return xem(); } finally { writeFileSync(p, cu); } };
const J = (doi) => (s) => { const j = JSON.parse(s); doi(j); return JSON.stringify(j); }, loi = () => kiemAI(tmp).join('\n'), b4 = () => trangThaiAI(docAI(tmp).bai.find((r) => r.id === 'V3.1.B4.C02'), tmp).tt;

test('phần AI hiện tại đạt', () => { assert.equal(loi(), ''); assert.equal(b4(), 'SAN_SANG'); });
test('bắt thiếu công thức', () => assert.match(sua('ai/recipe.json', J((j) => j.bai.pop()), loi), /21 công thức/));
test('bắt công cụ chưa dò', () => assert.match(sua('ai/recipe.json', J((j) => { j.bai[0].cong_cu = ['cake.message.send']; }), loi), /chưa dò được/));
test('đổi câu lệnh thì về chưa thử', () => assert.equal(sua('ai/recipe.json', J((j) => { j.bai.find((r) => r.id === 'V3.1.B4.C02').prompt += ' thêm'; }), b4), 'CHUA_THU'));
test('đáp án lệch thì không dùng được', () => assert.equal(sua('ai/evidence/B4.C02.json', J((j) => { j.cham[0].dat = false; }), b4), 'CHUA_DAT'));
test('nhánh chưa phát hành không được ghi dùng được', () => assert.equal(sua('ai/evidence/B4.C02.json', J((j) => { j.may_chu.phat_hanh = false; }), b4), 'CHO_BAN_MOI'));
test('bắt module ngoài phạm vi', () => assert.match(sua('goi/goi.json', J((j) => { j.phat_hanh.module[1].repo = 'open-pos'; }), loi), /ba module/));
test('bắt nhắc app ngoài phạm vi', () => assert.match(sua('web.json', (s) => s.replace('Open Cake', 'Open CRM'), loi), /ngoài phạm vi/));
test('bắt mở bán khi chưa đủ cổng', () => assert.match(sua('goi/goi.json', J((j) => { j.trang_thai = 'DANG_BAN'; }), loi), /đăng ký quan tâm/));
test('bắt lộ khoá', () => assert.match(sua('ai/evidence/B4.C02.json', J((j) => { j.tra_loi += ' kt_' + 'a'.repeat(20); }), loi), /lộ khoá/));
