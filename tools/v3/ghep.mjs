// Ghép các ảnh của một thư mục thành một tờ để rà mắt: node tools/v3/ghep.mjs <thư mục> <tệp ra.png>
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
const [d, ra] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1840, height: 600 } });
await p.setContent(`<body style="margin:0;font:18px sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:10px">${readdirSync(d).filter((f) => f.endsWith('.png')).sort().map((f) => `<div>${f}<img style="width:100%" src="data:image/png;base64,${readFileSync(join(d, f)).toString('base64')}"></div>`).join('')}`);
await p.waitForTimeout(400); await p.screenshot({ path: resolve(ra), fullPage: true }); await b.close();
