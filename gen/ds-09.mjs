import { page, save } from '../lib/page.mjs';
import { T, R, C, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 430;
const PANEL = { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 };
const g = [];
g.push(R(20, 20, 1000, 390, PANEL));

// 左：递推来源 —— 根 + 两棵高度差 1 的子树
g.push(L(190, 150, 120, 225, { stroke: 'var(--line-strong)', sw: 1.6 }));
g.push(L(190, 150, 260, 225, { stroke: 'var(--line-strong)', sw: 1.6 }));
g.push(C(190, 150, 24, { fill: 'color-mix(in srgb, var(--brand) 18%, var(--surface))', stroke: 'var(--brand)', sw: 2.2 }));
g.push(T(190, 156, '根', { size: 15, weight: 900, anchor: 'middle', fill: 'var(--brand-ink)' }));
g.push(R(66, 225, 108, 78, { fill: 'color-mix(in srgb, var(--teal) 15%, var(--surface))', stroke: 'var(--teal)', sw: 1.8, rx: 10 }));
g.push(R(206, 225, 108, 78, { fill: 'color-mix(in srgb, var(--amber) 17%, var(--surface))', stroke: 'var(--amber)', sw: 1.8, rx: 10 }));
g.push(T(120, 272, 'T(h−1)', { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--teal-ink)' }));
g.push(T(260, 272, 'T(h−2)', { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--amber-ink)' }));
g.push(T(120, 340, '高 h−1', { size: 12.5, weight: 800, anchor: 'middle', fill: 'var(--muted)' }));
g.push(T(260, 340, '高 h−2', { size: 12.5, weight: 800, anchor: 'middle', fill: 'var(--muted)' }));

// 右：阶梯 —— 各层最少结点数
const STEPS = [
  { h: 1, n: 1, y: 353 }, { h: 2, n: 2, y: 336 }, { h: 3, n: 4, y: 302 },
  { h: 4, n: 7, y: 251 }, { h: 5, n: 12, y: 166 },
];
const SX = 430, SW = 100, BASE = 370;
STEPS.forEach((s, i) => {
  const x = SX + i * SW;
  const last = i === STEPS.length - 1;
  g.push(R(x, s.y, SW, BASE - s.y, {
    fill: last ? 'color-mix(in srgb, var(--amber) 24%, var(--surface))' : 'color-mix(in srgb, var(--brand) 15%, var(--surface))',
    stroke: last ? 'var(--amber)' : 'var(--brand)', sw: last ? 2.2 : 1.6,
  }));
});
STEPS.forEach((s, i) => {
  const cx = SX + i * SW + SW / 2;
  const last = i === STEPS.length - 1;
  g.push(T(cx, s.y - 10, String(s.n), { size: 17, weight: 900, anchor: 'middle', mono: true, fill: last ? 'var(--amber-ink)' : 'var(--brand-ink)' }));
  g.push(T(cx, 392, 'h=' + s.h, { size: 12.5, weight: 800, anchor: 'middle', mono: true, fill: 'var(--muted)' }));
});

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.3.2 平衡二叉树</span>',
  '  </div>',
  '  <h1 class="title">平衡二叉树：高度由最少结点数封顶</h1>',
  '  <p class="subtitle">最少结点数按「前两级相加再加根」递推；12 个结点最多 5 层；删除可能一路回溯到根</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>n<sub>h</sub>=n<sub>h−1</sub>+n<sub>h−2</sub>+1</b>递推</span><span class="sep"></span><span class="item"><b>0,1,2</b>起步</span><span class="sep"></span><span class="item"><b>12 → 5</b>层</span></div>',
  '',
  '<div class="sec">① 结点要最少，左右子树的高度必须差 1</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">左边是递推的来源：根之上只挂两棵高度差 1 的子树，一棵高 h−1、一棵高 h−2，再加根这 1 个结点，结点数才压到最少（T(h−1) 里也是一路这样压下来的）。右边阶梯每上一级就是 h 加 1，柱高是这一层的最少结点数 1、2、4、7、12 —— 12 个结点就够长到 5 层，再想长高只能继续加结点。</div></div>',
  '',
  '<div class="sec t">② 递推怎么起步，怎么倒着用</div>',
  '<div class="kvs">',
  '  <div class="k">n<sub>h</sub> 是什么</div><div class="v">高度为 <b>h</b> 的平衡二叉树里<b>最少</b>含多少个结点（根的高度算 1）</div>',
  '  <div class="k">三个起步值</div><div class="v"><span class="fm">n₀=0</span> 空树、<span class="fm">n₁=1</span> 只有一个根、<span class="fm">n₂=2</span> 根再挂一个孩子</div>',
  '  <div class="k">递推式</div><div class="v"><span class="fm">n<sub>h</sub> = n<sub>h−1</sub> + n<sub>h−2</sub> + 1</span>：两棵子树高度差最多为 1，要结点最少就取满这个差，+1 是根自己</div>',
  '  <div class="k">接着往后推</div><div class="v">n₃=4、n₄=7、n₅=12、n₆=20，每次都是前两个相加再加 1</div>',
  '  <div class="k">倒着用</div><div class="v">含 12 个结点的平衡树最深 5 层，查找最坏比较 <b>5</b> 次；有 n 个结点时最大深度就是 <span class="fm">O(log₂n)</span></div>',
  '  <div class="k">最多多少个</div><div class="v">同一高度下结点最多是满二叉树：h 层最多 <span class="fm">2<sup>h</sup> − 1</span> 个</div>',
  '  <div class="k">查找看什么</div><div class="v">平衡树上查找与普通二叉排序树完全一样，比较次数等于深度；因为深度被压到 O(log₂n)，平均查找也是 O(log₂n)</div>',
  '</div>',
  '',
  '<div class="sec a">③ 删除：和插入不一样的三步</div>',
  '<div class="cols3">',
  '  <div class="px p3"><div class="bhead"><i>先按二叉排序树删</i><b>摘掉 w</b></div><span>叶结点直接摘，只有一棵子树就上移，两棵子树用直接前驱或直接后继顶上 —— 和普通二叉排序树一模一样。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>从 w 往根回溯</i><b>找第一个失衡 z</b></div><span>y 取 z 较高子树的根，x 取 y 较高子树的根；看 x、y、z 的左右位置，套 LL、LR、RR、RL 四种旋转。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>调一次不一定够</i><b>可能回到根</b></div><span>一次调整若让这棵子树高度减 1，它的祖先可能跟着失衡，要一路往上查；插入只需调一次，删除不然。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 平衡二叉树的高度与删除</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-09-avl-height.html', page({
  title: '核心知识点 · 平衡二叉树的高度与删除',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-09-avl-height.html');
