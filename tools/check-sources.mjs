// Cần mạng: kiểm mọi đường dẫn nguồn có tồn tại tại commit đã ghim.
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from './validate.mjs';

const { yml, chapters } = load(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
const repos = new Map(yml('sources/repo-registry.yml').repositories.map((r) => [r.id, r]));
const urls = [...new Set(chapters.flatMap((c) => c.meta.sources.map((s) => {
  const r = repos.get(s.repo_id);
  return `${r.url.replace('https://github.com', 'https://raw.githubusercontent.com')}/${r.ref}/${s.path}`;
})))];
const queue = [...urls];
const bad = [];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let u = queue.shift(); u; u = queue.shift()) {
    try {
      const res = await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(15000) });
      if (!res.ok) bad.push(`${res.status} ${u}`);
    } catch (e) { bad.push(`${e.message} ${u}`); }
  }
}));
bad.forEach((b) => console.error('LỖI ' + b));
console.log(`${urls.length - bad.length}/${urls.length} nguồn truy cập được`);
process.exitCode = bad.length ? 1 : 0;
