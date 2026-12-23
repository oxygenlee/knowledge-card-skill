#!/usr/bin/env node
/**
 * 知识卡片 → PNG 渲染器 v1.1
 * 用法: node render.mjs <卡片.html> [输出.png] [--theme 名字] [--width 1180] [--scale 2]
 *   --theme  挂上 assets/themes/<名字>.css（paper-minimal | swiss-grid | japanese-minimal | midcentury）
 */
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);

// 优先用本目录 npm install 出来的 playwright-core；已有 playwright 的环境也能直接用。
function loadPlaywright() {
  for (const name of ['playwright-core', 'playwright']) {
    try { return require(name); } catch {}
  }
  return null;
}
const pw = loadPlaywright();
if (!pw) {
  console.error('找不到 playwright-core。请先在本技能目录运行：npm install');
  process.exit(1);
}
const { chromium } = pw;

const argv = process.argv.slice(2);
const getFlag = (n, d) => { const i = argv.indexOf('--' + n); return i >= 0 ? argv[i + 1] : d; };
const positional = argv.filter((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));

if (!positional[0]) { console.error('用法: node render.mjs <卡片.html> [输出.png] [--theme 名字] [--width 1180] [--scale 2]'); process.exit(1); }

const input = path.resolve(positional[0]);
const out = path.resolve(positional[1] || input.replace(/\.html?$/i, '') + '.png');
const width = parseInt(getFlag('width', '1180'), 10);
const scale = parseFloat(getFlag('scale', '2'));
const theme = getFlag('theme', null);

if (!fs.existsSync(input)) { console.error('找不到文件: ' + input); process.exit(1); }
fs.mkdirSync(path.dirname(out), { recursive: true });

let themePath = null;
if (theme) {
  themePath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets', 'themes', theme + '.css');
  if (!fs.existsSync(themePath)) {
    console.error('找不到主题: ' + theme + '  (可选: ' + fs.readdirSync(path.join(path.dirname(themePath), '..', 'themes')).filter(f => f.endsWith('.css')).map(f => f.replace('.css','')).join(' | ') + ')');
    process.exit(1);
  }
}

// Windows 默认用系统 Edge；macOS/Linux 可用 CARD_BROWSER=chrome 指定浏览器。
// 都找不到时再退回 Playwright 自带的 Chromium（需要 npx playwright install chromium）。
let browser = null;
const channels = [...new Set([process.env.CARD_BROWSER, 'msedge', 'chrome'].filter(Boolean))];
for (const channel of channels) {
  try {
    browser = await chromium.launch({ channel, headless: true });
    console.log('浏览器: ' + channel);
    break;
  } catch (e) {
    console.error('浏览器启动失败 (' + channel + '): ' + String(e.message || e).split('\n')[0]);
  }
}
if (!browser) {
  try {
    browser = await chromium.launch({ headless: true });
    console.log('浏览器: Playwright 自带 Chromium');
  } catch (e) {
    console.error('没有找到可用浏览器。请安装 Edge/Chrome，或运行 npx playwright install chromium');
    process.exit(1);
  }
}
const ctx = await browser.newContext({ viewport: { width, height: 1000 }, deviceScaleFactor: scale });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.goto(pathToFileURL(input).href, { waitUntil: 'load' });
if (themePath) await page.addStyleTag({ url: pathToFileURL(themePath).href });
await page.evaluate(() => document.fonts && document.fonts.ready);
await page.waitForTimeout(350);

const report = await page.evaluate(() => {
  const bad = [];
  const root = document.querySelector('.canvas') || document.body;
  const rb = root.getBoundingClientRect();
  for (const el of document.querySelectorAll('.canvas *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cls = (el.className && typeof el.className === 'string') ? el.className.split(' ')[0] : el.tagName.toLowerCase();
    if (r.right > rb.right + 1) bad.push({ el: cls, why: '超出右边界', over: Math.round(r.right - rb.right) });
    if (r.left < rb.left - 1) bad.push({ el: cls, why: '超出左边界', over: Math.round(rb.left - r.left) });
    // SVG 子元素没有 CSS 意义上的可滚动溢出（clientWidth/scrollWidth 对旋转文字尤其不可靠），跳过
    if (!el.ownerSVGElement && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== 'auto') {
      bad.push({ el: cls, why: '内容横向溢出', over: el.scrollWidth - el.clientWidth });
    }
  }
  // 颜色有效性：color-mix 不受支持时元素会变透明，必须拦下
  const probe = document.querySelector('.essence') || document.querySelector('.block');
  const bg = probe ? getComputedStyle(probe).backgroundColor : '';
  const transparentish = /rgba\(0, 0, 0, 0\)|^transparent$/.test(bg);
  return {
    bad: bad.slice(0, 20),
    colorMixOK: CSS.supports('color', 'color-mix(in srgb, red 50%, transparent)'),
    probeBg: bg,
    transparentish,
  };
});

const h = await page.evaluate(() => (document.querySelector('.canvas') || document.body).getBoundingClientRect().height);
await page.setViewportSize({ width, height: Math.ceil(h) + 20 });
await page.waitForTimeout(150);
await page.screenshot({ path: out, fullPage: true });
await browser.close();

const stat = fs.statSync(out);
console.log('OK  ' + out);
console.log('主题: ' + (theme || '默认'));
console.log('尺寸: ' + width + ' x ' + Math.round(h) + '  CSS px   (实际像素 x' + scale + ' = ' + (width*scale) + ' x ' + Math.round(h*scale) + ')');
console.log('体积: ' + (stat.size/1024).toFixed(1) + ' KB');
let warn = false;
if (!report.colorMixOK) { console.log('⚠ 浏览器不支持 color-mix()，主题色会失效'); warn = true; }
if (report.transparentish && !theme) { /* 默认主题下 essence 是半透明叠加，正常 */ }
if (report.bad.length) { warn = true; console.log('⚠ 版式体检发现问题:'); for (const b of report.bad) console.log('   - ' + b.el + ' ' + b.why + ' ' + b.over + 'px'); }
if (errors.length) { console.log('⚠ 页面 JS 报错: ' + errors.slice(0,3).join(' | ')); }
if (!warn) console.log('版式体检: 通过（无溢出/无破版）');
