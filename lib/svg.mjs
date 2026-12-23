/**
 * 卡片生成用 SVG 脚手架 —— 所有制卡脚本都 import 这里，禁止再在脚本里重复声明。
 *
 * ⚠ 2026-11-27 修订：所有**上色 / 字号 / 字重**一律写进 style=""，不再用表现属性。
 *   原因：.figure text{font-size:16px;fill:var(--ink)} 这类 CSS 规则会静默盖掉表现属性，
 *   导致 T() 的 size / fill 全部失效（曾让 10 张卡的文字全变成 16px 靛黑）。
 *   x / y / text-anchor / stroke-dasharray / marker-* 仍用属性（自检脚本按属性读）。
 *
 * 用法：
 *   import { T, R, C, L, path, arrow, svg, palette, MONO, FONT } from '../lib/svg.mjs';
 *   const body = T(40, 60, '标题', { size: 22, weight: 900 }) + R(40, 80, 300, 2, { fill: 'var(--line)' });
 *   const svg  = svg(600, 320, body);
 */

export const MONO = "ui-monospace,Consolas,'Cascadia Mono',monospace";
export const FONT = "var(--font)";

/** 半透明底色 / 描边，来自主题变量 */
export const palette = {
  teal:  { fill: 'color-mix(in srgb, var(--teal) 15%, var(--surface))',  stroke: 'var(--teal)' },
  amber: { fill: 'color-mix(in srgb, var(--amber) 20%, var(--surface))', stroke: 'var(--amber)' },
  rose:  { fill: 'color-mix(in srgb, var(--rose) 16%, var(--surface))',  stroke: 'var(--rose)' },
  brand: { fill: 'color-mix(in srgb, var(--brand) 14%, var(--surface))', stroke: 'var(--brand)' },
  muted: { fill: 'color-mix(in srgb, var(--muted) 12%, var(--surface))', stroke: 'var(--muted)' },
};

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * 文本。o: {size,fill,weight,anchor,mono,op,letterSpacing}
 */
export function T(x, y, s, o = {}) {
  const size = o.size ?? 12;
  const fill = o.fill ?? 'var(--ink)';
  const weight = o.weight ?? 800;
  const anchor = o.anchor ?? 'start';
  const st = [
    `font-family:${o.mono ? MONO : FONT}`,
    `font-size:${size}px`,
    `font-weight:${weight}`,
    `fill:${fill}`,
  ];
  if (o.op != null) st.push(`opacity:${o.op}`);
  if (o.letterSpacing != null) st.push(`letter-spacing:${o.letterSpacing}`);
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" style="${st.join(';')}">${esc(s)}</text>`;
}

/** 矩形。o: {fill,stroke,sw,rx,dash,op} */
export function R(x, y, w, h, o = {}) {
  const st = [`fill:${o.fill ?? 'none'}`];
  if (o.stroke) st.push(`stroke:${o.stroke}`, `stroke-width:${o.sw ?? 1.2}`);
  if (o.op != null) st.push(`opacity:${o.op}`);
  const rx = o.rx != null ? ` rx="${o.rx}"` : '';
  const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx}${dash} style="${st.join(';')}"/>`;
}

/** 圆。o: {fill,stroke,sw} */
export function C(cx, cy, r, o = {}) {
  const st = [`fill:${o.fill ?? 'var(--surface)'}`];
  if (o.stroke) st.push(`stroke:${o.stroke}`, `stroke-width:${o.sw ?? 1.6}`);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" style="${st.join(';')}"/>`;
}

/** 直线。o: {stroke,sw,dash,op,cap} */
export function L(x1, y1, x2, y2, o = {}) {
  const color = o.stroke ?? 'var(--muted)';
  const st = [`stroke:${color}`, `stroke-width:${o.sw ?? 1.2}`, `color:${color}`];
  if (o.cap) st.push(`stroke-linecap:${o.cap}`);
  if (o.op != null) st.push(`opacity:${o.op}`);
  const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${dash} style="${st.join(';')}"/>`;
}

/** 折线 / 曲线，d 直接给路径字符串 */
export function path(d, o = {}) {
  const color = o.stroke ?? 'var(--muted)';
  const st = [`fill:${o.fill ?? 'none'}`, `stroke:${color}`, `stroke-width:${o.sw ?? 1.6}`, `color:${color}`];
  if (o.cap) st.push(`stroke-linecap:${o.cap}`, 'stroke-linejoin:round');
  const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
  const marker = o.arrow ? ' marker-end="url(#arw)"' : '';
  return `<path d="${d}"${dash} style="${st.join(';')}"${marker}/>`;
}

/** 箭头（直线 + 箭头头），依赖 svg() 注入的 marker */
export function arrow(x1, y1, x2, y2, o = {}) {
  return L(x1, y1, x2, y2, { ...o, cap: 'round' }).replace('/>', ' marker-end="url(#arw)"/>');
}

/** 包成一个 svg。defs 里默认注入箭头 marker，o.defs 可追加 */
export function svg(w, h, body, o = {}) {
  const defs = `<defs>
<marker id="arw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
<path d="M0,0 L10,5 L0,10 z" style="fill:currentColor"/>
</marker>${o.defs || ''}</defs>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" style="display:block;overflow:visible">${defs}${body}</svg>`;
}
