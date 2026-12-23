import { page, save } from '../lib/page.mjs';
import { T, R, C, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 440;
const RA = 24, RB = 22;
const g = [];
g.push(R(20, 20, 1000, 400, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const A = { 45: [300, 150], 24: [180, 250], 68: [420, 250], 12: [120, 350], 37: [240, 350], 90: [490, 350] };
const B = [[12, 700, 140], [24, 752, 180], [37, 804, 220], [45, 856, 260], [68, 908, 300], [90, 960, 340]];
const AE = [[45, 24], [45, 68], [24, 12], [24, 37], [68, 90]];

const seg = (p, q, rp, rq, o) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
  return L(p[0] + dx / d * rp, p[1] + dy / d * rp, q[0] - dx / d * rq, q[1] - dy / d * rq, o);
};
for (const [p, q] of AE) g.push(seg(A[p], A[q], RA, RA, { stroke: 'var(--line-strong)', sw: 1.8 }));
for (let i = 0; i < B.length - 1; i++) g.push(seg([B[i][1], B[i][2]], [B[i + 1][1], B[i + 1][2]], RB, RB, { stroke: 'var(--line-strong)', sw: 1.8 }));

for (const k of [45, 24, 68, 12, 37, 90]) {
  const [x, y] = A[k];
  g.push(C(x, y, RA, { fill: 'color-mix(in srgb, var(--brand) 12%, var(--surface))', stroke: 'var(--brand)', sw: 1.8 }));
  g.push(T(x, y + 6, String(k), { size: 15, weight: 900, anchor: 'middle', fill: 'var(--brand-ink)' }));
}
for (const [v, x, y] of B) {
  g.push(C(x, y, RB, { fill: 'color-mix(in srgb, var(--rose) 12%, var(--surface))', stroke: 'var(--rose)', sw: 1.8 }));
  g.push(T(x, y + 6, String(v), { size: 15, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));
}

g.push(T(300, 102, '插入序 45→24→68→12→37→90 ｜ 高度 3', { size: 13, weight: 800, anchor: 'middle', fill: 'var(--brand-ink)' }));
g.push(T(836, 102, '插入序 12→24→37→45→68→90（升序）｜ 高度 6', { size: 13, weight: 800, anchor: 'middle', fill: 'var(--rose-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.3.1 二叉排序树</span>',
  '  </div>',
  '  <h1 class="title">二叉排序树：插入顺序决定形状</h1>',
  '  <p class="subtitle">中序一定有序，新结点一律落在叶子位置</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>中序</b>递增序列</span><span class="sep"></span><span class="item"><b>叶子</b>新结点的落点</span><span class="sep"></span><span class="item"><b>(n+1)/2</b>退化后的 ASL</span></div>',
  '',
  '<div class="sec">① 同一组关键字，两种插入顺序长出两棵形状不同的树</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">两棵树的结点值完全一样，差别只在插入顺序：左树中序仍是 12,24,37,45,68,90；右树被升序输入压成只有右孩子的单支树，高度 6、ASL = (1+2+3+4+5+6)/6 = 3.5。</div></div>',
  '',
  '<div class="sec t">② 定义、查找、插入三件事</div>',
  '<div class="kvs">',
  '  <div class="k">定义</div><div class="v">左子树上所有结点的关键字小于根、右子树上所有结点的关键字大于根，且左右子树本身也都是二叉排序树</div>',
  '  <div class="k">中序有序</div><div class="v">对它做中序遍历得到的是<b>递增序列</b> —— 反过来，检查一棵二叉树是否二叉排序树也是查中序</div>',
  '  <div class="k">查找</div><div class="v">从根开始：key 等于根即成功；key 偏小去左子树、偏大去右子树。比较次数 = 从根到命中结点的路径长度，不超过树高</div>',
  '  <div class="k">插入</div><div class="v">先按查找的规则走到空指针，再把新结点挂在那里 —— 所以<b>新结点一定是叶子</b>，插完不用移动别的结点</div>',
  '  <div class="k">重复关键字</div><div class="v">插入时 key 等于某个已有结点就直接返回失败、忽略它：{45,24,53,45,12,24} 建出来只有 <b>45,24,53,12</b> 四个结点</div>',
  '  <div class="k">树高即代价</div><div class="v">查找效率主要取决于树的高度：左右子树高度差的绝对值不超过 1 时，平均查找长度为 O(log₂n)；这正是平衡二叉树要保证的事</div>',
  '  <div class="k">存储</div><div class="v">一般用二叉链表：每个结点三个域 <code>lchild</code>、<code>data</code>、<code>rchild</code>；插入就是把某个空指针指向新结点，全程只改指针</div>',
  '  <div class="k">形态由谁定</div><div class="v">由<b>插入顺序</b>定：同样的关键字集合能生成不同的二叉排序树；而折半查找对应的判定树是唯一的</div>',
  '</div>',
  '',
  '<div class="sec a">③ 形状一歪，效率就掉下去</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>输入本来就有序</i><b>退化成单支树</b></div><span>递增序列每次只往右挂，树高被撑成 n，ASL 退化为 (n+1)/2；n 越大退化越狠。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>表是静态的</i><b>用折半</b></div><span>只查不改时，有序顺序表加折半最快：判定树唯一、比较次数不超过 ⌈log₂(n+1)⌉。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>表要频繁插删</i><b>用二叉排序树</b></div><span>插删只需改指针，平均 O(log₂n)；有序顺序表插删要挪动大量元素，代价 O(n)。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 二叉排序树</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-06-bst.html', page({
  title: '核心知识点 · 二叉排序树的定义与查找插入',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-06-bst.html');
