// Kiểm nội dung repo: ID, giờ học, trạng thái, fixture, liên kết, tầm nhìn, thông tin nhạy cảm.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';

export const VISION = 'Hệ sinh thái giúp nhiều doanh nghiệp Việt Nam nhất có khả năng tự làm chủ công nghệ.';
const STATES = ['DRAFT', 'SOURCE_REVIEWED', 'WORKSHEET_VERIFIED', 'SANDBOX_VERIFIED', 'RELEASE_VERIFIED', 'E2E_VERIFIED', 'PUBLIC_APPROVED', 'BLOCKED', 'RETIRED'];
const NEEDS_EVIDENCE = STATES.slice(2, 7);
const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{30,}|\bsk-[A-Za-z0-9_-]{20,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{35}\b/;

export function walk(root, dir = root) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (['.git', 'node_modules', 'private'].includes(e.name)) return [];
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(root, p) : [relative(root, p).replaceAll('\\', '/')];
  });
}

export function load(root) {
  const text = (p) => readFileSync(join(root, p), 'utf8');
  const yml = (p) => parse(text(p));
  const front = (p) => parse(text(p).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '') ?? {};
  const index = yml('curriculum/index.yml');
  const chapters = index.volumes.flatMap((v) => v.chapters.map((c) => {
    const path = `curriculum/${v.dir}/chapters/${c.file}`;
    return { ...c, volume: v.id, path, meta: existsSync(join(root, path)) ? front(path) : null };
  }));
  return { text, yml, front, index, chapters, readiness: yml('sources/readiness.yml').smallwins };
}

// Tính lại F-001 từ sự kiện, không đọc đáp án.
export function computeF001(csv) {
  const [head, ...rows] = csv.trim().split(/\r?\n/).map((l) => l.split(','));
  const r = { revenue: 0, cogs: 0, stock_quantity: 0, stock_value: 0, receivable: 0, payable: 0, cash: 0 };
  let capital = 0;
  for (const row of rows) {
    const e = Object.fromEntries(head.map((h, i) => [h, h === 'event' ? row[i] : Number(row[i])]));
    r.cash += e.cash_in - e.cash_out;
    r.receivable += e.receivable_change;
    const amount = e.quantity * e.unit_price;
    if (e.event === 'owner_capital') capital += e.cash_in;
    else if (e.event === 'purchase') {
      r.stock_quantity += e.quantity; r.stock_value += amount; r.payable += amount - e.cash_out;
    } else if (e.event === 'sale') {
      const cost = (r.stock_value / r.stock_quantity) * e.quantity;
      r.revenue += amount; r.cogs += cost; r.stock_quantity -= e.quantity; r.stock_value -= cost;
    } else throw new Error(`sự kiện lạ: ${e.event}`);
  }
  r.gross_profit = r.revenue - r.cogs;
  r.cash_change_after_capital = r.cash - capital;
  r.total_assets = r.cash + r.receivable + r.stock_value;
  r.equity = capital + r.gross_profit;
  return r;
}

export function validate(root) {
  const errors = [];
  const ok = (cond, msg) => { if (!cond) errors.push(msg); };
  const files = walk(root);
  const { text, yml, front, index, chapters, readiness } = load(root);
  const repos = new Map(yml('sources/repo-registry.yml').repositories.map((r) => [r.id, r]));

  ok(index.volumes.length === 6, `cần 6 volume, có ${index.volumes.length}`);
  ok(chapters.length === 36, `cần 36 chapter, có ${chapters.length}`);
  for (const key of ['id', 'smallwin', 'file']) ok(new Set(chapters.map((c) => c[key])).size === chapters.length, `${key} bị trùng`);
  ok(files.filter((f) => /\/chapters\/.*\.md$/.test(f)).length === chapters.length, 'số tệp chapter khác index');
  const labs = new Set(files.filter((f) => f.startsWith('smallwins/')).map((f) => f.split('/')[1]));
  ok(labs.size === chapters.length && Object.keys(readiness).length === chapters.length, 'số Small Win khác index');

  const total = { business: 0, practical: 0, technical: 0 };
  for (const v of index.volumes) {
    for (const k of Object.keys(total)) {
      const minutes = chapters.filter((c) => c.volume === v.id).reduce((s, c) => s + (c.meta?.time_minutes?.[k] ?? NaN), 0);
      total[k] += minutes;
      ok(minutes === v.hours[k] * 60, `${v.id} ${k}: ${minutes} phút, index ghi ${v.hours[k] * 60}`);
    }
  }
  for (const k of Object.keys(total)) ok(total[k] === index.total_hours[k] * 60, `tổng ${k} lệch`);
  const all = total.business + total.practical + total.technical;
  const share = (100 * total.technical) / all;
  ok(all === 3600, `tổng ${all} phút, cần 3600`);
  ok(share >= index.technical_share_percent.min && share <= index.technical_share_percent.max, `kỹ thuật ${share}% ngoài khoảng`);

  const manifest = yml('website/content-manifest.yml').public_items;
  for (const c of chapters) {
    if (!c.meta) { errors.push(`thiếu ${c.path}`); continue; }
    const m = c.meta, state = readiness[c.smallwin], at = c.id;
    ok(m.id === c.id && m.volume === c.volume && m.title === c.title, `${at}: frontmatter khác index`);
    ok(m.smallwins?.length === 1 && m.smallwins[0] === c.smallwin, `${at}: Small Win khác index`);
    const dir = `smallwins/${c.smallwin}`;
    const need = ['README.md', 'lesson.md', 'prompt.md', 'expected.yml', 'evidence/README.md'].filter((f) => !files.includes(`${dir}/${f}`));
    if (need.length) { errors.push(`${dir} thiếu ${need.join(', ')}`); continue; }
    const lab = front(`${dir}/lesson.md`), exp = yml(`${dir}/expected.yml`);
    ok(lab.id === c.smallwin && lab.chapter === c.id && exp.id === c.smallwin, `${dir}: ID không khớp`);
    ok(exp.pass?.length > 0 && exp.negative_test, `${dir}: thiếu tiêu chí đạt hoặc ca sai`);
    ok(text(`${dir}/prompt.md`).includes(VISION), `${dir}: prompt thiếu tầm nhìn`);
    ok(STATES.includes(m.readiness) && m.readiness === lab.readiness && m.readiness === state?.readiness, `${at}: readiness không thống nhất`);
    ok(m.public_ready === lab.public_ready && m.public_ready === state?.public_ready, `${at}: public_ready không thống nhất`);
    ok(m.public_ready === (m.readiness === 'PUBLIC_APPROVED'), `${at}: public_ready chỉ đi cùng PUBLIC_APPROVED`);
    if (NEEDS_EVIDENCE.includes(m.readiness)) {
      ok(state?.evidence?.length > 0 && state.evidence.every((f) => files.includes(f)), `${at}: ${m.readiness} cần bằng chứng có thật`);
      ok(lab.verified?.date && lab.verified?.reviewer, `${at}: thiếu ngày hoặc người kiểm`);
    }
    if (m.public_ready) ok(Object.values(m.review).every((r) => r !== 'pending'), `${at}: còn người rà chưa duyệt`);
    ok(m.public_ready === manifest.includes(c.smallwin), `${at}: website manifest không khớp`);
    for (const f of m.fixtures) ok(files.some((x) => x.startsWith(`cases/AN-VIET/fixtures/${f}.`)), `${at}: thiếu ${f}`);
    for (const s of m.sources) ok(repos.has(s.repo_id) && s.path, `${at}: nguồn ${s.repo_id} chưa đăng ký`);
  }
  const khoa = yml('learning-paths/khoa-5-buoi/index.yml'), loai = ['business', 'management', 'practical', 'technical'], sum = loai.map(() => 0);
  for (const b of khoa.sessions) {
    for (const [phut, ...chia] of b.parts) ok(phut === chia.slice(0, 4).reduce((x, y) => x + y, 0), `${b.id}: phần ${phut} phút không bằng tổng chia`);
    ok(b.parts.reduce((x, y) => x + y[0], 0) === 240, `${b.id}: không đủ 240 phút`);
    for (const w of b.smallwins) ok(labs.has(w), `${b.id}: không có ${w}`);
    b.parts.forEach((y) => loai.forEach((_, i) => { sum[i] += y[i + 1]; }));
  }
  loai.forEach((l, i) => ok(sum[i] === khoa.total_minutes[l], `khóa 5 buổi ${l}: ${sum[i]} phút, cần ${khoa.total_minutes[l]}`));
  for (const r of repos.values()) ok(/^[0-9a-f]{40}$/.test(r.ref), `${r.id}: phải ghim commit đủ 40 ký tự`);
  ok(yml('rubrics/learner-score.yml').criteria.reduce((s, c) => s + c.weight, 0) === 100, 'trọng số rubric khác 100');

  const got = computeF001(text('cases/AN-VIET/fixtures/F-001.csv'));
  const { id, ...want } = yml('cases/AN-VIET/answers/F-001.yml');
  for (const k of new Set([...Object.keys(got), ...Object.keys(want)])) ok(got[k] === want[k], `${id} ${k}: tính ${got[k]}, đáp án ${want[k]}`);
  ok(got.total_assets === got.equity, 'F-001: tài sản khác nguồn vốn');
  const ans = (n) => yml(`cases/AN-VIET/answers/${n}.yml`).expected, ev = (n) => yml(`cases/AN-VIET/fixtures/${n}.yml`).event;
  const unit = 100000, price = 150000;
  const eq = (n, o) => { for (const [k, v] of Object.entries(o)) ok(ans(n)[k] === v, `${n} ${k}: tính ${v}, đáp án ${ans(n)[k]}`); };
  eq('F-002', { accepted_transactions: 1, revenue: got.revenue, cogs: got.cogs });
  const miss = ev('F-003').counted - got.stock_quantity;
  eq('F-003', { difference_quantity: miss, difference_value: miss * unit });
  const q = ev('F-004').quantity;
  eq('F-004', { revenue: got.revenue - q * price, cogs: got.cogs - q * unit, gross_profit: got.gross_profit - q * (price - unit), stock_value: got.stock_value + q * unit, receivable: got.receivable - q * price, cash: got.cash });
  eq('F-005', { receivable: got.receivable, cash: got.cash });
  const o6 = ev('F-006'), o7 = ev('F-007'), o10 = ev('F-010');
  eq('F-006', { exception_quantity: o6.invoiced - o6.received, received_recorded: o6.received });
  eq('F-007', { difference: o7.counted_cash - o7.expected_cash });
  eq('F-009', { stock_quantity: got.stock_quantity, receivable: got.receivable, cash: got.cash });
  eq('F-010', { source_change: -o10.sent, destination_change: o10.received, under_verification: o10.sent - o10.received });

  for (const f of ['README.md', 'AGENTS.md', 'CANON/VISION.md', 'CANON/MASTER-BRIEF.md', 'website/public-copy.md']) ok(text(f).includes(VISION), `${f}: thiếu câu tầm nhìn nguyên văn`);
  for (const f of files) {
    if (!/\.(md|ya?ml|csv|json|mjs)$|^LICENSE$/.test(f)) continue;
    const body = text(f);
    ok(!SECRET.test(body), `${f}: có chuỗi giống khóa bí mật`);
    if (!f.endsWith('.md')) continue;
    for (const [, href] of body.replace(/~~~[\s\S]*?~~~|```[\s\S]*?```/g, '').matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(href)) continue;
      ok(existsSync(resolve(root, dirname(f), decodeURI(href.split('#')[0]))), `${f}: liên kết hỏng ${href}`);
    }
  }
  return { errors, summary: `${index.volumes.length} volume, ${chapters.length} chapter, ${labs.size} Small Win, ${all / 60} giờ, kỹ thuật ${share}%` };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, summary } = validate(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
  errors.forEach((e) => console.error('LỖI ' + e));
  console.log(errors.length ? `${errors.length} lỗi` : `Đạt: ${summary}`);
  process.exitCode = errors.length ? 1 : 0;
}
