import { page, save } from '../lib/page.mjs';
import { T, R, C, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 430;
const R0 = 21;

const g = [];
g.push(R(20, 20, 1000, 390, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

// ---------- 左：插入 ----------
const A = {
  n1: [200, 122], n2: [120, 218], n3: [280, 218],
  n4: [80, 314], n5: [160, 314], n6: [240, 314], n7: [320, 314],
};
g.push(T(80, 56, '插入：新元素放堆末尾，往上跟双亲比', { size: 14.5, weight: 900, fill: 'var(--amber-ink)' }));
const aEdges = [['n1', 'n2'], ['n1', 'n3'], ['n2', 'n4'], ['n2', 'n5'], ['n3', 'n6'], ['n3', 'n7']];
for (const [p, q] of aEdges) {
  const up = (p === 'n3' && q === 'n7') || (p === 'n1' && q === 'n3');
  g.push(L(A[p][0], A[p][1], A[q][0], A[q][1], { stroke: up ? 'var(--amber)' : 'var(--line-strong)', sw: up ? 3 : 1.7 }));
}

// ---------- 右：删除 ----------
const B = { n1: [760, 122], n2: [680, 218], n3: [840, 218], n4: [640, 314], n5: [720, 314] };
g.push(T(620, 56, '删除堆顶：堆底元素补到根，往下跟大孩子比', { size: 14.5, weight: 900, fill: 'var(--teal-ink)' }));
const bEdges = [['n1', 'n2'], ['n1', 'n3'], ['n2', 'n4'], ['n2', 'n5']];
for (const [p, q] of bEdges) {
  const dn = (p === 'n1' && q === 'n2') || (p === 'n2' && q === 'n4');
  g.push(L(B[p][0], B[p][1], B[q][0], B[q][1], { stroke: dn ? 'var(--teal)' : 'var(--line-strong)', sw: dn ? 3 : 1.7 }));
}

// ---------- 结点 ----------
const nodes = [
  // 插入树
  { p: A.n1, v: '45', c: 'amber', on: true },
  { p: A.n2, v: '32', c: 'plain' },
  { p: A.n3, v: '29', c: 'amber', on: false },
  { p: A.n4, v: '17', c: 'plain' },
  { p: A.n5, v: '9', c: 'plain' },
  { p: A.n6, v: '5', c: 'plain' },
  { p: A.n7, v: '63', c: 'amber', on: true },
  // 删除树
  { p: B.n1, v: '5', c: 'teal', on: true },
  { p: B.n2, v: '32', c: 'teal', on: false },
  { p: B.n3, v: '29', c: 'plain' },
  { p: B.n4, v: '17', c: 'teal', on: false },
  { p: B.n5, v: '9', c: 'plain' },
];
for (const n of nodes) {
  const on = n.c !== 'plain';
  const col = n.c === 'amber' ? 'var(--amber)' : n.c === 'teal' ? 'var(--teal)' : 'var(--line-strong)';
  const ink = n.c === 'amber' ? 'var(--amber-ink)' : n.c === 'teal' ? 'var(--teal-ink)' : 'var(--ink)';
  g.push(C(n.p[0], n.p[1], R0, {
    fill: n.on ? `color-mix(in srgb, ${col} 20%, var(--surface))` : 'var(--surface)',
    stroke: col, sw: on ? 2.6 : 1.6,
  }));
  g.push(T(n.p[0], n.p[1] + 5, n.v, { size: 15, weight: 900, anchor: 'middle', mono: true, fill: ink }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.4.2 堆排序</span>',
  '  </div>',
  '  <h1 class="title">堆的插入删除：建堆是 O(n)</h1>',
  '  <p class="subtitle">插入放末尾往上比，删除让堆底补到根往下比；建堆从 ⌊n/2⌋ 倒着筛，总比较不超过 4n</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>⌊log₂n⌋</b>插入最多比</span><span class="sep"></span><span class="item"><b>O(log₂n)</b>删堆顶</span><span class="sep"></span><span class="item"><b>O(n)</b>建堆</span></div>',
  '',
  '<div class="sec">① 两条路径：插入一条往上，删堆顶一条往下</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">两棵树里被同色加粗的只有一条路径：插入的新元素 63 从堆末尾往上和双亲比，一路换到根；删掉堆顶后把堆底的 5 补到根，再每次跟较大的那个孩子比，往下换到叶。路径之外的子树一点没动。</div></div>',
  '',
  '<div class="sec t">② 三个代价怎么来的</div>',
  '<div class="kvs">',
  '  <div class="k">堆是什么</div><div class="v">n 个关键字满足 <span class="fm">L(i) ≥ L(2i) 且 L(i) ≥ L(2i+1)，1 ≤ i ≤ ⌊n/2⌋</span> 就是大根堆，根是最大值；小根堆把两个符号反过来</div>',
  '  <div class="k">插入</div><div class="v">新元素先放在<b>堆末尾</b>，再自下而上跟双亲比，比双亲大就交换，直到满足堆定义；一次只比一对父子</div>',
  '  <div class="k">插入的最多次数</div><div class="v">树高是 <span class="fm">⌊log₂n⌋ + 1</span>，向上最多走树高减一层，所以最多比较 <b>⌊log₂n⌋</b> 次</div>',
  '  <div class="k">删除堆顶</div><div class="v">把<b>堆底元素</b>搬到堆顶，再和左右孩子里<b>较大的那个</b>比，小就换下去，重复到恢复堆性质 —— 每次只往下走一层，O(log₂n)</div>',
  '  <div class="k">建堆从哪开始</div><div class="v">从最后一个分支结点 <span class="fm">i = ⌊n/2⌋</span> 倒着走到 <b>i = 1</b>，逐个向下筛选；叶子本来就没有孩子，不用处理</div>',
  '  <div class="k">建堆为什么是 O(n)</div><div class="v">越靠下的结点越多但越浅，一次向下调整的代价只有 O(h)；教材给的界是关键字<b>总比较次数不超过 4n</b>，所以是线性</div>',
  '  <div class="k">别和堆排序混</div><div class="v">建堆 O(n) 只是第一步，之后还要 n−1 次「换走堆顶再调整」各 O(log₂n)，整趟堆排序才是 O(nlog₂n)</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三处最容易记反</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>插入和删除都只动一条路</i><b>不用重建</b></div><span>插入只跟双亲比、删除只跟孩子比，旁边那棵子树完全不受影响，所以每次只要 O(log₂n)。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>建堆当成逐个插入</i><b>那是另一件事</b></div><span>一个个插进空堆确实是 n 次 O(log₂n)；教材的建堆是从 ⌊n/2⌋ 倒着向下筛选，总比较不超过 4n，是 O(n)。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>以为堆能用链表存</i><b>只能顺序表</b></div><span>堆靠完全二叉树的下标关系找双亲和孩子，必须能随机访问；链式存储找不到 L(⌊i/2⌋)，课本明确只适用于顺序存储。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 堆的插入删除与建堆</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-25-heap-insert-delete.html', page({
  title: '核心知识点 · 堆的插入删除与建堆',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-25-heap-insert-delete.html');
