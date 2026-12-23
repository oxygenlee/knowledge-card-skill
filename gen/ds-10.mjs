import { page, save } from '../lib/page.mjs';
import { T, R, C, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 560;
const R1 = 22;
const N = {
  a: [520, 90],  // 50 黑
  b: [300, 180], // 20 黑
  c: [700, 180], // 80 红
  d: [640, 272], // 65 黑
  e: [790, 272], // 90 黑
  f: [600, 364], // 60 红
};
const SQ = 17;
const sq = (x, y) => [x, y];
const kids = [
  [255, 430], [345, 430], // 20 的两个空叶
  [680, 430],             // 65 的右空叶
  [560, 430], [640, 430], // 60 的两个空叶
  [745, 430], [835, 430], // 90 的两个空叶
];

const g = [];
g.push(R(20, 20, 1000, 520, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 52, '同一棵树上量两条路径：黑结点数一样多，长短全靠红结点拉开', { size: 13, fill: 'var(--muted)', weight: 700 }));

const line = (p, q, o) => L(p[0], p[1], q[0], q[1], o);
// 背景普通边（先画，结点盖住端点）
const plain = [
  [N.a, N.b], [N.a, N.c], [N.c, N.d], [N.c, N.e], [N.d, N.f],
  [N.d, kids[2]], [N.f, kids[3]], [N.f, kids[4]], [N.e, kids[5]], [N.e, kids[6]],
  [N.b, kids[0]], [N.b, kids[1]],
];
for (const [p, q] of plain) g.push(line(p, q, { stroke: 'var(--line-strong)', sw: 1.6 }));

// 两条被强调的路径
const shortest = [[N.a, N.b], [N.b, kids[0]]];
const longest = [[N.a, N.c], [N.c, N.d], [N.d, N.f], [N.f, kids[3]]];
for (const [p, q] of shortest) g.push(line(p, q, { stroke: 'var(--teal)', sw: 3.6 }));
for (const [p, q] of longest) g.push(line(p, q, { stroke: 'var(--amber)', sw: 3.6 }));

// 结点：黑=深色实心，红=玫红实心；文字全用白
const node = (p, txt, red) => {
  g.push(C(p[0], p[1], R1, { fill: red ? 'var(--rose)' : 'var(--ink)', stroke: red ? 'var(--rose-ink)' : 'var(--ink)', sw: 1.6 }));
  g.push(T(p[0], p[1] + 6, txt, { size: 16, weight: 900, anchor: 'middle', fill: '#FFFFFF', mono: true }));
};
node(N.a, '50', false); node(N.b, '20', false); node(N.c, '80', true);
node(N.d, '65', false); node(N.e, '90', false); node(N.f, '60', true);

// 空叶结点（虚构，全黑）
for (const [x, y] of kids) {
  g.push(R(x - SQ / 2, y - SQ / 2, SQ, SQ, { fill: 'var(--ink)', stroke: 'var(--line-strong)', sw: 1.2, rx: 3 }));
}

// 注释
g.push(T(560, 84, 'bh=2', { size: 13, weight: 900, fill: 'var(--ink-2)', mono: true }));
g.push(R(44, 468, 952, 1.4, { fill: 'var(--line)' }));
g.push(T(52, 500, '最短：50→20→空叶，2 条边，路上 2 个黑结点', { size: 13, weight: 800, fill: 'var(--teal-ink)' }));
g.push(T(52, 523, '最长：50→80→65→60→空叶，4 条边，路上同样 2 个黑结点', { size: 13, weight: 800, fill: 'var(--amber-ink)' }));
g.push(C(760, 495, 8, { fill: 'var(--ink)' }));
g.push(T(774, 500, '黑结点', { size: 13, weight: 800, fill: 'var(--ink-2)' }));
g.push(C(870, 495, 8, { fill: 'var(--rose)' }));
g.push(T(884, 500, '红结点', { size: 13, weight: 800, fill: 'var(--rose-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.3.3 红黑树</span>',
  '  </div>',
  '  <h1 class="title">红黑树：最长路径不超过最短的两倍</h1>',
  '  <p class="subtitle">新结点先染红；父黑就收工，父红才动手</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>5</b>条性质</span><span class="sep"></span><span class="item"><b>2×</b>最长 / 最短</span><span class="sep"></span><span class="item"><b>2log₂(n+1)</b>高度上限</span></div>',
  '',
  '<div class="sec">① 两条路径差在哪：黑结点一样多，红结点才是变量</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">两条高亮路径都从根出发、都只踩到 2 个黑结点，所以「从根到每个叶结点的黑结点数相同」这条性质成立；最长的那条只是多了 2 个红结点。红结点不许相邻，多出来的红结点因此最多和黑结点一样多。</div></div>',
  '',
  '<div class="sec t">② 五条性质：三条管颜色，两条管路径</div>',
  '<div class="kvs">',
  '  <div class="k">两色封顶</div><div class="v">每个结点要么红、要么黑 —— 性质①；颜色只是记账，红结点不存别的东西</div>',
  '  <div class="k">根与叶</div><div class="v">根结点必须黑 —— 性质②；叶结点是<b>虚构的外部 NULL 结点</b>（n 个内部结点配 n+1 个），也全部算黑 —— 性质③</div>',
  '  <div class="k">红的夹黑</div><div class="v">红结点的父结点和孩子结点都得是黑，全树不出现相邻的两个红结点 —— 性质④</div>',
  '  <div class="k">黑高相等</div><div class="v">从任一结点出发（不含它自己）到它能走到的<b>每个</b>叶结点，路上的黑结点数都一样多 —— 性质⑤；这个数叫该结点的<b>黑高 bh</b>，根的黑高就是整棵树的黑高</div>',
  '  <div class="k">两条推论</div><div class="v">①最短路径全黑、最长路径红黑交替，故 <span class="fm">最长 ≤ 2 × 最短</span>；②内部结点 n 个时 <span class="fm">h ≤ 2log₂(n+1)</span>；③黑高为 bh 时内部结点数最少 <span class="fm">2<sup>bh</sup> − 1</span>、最多 <span class="fm">2<sup>2bh</sup> − 1</span></div>',
  '</div>',
  '',
  '<div class="sec a">③ 插入只想一件事：父结点是不是红的</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>父结点是黑的</i><b>收工</b></div><span>按二叉排序树规则把新结点 z 挂到叶子位置、染成红色。父黑 ⇒ 没有相邻红、各路径黑结点数也没变，性质一条没坏。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>父红、叔黑</i><b>旋转 + 变色</b></div><span>z 是右孩子就先对父左旋（LR 型），转成「左左」后对爷结点右旋，再把原父染黑、原爷染红。RL / RR 型完全对称，一次收工。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>父红、叔红</i><b>只染色，往上走</b></div><span>把父和叔都染黑、爷染红，红冲突就顺给了爷；把爷当成新的 z 继续回溯，每轮上移两层。走到根就把根染黑，全树黑高加 1。</span></div>',
  '</div>',
  '',
  '<div class="sec a">④ 为什么新结点一开始就染红</div>',
  '<div class="kvs">',
  '  <div class="k">染黑的代价</div><div class="v">新结点所在那条路径的黑结点会比其他路径多 1，<b>几乎必然违反性质⑤</b>，而补黑高要动整条路径，代价高</div>',
  '  <div class="k">染红最省</div><div class="v">所有路径的黑结点数一个不变，只有可能碰坏性质④；而父结点本来就是黑的话连④都不坏 —— 插完直接结束</div>',
  '  <div class="k">和 AVL 的取舍</div><div class="v">红黑树是「适度平衡」，允许左右子树高度差到 2 倍，插入删除的结构调整次数少；查找远多于插删选 AVL，插删频繁选红黑树（C++ 的 map / set 就是红黑树）</div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 红黑树的五条性质与插入</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-10-redblack.html', page({
  title: '核心知识点 · 红黑树的五条性质与插入',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-10-redblack.html');
