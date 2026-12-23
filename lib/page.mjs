/**
 * 卡片文档外壳 —— 统一 <head>/<body> 骨架，禁止每个脚本再手写一遍。
 *
 * 用法：
 *   import { page, save } from '../lib/page.mjs';
 *   save('cards/net-encap.html', page({
 *     title: '核心知识点 · 数据封装',
 *     style: `.sec{font-size:16px}`,      // 只写这张卡独有的覆盖样式
 *     body:  '<section class="block">…</section>',
 *   }));
 *
 * 省下的就是每次都要重敲的 DOCTYPE / meta / link / canvas 包装。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * @param {object} o
 * @param {string} o.title  卡片标题（进 <title>）
 * @param {string} [o.body] canvas 内的 HTML
 * @param {string} [o.style] 仅这张卡独有的 CSS 覆盖
 * @param {string} [o.canvasClass] 追加到 .canvas 的类名
 * @param {string} [o.cssHref] 默认 '../assets/card.css'
 * @param {string} [o.lang] 默认 zh-CN
 * @param {object} [o.attrs] 追加到 <html> 的属性
 */
export function page(o = {}) {
  const title = o.title || '核心知识点';
  // cssHref 支持字符串或数组：章节卡要同时挂 card.css + 章节 css（如 ds.css）
  const cssHrefs = [].concat(o.cssHref ?? '../assets/card.css');
  const links = cssHrefs.map(h => '<link rel="stylesheet" href="' + h + '">').join('\n');
  const style = (o.style || '').trim();
  const cls = ['canvas', o.canvasClass || ''].filter(Boolean).join(' ');
  const htmlAttrs = Object.entries(o.attrs || {})
    .map(([k, v]) => ` ${k}="${String(v).replace(/"/g, '&quot;')}"`).join('');
  return `<!DOCTYPE html>
<html lang="${o.lang || 'zh-CN'}"${htmlAttrs}>
<head>
<meta charset="UTF-8">
<title>${title.replace(/</g, '&lt;')}</title>
${links}
${style ? `<style>\n${style}\n</style>\n` : ''}</head>
<body>
<div class="${cls}">
${o.body || ''}
</div>
</body>
</html>
`;
}

/** 写盘，自动建目录，返回绝对路径 */
export function save(file, html) {
  const abs = path.isAbsolute(file) ? file : path.resolve(REPO_ROOT, file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, html, 'utf8');
  return abs;
}
