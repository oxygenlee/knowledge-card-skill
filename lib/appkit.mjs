/**
 * 应用层卡片脚手架 —— 共享卡壳 + SVG 小工具
 * 与 lib/page.mjs 的区别：同时挂 card.css 和 app-layer.css（共享组件）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** 颜色档：B 靛蓝 / T 青 / A 琥珀 / R 玫红 / M 中性 */
export const C = {
  B: ['var(--brand)', 'var(--brand-ink)'],
  T: ['var(--teal)', 'var(--teal-ink)'],
  A: ['var(--amber)', 'var(--amber-ink)'],
  R: ['var(--rose)', 'var(--rose-ink)'],
  M: ['var(--muted)', 'var(--muted)'],
};
export const ink = (c = 'B') => C[c][1];

const grads = ['B', 'T', 'A', 'R', 'M'].map((c) =>
  `<linearGradient id="g${c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[c][0]}" stop-opacity=".17"/><stop offset="1" stop-color="${C[c][0]}" stop-opacity=".05"/></linearGradient>`).join('');
const marks = ['B', 'T', 'A', 'R', 'M'].map((c) =>
  `<marker id="arw${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:${C[c][0]}"/></marker>`).join('');

export const DEFS = `<defs><linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".05"/><stop offset="1" stop-color="var(--brand)" stop-opacity=".015"/></linearGradient>${grads}${marks}</defs>`;

/** 面板底框：x=20 y=20 W-40 H-40 */
export const P = (W, H) => `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="16" style="fill:url(#gP);stroke:var(--line);stroke-width:1.4"/>`;

/** 圆角格子 */
export const BX = (x, y, w, h, o = {}) => {
  const c = o.c || 'B';
  const fill = o.flat ? 'none' : `url(#g${c})`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 10}" style="fill:${fill};stroke:${o.st || C[c][0]};stroke-width:${o.sw ?? 1.4}${o.dash ? `;stroke-dasharray:${o.dash}` : ''}${o.op ? `;opacity:${o.op}` : ''}"/>`;
};

/** 文本（一律走 style=，避免被 CSS 属性覆盖） */
export const TX = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'start'}" style="font-family:${o.mono ? 'var(--mono)' : 'var(--font)'};font-size:${o.size || 14}px;font-weight:${o.w || 800};fill:${o.fill || 'var(--ink)'}${o.ls ? `;letter-spacing:${o.ls}` : ''}">${esc(s)}</text>`;

/** 格子 + 居中主文 + 可选副文 */
export const B2 = (x, y, w, h, t, d = '', o = {}) => {
  const cy = y + h / 2;
  const half = w / 2;
  let s = BX(x, y, w, h, o);
  s += TX(x + half, cy + (d ? -2 : 6), t, { anchor: 'middle', size: o.ts || 16, w: 900, fill: o.tc || ink(o.c) });
  if (d) s += TX(x + half, cy + 17, d, { anchor: 'middle', size: o.ds || 13, w: 600, fill: 'var(--ink-2)' });
  return s;
};

/** 圆节点 */
export const ND = (cx, cy, r, label, o = {}) => {
  const c = o.c || 'B';
  return `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:url(#g${c});stroke:${C[c][0]};stroke-width:${o.sw ?? 1.6}"/>`
    + TX(cx, cy + 5.5, label, { anchor: 'middle', size: o.size || 15, w: 900, fill: ink(c) });
};

/** 箭头 */
export const AR = (x1, y1, x2, y2, o = {}) => {
  const c = o.c || 'M';
  const d = o.dash ? `;stroke-dasharray:${o.dash}` : '';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${C[c][0]};stroke-width:${o.sw ?? 1.8};stroke-linecap:round${d}" marker-end="url(#arw${c})"/>`;
};

/** 折线箭头：给点位数组 */
export const PL = (pts, o = {}) => {
  const c = o.c || 'M';
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  return `<path d="${d}" style="fill:none;stroke:${C[c][0]};stroke-width:${o.sw ?? 1.8}${o.dash ? `;stroke-dasharray:${o.dash}` : ''}" marker-end="url(#arw${c})"/>`;
};

/** 细分割线 */
export const HR = (x1, y, x2, o = {}) => `<path d="M ${x1} ${y} H ${x2}" style="fill:none;stroke:${o.c ? C[o.c][0] : 'var(--line-strong)'};stroke-width:${o.sw ?? 1.2}${o.dash ? `;stroke-dasharray:${o.dash}` : ''}"/>`;

/** 包一个 svg */
export const SVG = (W, H, body) => `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" style="display:block;overflow:visible">${DEFS}${body}</svg>`;

/** 32×32 线性图标，无人写死坐标（全部按 ox/oy 偏移，方便躲开边缘检查） */
const P32 = (d) => `<path d="${d}"/>`;
export const ICONS = {
  globe: (x, y) => `<circle cx="${x + 16}" cy="${y + 16}" r="11"/>`
    + P32(`M${x + 5} ${y + 16}H${x + 27}M${x + 16} ${y + 5}c5.5 6 5.5 16 0 22M${x + 16} ${y + 5}c-5.5 6 -5.5 16 0 22`),
  swap: (x, y) => P32(`M${x + 11} ${y + 27}V${y + 5}M${x + 11} ${y + 5}L${x + 6} ${y + 10}M${x + 11} ${y + 5}L${x + 16} ${y + 10}M${x + 21} ${y + 5}V${y + 27}M${x + 21} ${y + 27}L${x + 16} ${y + 22}M${x + 21} ${y + 27}L${x + 26} ${y + 22}`),
  mail: (x, y) => `<rect x="${x + 4}" y="${y + 8}" width="24" height="16" rx="3"/>` + P32(`M${x + 4.5} ${y + 10}L${x + 16} ${y + 19}L${x + 27.5} ${y + 10}`),
  inbox: (x, y) => P32(`M${x + 5} ${y + 14}H${x + 27}V${y + 24}a2 2 0 0 1 -2 2H${x + 7}a2 2 0 0 1 -2 -2zM${x + 16} ${y + 4}V${y + 12}M${x + 11.5} ${y + 8.5}L${x + 16} ${y + 13}L${x + 20.5} ${y + 8.5}`),
  list2: (x, y) => `<rect x="${x + 5}" y="${y + 6}" width="22" height="8" rx="2.5"/><rect x="${x + 5}" y="${y + 19}" width="22" height="8" rx="2.5"/>`,
  win: (x, y) => `<rect x="${x + 4}" y="${y + 6}" width="24" height="20" rx="3"/>` + P32(`M${x + 4} ${y + 12.5}H${x + 28}`),
  lock: (x, y) => `<rect x="${x + 7}" y="${y + 14}" width="18" height="13" rx="3"/>` + P32(`M${x + 11} ${y + 14}v-4a5 5 0 0 1 10 0v4`),
  plug: (x, y) => `<circle cx="${x + 16}" cy="${y + 16}" r="6"/>` + P32(`M${x + 16} ${y + 3}v7M${x + 16} ${y + 22}v7M${x + 3} ${y + 16}h7M${x + 22} ${y + 16}h7`),
  disk: (x, y) => `<rect x="${x + 5}" y="${y + 5}" width="22" height="22" rx="3"/><rect x="${x + 10}" y="${y + 5}" width="12" height="9"/>` + P32(`M${x + 9} ${y + 22}H${x + 23}`),
};
export const IC = (name, x, y, c = 'B') => `<g style="fill:none;stroke:${C[c][0]};stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round">${ICONS[name](x, y)}</g>`;

/** 整张卡 */
export function card(o = {}) {
  const pills = (o.pills || []).map((p) => {
    const [t, cls] = typeof p === 'string' ? [p, ''] : p;
    return `<span class="pill${cls ? ' ' + cls : ''}">${t}</span>`;
  }).join('\n      ');
  let strip = '';
  if (o.strip) {
    const [label, ...items] = o.strip;
    strip = `<div class="strip"><span class="label">${label}</span>`
      + items.map(([b, t]) => `<span class="item"><b>${b}</b>${t}</span>`).join('<span class="sep"></span>')
      + `</div>`;
  }
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>${esc(o.title)}</title>
<link rel="stylesheet" href="../assets/card.css">
<link rel="stylesheet" href="../assets/app-layer.css">
${o.style ? `<style>\n${o.style.trim()}\n</style>\n` : ''}</head>
<body>
<div class="canvas core">

  <div class="head">
    <div class="pill-row">
      ${pills}
    </div>
    <h1 class="title">${o.title}</h1>
    <p class="subtitle">${o.sub}</p>
  </div>

  ${strip}

${o.body}

  <div class="foot">
    <span>计算机网络 · 应用层 · ${o.foot || ''}</span>
    <span class="brandmark">CORE KNOWLEDGE CARD</span>
  </div>

</div>
</body>
</html>
`;
}

export function save(file, html) {
  const abs = path.isAbsolute(file) ? file : path.resolve(REPO_ROOT, file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, html, 'utf8');
  return abs;
}

/** 图块：svg + 图注 */
export const FIG = (svg, cap) => `<div class="figure">\n${svg}\n    <div class="figcap">${cap}</div>\n  </div>`;
