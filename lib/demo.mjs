/**
 * lib 自检：用 lib 生成一张最小的卡，验证脚手架确实能用。
 * 运行：node lib/demo.mjs
 */
import { page, save } from './page.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { T, R, C, L, arrow, svg, palette } from './svg.mjs';

const W = 620, H = 200;
const g = [
  // 两个节点
  R(40, 60, 180, 70, { fill: palette.teal.fill, stroke: palette.teal.stroke, rx: 12 }),
  T(130, 92, '物理层', { size: 16, weight: 900, anchor: 'middle' }),
  T(130, 112, 'bit', { size: 12, anchor: 'middle', mono: true, fill: 'var(--ink-2)' }),

  R(400, 60, 180, 70, { fill: palette.amber.fill, stroke: palette.amber.stroke, rx: 12 }),
  T(490, 92, '数据链路层', { size: 16, weight: 900, anchor: 'middle' }),
  T(490, 112, 'frame', { size: 12, anchor: 'middle', mono: true, fill: 'var(--ink-2)' }),

  // 连接箭头
  arrow(228, 95, 392, 95, { stroke: 'var(--ink)', sw: 1.8 }),
  T(310, 86, '封装', { size: 12, anchor: 'middle', fill: 'var(--ink-2)' }),

  // 底部小注
  T(40, 172, 'lib 自检 · 字号/颜色/箭头/圆角全部走主题变量',
    { size: 12, fill: 'var(--muted)' }),
].join('\n');

const html = page({
  title: 'lib 自检',
  style: `.block{padding:18px 20px}`,
  body: `<section class="block">${svg(W, H, g)}</section>`,
});

const HERE = path.dirname(fileURLToPath(import.meta.url));
const out = save(path.join(HERE, '..', 'cards', '_libdemo.html'), html);
console.log('written:', out);
console.log('bytes:', html.length);
