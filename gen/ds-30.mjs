import { page, save } from '../lib/page.mjs';
import { T, R, C, L, arrow, svg } from '../lib/svg.mjs';

// 卡 30 外部排序与多路平衡归并 —— 流程/时间轴：生成段 → 多路归并 → 输出
// 两条泳道对照 2 路(3 趟/128 次 I/O) 与 4 路(2 趟/96 次 I/O)，数字取教材 8.7.2 算例
const W = 1040, H = 400;
const g = [];
g.push(R(20, 20, 1000, 360, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const H_COL = [
  { x: 366, t: '初始 8 段' }, { x: 581, t: '并成 4 段' }, { x: 780, t: '并成 2 段' }, { x: 940, t: '有序文件' },
];
for (const c of H_COL) g.push(T(c.x, 78, c.t, { size: 14, weight: 900, anchor: 'middle', fill: 'var(--ink-2)' }));

// 泳道一：2 路，8 → 4 → 2 → 1，3 趟
const Y1 = 104, Y2 = 234, CH = 34;
const teal = { fill: 'color-mix(in srgb, var(--teal) 15%, var(--surface))', stroke: 'var(--teal)' };
const brand1 = { fill: 'color-mix(in srgb, var(--brand) 10%, var(--surface))', stroke: 'var(--brand)' };
const brand2 = { fill: 'color-mix(in srgb, var(--brand) 18%, var(--surface))', stroke: 'var(--brand)' };
const amberS = { fill: 'color-mix(in srgb, var(--amber) 20%, var(--surface))', stroke: 'var(--amber)' };

const bar = (x0, y, n, cw, gap, style, rx) => {
  for (let i = 0; i < n; i++) {
    g.push(R(x0 + i * (cw + gap), y, cw, CH, { ...style, sw: 1.4, rx }));
  }
};
// 初始 8 段（两条泳道共用图形）
bar(280, Y1, 8, 18, 4, teal, 3);
bar(280, Y2, 8, 18, 4, teal, 3);
// 2 路：第 1 趟 4 段、第 2 趟 2 段、第 3 趟 1 段
bar(500, Y1, 4, 36, 6, brand1, 6);
bar(700, Y1, 2, 76, 8, brand2, 8);
g.push(R(890, Y1, 100, CH, { ...amberS, sw: 1.8, rx: 8 }));
// 4 路：第 1 趟就只剩 2 段、第 2 趟 1 段
bar(700, Y2, 2, 76, 8, brand2, 8);
g.push(R(890, Y2, 100, CH, { ...amberS, sw: 1.8, rx: 8 }));

// 箭头：每趟的段数收敛
g.push(arrow(456, Y1 + 17, 496, Y1 + 17, { stroke: 'var(--ink-2)', sw: 2 }));
g.push(arrow(666, Y1 + 17, 696, Y1 + 17, { stroke: 'var(--ink-2)', sw: 2 }));
g.push(arrow(864, Y1 + 17, 886, Y1 + 17, { stroke: 'var(--ink-2)', sw: 2 }));
g.push(arrow(456, Y2 + 17, 696, Y2 + 17, { stroke: 'var(--ink-2)', sw: 2 }));
g.push(arrow(864, Y2 + 17, 886, Y2 + 17, { stroke: 'var(--ink-2)', sw: 2 }));

g.push(T(44, Y1 + 22, '2 路 · 3 趟 · 共 128 次', { size: 14, weight: 900, fill: 'var(--brand-ink)' }));
g.push(T(44, Y2 + 22, '4 路 · 2 趟 · 共 96 次', { size: 14, weight: 900, fill: 'var(--amber-ink)' }));
g.push(T(520, 340, '同一个文件、同样 16 块：每过一趟，16 块各读一次写一次，所以趟数就是 I/O 的命门', { size: 13.5, weight: 800, anchor: 'middle', fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.7 外部排序</span>',
  '  </div>',
  '  <h1 class="title">外部排序：少一趟，就少读一遍全表</h1>',
  '  <p class="subtitle">加路数、减段数，都在砍趟数；一趟 = 全表读写一遍</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>16</b>块</span><span class="sep"></span><span class="item"><b>32</b>次 I/O / 趟</span><span class="sep"></span><span class="item"><b>128 → 96</b>次总账</span></div>',
  '',
  '<div class="sec">① 同一份 8 段数据：2 路要 3 趟，4 路只要 2 趟</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">横轴是段数收敛，一条泳道就是一种归并路数；格子变宽就是几个段并成了一段，走得更远就是多走了一趟。教材算例：2000 个记录、每块 125 个，共 16 块，每趟 16 读 + 16 写 = 32 次 I/O；2 路 3 趟 → 32×3+32 = 128 次，4 路 2 趟 → 32×2+32 = 96 次。</div></div>',
  '',
  '<div class="sec t">② 七个要点</div>',
  '<div class="kvs">',
  '  <div class="k">总时间三段</div><div class="v"><span class="fm">外部排序总时间 = 内部排序时间 + 外存读/写时间 + 内部归并时间</span>。外存读写的机械动作远慢于内存运算，后两项几乎可以忽略，所以时间代价主要看 <b>I/O 次数</b></div>',
  '  <div class="k">两个阶段</div><div class="v">① <b>生成初始归并段</b>：按内存缓冲区大小把文件切成若干子文件，依次读入内存用内部排序排好再写回外存，得到一批有序的初始归并段（也叫<b>顺串</b>）；② <b>多路归并</b>：每趟把 k 个有序段并成 1 个，段数逐步减到 1</div>',
  '  <div class="k">三块缓冲区</div><div class="v">内存工作区划成 <b>2 个输入缓冲区 + 1 个输出缓冲区</b>（这是 2 路归并的画法；k 路归并就是 k 个输入 + 1 个输出）。输入缓冲取空就从对应段再读一块，输出缓冲写满就写回外存</div>',
  '  <div class="k">r 怎么来</div><div class="v">r = ⌈N/w⌉：<b>N</b> = 记录总数，<b>w</b> = 内存工作区能装几个记录。教材算例里 2000 个记录、每次能排 250 条 → <b>8 个初始归并段</b></div>',
  '  <div class="k">S 怎么算</div><div class="v">r 段做 k 路归并（<b>k</b> = 归并路数）：第 1 趟并成 ⌈r/k⌉ 段，之后每趟并成 ⌈m/k⌉ 段，直到剩 1 段；树高 − 1 = <span class="fm">S = ⌈log_k r⌉</span></div>',
  '  <div class="k">一趟几个 I/O</div><div class="v">读/写以<b>磁盘块</b>为单位。教材算例 2000 ÷ 125 = <b>16 块</b>，每趟归并要 16 次读 + 16 次写 = <b>32 次 I/O</b>；生成初始归并段那一趟也花 32 次，所以总账 = 32×S + 32</div>',
  '  <div class="k">k 越大越好吗</div><div class="v">不。从 k 个元素里选最小要找 <b>k−1</b> 次，一趟 n 个元素共 (n−1)(k−1) 次比较，S 趟下来 ≈ (k−1)⌈log_k r⌉·(n−1)，随 k 增大而涨，<b>内部归并时间会吃掉省下的 I/O</b>；另一条代价是输入缓冲区变多、每个变小。这正是败者树存在的理由：选最小只要 ⌈log₂k⌉ 次，总比较次数与 k 无关</div>',
  '</div>',
  '',
  '<div class="sec a">③ 这笔 I/O 账，一条一条对</div>',
  '<div class="cmp">',
  '  <div class="hh">对账</div><div class="hh t">2 路归并</div><div class="hh a">4 路归并</div>',
  '  <div>磁盘块数</div><div>2000 ÷ 125 = <b>16 块</b></div><div>同样 16 块，跟 k 无关</div>',
  '  <div>每趟 I/O</div><div>16 读 + 16 写 = <b>32 次</b></div><div>同样 32 次，全表过一遍就要这么多</div>',
  '  <div>归并趟数</div><div>⌈log₂8⌉ = <b>3 趟</b></div><div>⌈log₄8⌉ = <b>2 趟</b></div>',
  '  <div>总 I/O</div><div>32×3 + 32 = <b>128 次</b></div><div>32×2 + 32 = <b>96 次</b></div>',
  '</div>',
  '',
  '<div class="sec r">④ 省 I/O 的三条路</div>',
  '<div class="cols3">',
  '  <div class="px p2"><div class="bhead"><i>加大归并路数 k</i><b>要配败者树</b></div><span>趟数按 ⌈log_k r⌉ 掉，但选最小的 k−1 次比较会抵消收益；换上败者树把每次选择压到 ⌈log₂k⌉，加大 k 才真的划算。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>减小初始段数 r</i><b>置换-选择</b></div><span>靠数据分布把段拉长，段长平均能到原来的 2 倍，r 掉到近一半，趟数跟着少一层。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>排好归并次序</i><b>最佳归并树</b></div><span>段长不等时先并短的、后并长的，WPL 最小，总 I/O 才最小。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 外部排序与多路平衡归并</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-30-external-merge-sort.html', page({
  title: '核心知识点 · 外部排序与多路平衡归并',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-30-external-merge-sort.html');
