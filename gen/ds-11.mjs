import { page, save } from '../lib/page.mjs';
import { T, R, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 380;
const g = [];
g.push(R(20, 20, 1000, 340, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const NCELL = 8, CW = 76, GAP = 5, CY = 102, CH = 54;
const X0 = 199;
const cxCell = (i) => X0 + i * (CW + GAP) + CW / 2;
const cells = ['n=3', 'P₀', '13', 'P₁', '22', 'P₂', '35', 'P₃'];
const isPtr = (i) => i % 2 === 1;

g.push(T(44, 52, 'm 阶结点的标准结构：n 个关键字格（琥珀）+ n+1 个指针格（青）', { size: 13, fill: 'var(--muted)', weight: 700 }));
// 结点外框（框套框的第一层）
g.push(R(X0 - 12, CY - 16, NCELL * CW + (NCELL - 1) * GAP + 24, CH + 32, {
  fill: 'color-mix(in srgb, var(--brand) 5%, var(--surface))', stroke: 'var(--brand)', sw: 1.6, rx: 12,
}));
// 里面的关键字格 / 指针格
for (let i = 0; i < NCELL; i++) {
  const x = X0 + i * (CW + GAP);
  const ptr = isPtr(i);
  const isN = i === 0;
  g.push(R(x, CY, CW, CH, {
    fill: isN ? 'color-mix(in srgb, var(--brand) 14%, var(--surface))'
      : ptr ? 'color-mix(in srgb, var(--teal) 14%, var(--surface))'
        : 'color-mix(in srgb, var(--amber) 18%, var(--surface))',
    stroke: isN ? 'var(--brand)' : ptr ? 'var(--teal)' : 'var(--amber)',
    sw: 1.4, rx: 8,
  }));
  g.push(T(cxCell(i), CY + 34, cells[i], {
    size: isN ? 15 : 17, weight: 900, anchor: 'middle', mono: true,
    fill: isN ? 'var(--brand-ink)' : ptr ? 'var(--teal-ink)' : 'var(--amber-ink)',
  }));
}
// 四个指针向下伸出的子树（无字方框）
for (const i of [1, 3, 5, 7]) {
  const x = cxCell(i);
  g.push(L(x, CY + CH, x, 206, { stroke: 'var(--teal)', sw: 1.8 }));
  g.push(R(x - 32, 206, 64, 26, {
    fill: 'color-mix(in srgb, var(--teal) 8%, var(--surface))', stroke: 'var(--teal)', sw: 1.3, rx: 7, dash: '5 4',
  }));
}
g.push(R(44, 250, 952, 1.4, { fill: 'var(--line)' }));
g.push(T(52, 276, '指针 Pᵢ 指的那棵子树里，所有关键字都落在开区间 (Kᵢ, Kᵢ₊₁) 内 —— 上层的关键字把关键码空间切成若干段', { size: 13, weight: 700, fill: 'var(--ink-2)' }));
g.push(T(52, 306, '关键字严格递增 K₁ < K₂ < … < Kₙ；n 个关键字夹出 n+1 个指针，也就是 n+1 条路', { size: 13, weight: 700, fill: 'var(--ink-2)' }));
g.push(T(52, 336, 'm=5 时：非根非叶结点关键字 2~4 个、子树 3~5 棵；根结点关键字 1~4 个、子树 2~5 棵', { size: 13, weight: 700, fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.4.1 B树及其基本操作</span>',
  '  </div>',
  '  <h1 class="title">B树：结点至少半满，高度被两头夹住</h1>',
  '  <p class="subtitle">少跑一趟盘，胜过结点里多塞一个关键字</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>m−1</b>关键字上限</span><span class="sep"></span><span class="item"><b>⌈m/2⌉−1</b>非根下限</span><span class="sep"></span><span class="item"><b>n+1</b>个外部叶结点</span></div>',
  '',
  '<div class="sec">① 一个结点长什么样：关键字格与指针格交替排列</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">读图顺序就是从 P₀ 到 P₃：每两个关键字之间夹一个指针，所以 n 越大这个结点能分的路越多、树越矮。下面四个虚线方框就是指针要去的那几棵子树。</div></div>',
  '',
  '<div class="sec t">② 五条定义：上限管「塞得下」，下限管「不退化」</div>',
  '<div class="kvs">',
  '  <div class="k">子树上限</div><div class="v">每个结点至多 <b>m 棵子树</b>，即至多 <span class="fm">m−1</span> 个关键字 —— m 阶的「m」就是这个意思</div>',
  '  <div class="k">根的下限</div><div class="v">根结点若不是叶结点，至少有 <b>2 棵子树</b>，即至少 1 个关键字：树非空就一定分得开路</div>',
  '  <div class="k">非根的下限</div><div class="v">除根外每个非叶结点至少 <b>⌈m/2⌉ 棵子树</b>，即至少 <span class="fm">⌈m/2⌉−1</span> 个关键字（⌈⌉ 是向上取整，m=5 时是 3 棵子树 / 2 个关键字）</div>',
  '  <div class="k">叶在同一层</div><div class="v">所有叶结点都出现在<b>同一层次</b>，且不存数据，是查找失败的外部结点 —— 这类外部结点恰好 <b>n+1 个</b>，n 为整棵树的关键字总数</div>',
  '  <div class="k">关键字有序</div><div class="v">结点内关键字从左到右严格递增；第 i 个关键字左侧指针所指子树全小于它，右侧全大于它（准确说是落在相邻两个关键字之间）</div>',
  '</div>',
  '',
  '<div class="sec a">③ 高度上下界：塞满最矮，贴着下限最高</div>',
  '<div class="kvs">',
  '  <div class="k">最矮多矮</div><div class="v">每个结点都塞到 m−1 个关键字时树最矮：h 层最多装 (m−1)(1+m+…+m<sup>h−1</sup>) = m<sup>h</sup>−1 个关键字，故 <span class="fm">h ≥ log<sub>m</sub>(n+1)</span></div>',
  '  <div class="k">最高多高</div><div class="v">每个结点都只到下限时树最高：第 h+1 层的外部叶结点至少 2⌈m/2⌉<sup>h−1</sup> 个，而外部叶结点恒为 n+1 个，故 <span class="fm">h ≤ log<sub>⌈m/2⌉</sub>((n+1)/2) + 1</span></div>',
  '  <div class="k">代进去算</div><div class="v">3 阶 B 树共 8 个关键字：2 ≤ h ≤ 3.17，高度是整数，所以实际高度只能是 <b>2 ≤ h ≤ 3</b></div>',
  '  <div class="k">高度为何要紧</div><div class="v">B 树存在磁盘上，找一个关键字时每下降一层就要读一次盘，<b>磁盘存取次数 = 树的层数</b>（不含最底那层外部叶结点）；结点内那趟顺序 / 折半查找是在内存里做的</div>',
  '</div>',
  '',
  '<div class="sec">④ 顺带记住查找怎么走：一层一趟盘，结点内再二分</div>',
  '<div class="kvs">',
  '  <div class="k">两段查找</div><div class="v">① 在<b>磁盘</b>上逐层定位到目标结点，每下降一层读一次盘；② 把该结点读进<b>内存</b>，在结点内部用顺序查找或折半查找这个有序表</div>',
  '  <div class="k">怎么分支</div><div class="v">结点内命中就查找成功；没命中就看目标关键字落在哪两个相邻关键字之间，顺着夹住它的那个指针进入下一层子树</div>',
  '  <div class="k">怎么失败</div><div class="v">一路走到最底下的外部叶结点（空指针）还没命中，就说明整棵树里没有这个关键字 —— 查找失败必定停在外部叶结点上</div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · B树的定义与高度</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-11-btree-def.html', page({
  title: '核心知识点 · B树的定义与高度',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-11-btree-def.html');
