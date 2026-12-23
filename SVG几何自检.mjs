
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
function loadPlaywright() {
  for (const name of ['playwright-core', 'playwright']) {
    try { return require(name); } catch {}
  }
  return null;
}
const pw = loadPlaywright();
if (!pw) { console.error('找不到 playwright-core。请先运行：npm install'); process.exit(1); }
if (process.argv.length < 3) { console.error('用法：node SVG几何自检.mjs <卡片.html> [...]'); process.exit(2); }
const { chromium } = pw;
let browser = null;
for (const channel of [...new Set([process.env.CARD_BROWSER, 'msedge', 'chrome'].filter(Boolean))]) {
  try { browser = await chromium.launch({ channel, headless: true }); break; } catch {}
}
if (!browser) {
  try { browser = await chromium.launch({ headless: true }); }
  catch { console.error('没有找到可用浏览器。请安装 Edge/Chrome，或运行 npx playwright install chromium'); process.exit(1); }
}
for (const f of process.argv.slice(2)) {
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 1000 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(f).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(200);
  const rep = await page.evaluate(() => {
    const out = [];
    for (const svg of document.querySelectorAll('svg')) {
      const vb = svg.viewBox.baseVal;
      const rects = [...svg.querySelectorAll('rect')].map(r => { const b = r.getBBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
      const texts = [...svg.querySelectorAll('text')].map(t => { const b = t.getBBox(); return { s: t.textContent.trim(), x: b.x, y: b.y, w: b.width, h: b.height }; });
      const iss = [];
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i], b = texts[j];
        const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        if (ox > 1 && oy > 1) iss.push('OVERLAP ' + a.s + ' / ' + b.s);
      }
      for (const t of texts) {
        if (t.x < -1 || t.y < -1 || t.x + t.w > vb.width + 1 || t.y + t.h > vb.height + 1) iss.push('OUT ' + t.s);
        for (const r of rects) {
          if (r.w > 900) continue;
          const inside = t.x >= r.x && t.x + t.w <= r.x + r.w && t.y >= r.y && t.y + t.h <= r.y + r.h;
          const outside = t.x + t.w < r.x || t.x > r.x + r.w || t.y + t.h < r.y || t.y > r.y + r.h;
          if (!inside && !outside) iss.push('PRESS ' + t.s);
          else if (inside) {
            const pad = Math.min(t.x - r.x, r.x + r.w - (t.x + t.w), t.y - r.y, r.y + r.h - (t.y + t.h));
            if (pad < 5) iss.push('TIGHT ' + t.s + ' ' + Math.round(pad));
          }
        }
      }
      out.push({ vb: vb.width + 'x' + vb.height, n: texts.length, iss });
    }
    return out;
  });
  console.log('### ' + f.split(/[\\/]/).pop());
  for (const s of rep) { console.log('  ' + s.vb + ' 文本' + s.n + (s.iss.length ? '' : '  ✓')); for (const i of s.iss) console.log('    ✗ ' + i); }
  await ctx.close();
}
await browser.close();
