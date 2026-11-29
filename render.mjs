// render.mjs — render poster.html to entry.png (1024x1024) with headless Chromium.
// Also reports layout problems (page overflow, clipped cards, clipped briefs)
// so the poster can be revised until everything fits legibly.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { statSync } from 'node:fs';

const here = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(here, 'poster.html');
const outPath = join(here, 'entry.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });

const problems = await page.evaluate(() => {
  const out = [];
  const doc = document.documentElement;
  if (doc.scrollHeight > 1024) out.push(`page scrollHeight ${doc.scrollHeight} > 1024`);
  const pg = document.querySelector('.page');
  if (pg && pg.scrollHeight > pg.clientHeight) out.push(`.page overflow: ${pg.scrollHeight} vs ${pg.clientHeight}`);
  document.querySelectorAll('.card').forEach((c, i) => {
    if (c.scrollHeight > c.clientHeight + 1) out.push(`card ${i + 1} clipped: ${c.scrollHeight} vs ${c.clientHeight}`);
  });
  document.querySelectorAll('.briefs .b').forEach((b) => {
    if (b.scrollWidth > b.clientWidth + 1) out.push(`brief clipped: "${b.textContent.slice(0, 42)}..." ${b.scrollWidth} vs ${b.clientWidth}`);
  });
  document.querySelectorAll('.timeline, .strap, .datecheck, .footer').forEach((el) => {
    if (el.scrollHeight > el.clientHeight + 6) out.push(`block overflow: .${el.className} ${el.scrollHeight} vs ${el.clientHeight}`);
  });
  return out;
});

await page.screenshot({ path: outPath });
await browser.close();

if (problems.length) {
  console.log('LAYOUT PROBLEMS:');
  for (const p of problems) console.log(' - ' + p);
} else {
  console.log('layout OK: everything fits inside 1024x1024');
}
console.log(`wrote ${outPath} (${statSync(outPath).size} bytes)`);
