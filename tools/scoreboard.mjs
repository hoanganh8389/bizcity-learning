// Sinh governance/SCOREBOARD.md từ trạng thái các bài.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from './validate.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { index, chapters, readiness } = load(root);
const count = {};
for (const c of chapters) count[c.meta.readiness] = (count[c.meta.readiness] ?? 0) + 1;
const out = `# Bảng tiến độ

Tự sinh bằng \`npm run scoreboard\`; không sửa tay.

| Trạng thái | Số bài |
|---|---:|
${Object.entries(count).map(([k, n]) => `| ${k} | ${n} |`).join('\n')}
| **Tổng** | **${chapters.length}** |

Doanh nghiệp đạt bậc tự chủ TC0 đến TC4: chưa đo.

${index.volumes.map((v) => `## ${v.id} ${v.title}

| Small Win | Bài | Cách làm | Trạng thái | Bằng chứng | Đang vướng |
|---|---|---|---|---:|---|
${chapters.filter((c) => c.volume === v.id).map((c) => `| [${c.smallwin}](../smallwins/${c.smallwin}/README.md) | ${c.title} | ${c.meta.lab_mode} | ${c.meta.readiness} | ${readiness[c.smallwin].evidence.length} | ${readiness[c.smallwin].blocker ?? ''} |`).join('\n')}`).join('\n\n')}
`;
const file = join(root, 'governance/SCOREBOARD.md');
if (process.argv.includes('--write')) writeFileSync(file, out);
else if (readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== out) { console.error('SCOREBOARD.md cũ; chạy npm run scoreboard'); process.exitCode = 1; }
else console.log('SCOREBOARD.md khớp');
