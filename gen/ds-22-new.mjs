import { page, save } from '../lib/page.mjs';
import { T, R, C, L, svg } from '../lib/svg.mjs';

/* 22 快速排序 · v2 打样
   信息关系 = 同一数组被两个指针往中间填坑的「状态推进」→ 形状 = 状态阶梯（5 行同构数组，坑在走）
   信息关系 = 枢轴把子表一层层劈开「从属/分解」→ 形状 = 递归树
   数值已复算：A=[49,38,65,13,27]，pivot=49
     [坑,38,65,13,27] → j:27→1 位 → [27,38,65,13,坑]
     → i:65→5 位 → [27,38,坑,13,65]
     → j:13→3 位 → [27,38,13,坑,65] → i、j 在 4 位相遇 → [27,38,13,49,65] */

/* ---------- 图①：一趟划分（状态阶梯） ---------- */
const W1 = 1040;
const CH = 54, CW = 128, GAP = 20, X0 = 252;
const ROWS = [
  { lab: '① 取出 49（坑在 1）', cells: ['坑', '38', '65', '13', '27'], hl: -1 },
  { lab: '② 27 填 1（坑到 5）', cells: ['27', '38', '65', '13', '坑'], hl: 0 },
  { lab: '③ 65 填 5（坑到 3）', cells: ['27', '38', '坑', '13', '65'], hl: 4 },
  { lab: '④ 13 填 3（坑到 4）', cells: ['27', '38', '13', '坑', '65'], hl: 2 },
  { lab: '⑤ 49 落坑（第 4 位）', cells: ['27', '38', '13', '49', '65'], hl: 3 },
];
const ROW_STEP = 66, ROW_Y0 = 56, H1 = ROW_Y0 + (ROWS.length - 1) * ROW_STEP + CH + 40;
const g1 = [];
g1.push(R(20, 20, 1000, H1 - 40, {
  fill: 'color-mix(in srgb, var(--surface) 94%, var(--brand))',
  stroke: 'var(--line)', sw: 1.4, rx: 16,
}));
ROWS.forEach((row, r) => {
  const y = ROW_Y0 + r * ROW_STEP;
  g1.push(T(40, y + 33, row.lab, { size: 14, fill: 'var(--ink-2)', weight: 800 }));
  row.cells.forEach((v, i) => {
    const x = X0 + i * (CW + GAP);
    const hole = v === '坑';
    const hl = i === row.hl;
    const fill = hole ? 'color-mix(in srgb, var(--amber) 6%, var(--surface))'
      : hl ? 'color-mix(in srgb, var(--amber) 22%, var(--surface))'
        : 'var(--surface)';
    const stroke = (hole || hl) ? 'var(--amber)' : 'var(--line-strong)';
    g1.push(R(x, y, CW, CH, {
      fill, stroke, sw: hl ? 2.2 : hole ? 1.8 : 1.4, rx: 10,
      dash: hole ? '6 4' : undefined,
    }));
    g1.push(T(x + CW / 2, y + 34, v, {
      size: 16, anchor: 'middle', weight: 900, mono: !hole,
      fill: hole ? 'var(--amber-ink)' : hl ? 'var(--amber-ink)' : 'var(--ink)',
    }));
  });
});

/* ---------- 图②：递归树 ---------- */
const W2 = 1040, H2 = 252, RN = 22;
const g2 = [];
g2.push(R(20, 20, 1000, H2 - 40, {
  fill: 'color-mix(in srgb, var(--surface) 94%, var(--brand))',
  stroke: 'var(--line)', sw: 1.4, rx: 16,
}));
const root = { x: 520, y: 64, v: '49' };
const mid = [{ x: 330, y: 128, v: '27' }, { x: 710, y: 128, v: '65' }];
const leafs = [{ x: 250, y: 192, v: '13', p: mid[0] }, { x: 410, y: 192, v: '38', p: mid[0] }];
const edge = (a, b) => g2.push(L(a.x, a.y + RN, b.x, b.y - RN, { stroke: 'var(--line-strong)', sw: 1.8 }));
edge(root, mid[0]); edge(root, mid[1]);
mid.forEach(n => leafs.forEach(l => { if (l.p === n) edge(n, l); }));
[
  { lab: '第 1 趟', y: 68 },
  { lab: '第 2 趟', y: 132 },
  { lab: '第 3 趟', y: 196 },
].forEach(l => g2.push(T(44, l.y, l.lab, { size: 14, fill: 'var(--ink-2)', weight: 800 })));
[...mid, ...leafs].forEach(n => g2.push(C(n.x, n.y, RN, {
  fill: 'color-mix(in srgb, var(--brand) 12%, var(--surface))', stroke: 'var(--brand)', sw: 1.8,
})));
g2.push(C(root.x, root.y, RN, {
  fill: 'color-mix(in srgb, var(--amber) 22%, var(--surface))', stroke: 'var(--amber)', sw: 2.2,
}));
[root, ...mid, ...leafs].forEach(n => g2.push(T(n.x, n.y + 6, n.v, {
  size: 16, weight: 900, anchor: 'middle', mono: true,
  fill: n === root ? 'var(--amber-ink)' : 'var(--brand-ink)',
})));

/* ---------- 正文 ---------- */
const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.3.2 快速排序</span>',
  '  </div>',
  '  <h1 class="title">快速排序：一趟钉死一个枢轴</h1>',
  '  <p class="subtitle">划得越匀越快；最怕输入本来就有序</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>1</b>趟只钉 1 个</span><span class="sep"></span><span class="item"><b>有序</b>反而最慢</span><span class="sep"></span><span class="item"><b>不稳定</b></span><span class="sep"></span><span class="item"><b>n</b> = 表中元素个数</span></div>',
  '',
  '<div class="sec">① 一趟划分：坑一路往中间跑，跑不动了才填回 49</div>',
  '<div class="figure">' + svg(W1, H1, g1.join('\n')) + '<div class="figcap">橙框是这一步刚换位的数，虚线格是坑：每填一次，坑就换到被搬空的那一格；两个指针在坑里相遇时放进 49，一趟结束。</div></div>',
  '',
  '<div class="sec t">② 递归树：每归位一个枢轴，子表就交给下一层</div>',
  '<div class="figure">' + svg(W2, H2, g2.join('\n')) + '<div class="figcap">一层递归 = 一层子树；这棵树高 3 层，递归栈就压 3 层。树长什么样，完全由输入决定。</div></div>',
  '',
  '<div class="sec a">③ 代价、适用与四句常错</div>',
  '<div class="cols">',
  '  <div class="px p4"><div class="bhead"><i>「一趟划完两边就排好了」</i><b>只钉死枢轴</b></div><span>左右两块只保证左小右不小，块内仍是乱的；每趟都能定出终位的，是冒泡、简单选择、堆排序。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「初始有序时最快」</i><b>反而最慢</b></div><span>基本有序或逆序时，每趟只切掉一个元素，树退化成一条链，比较次数涨到 n(n−1)/2，最坏 O(n²)。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「递归不占额外空间」</i><b>栈深 O(log₂n)</b></div><span>每层划分的上下文压在系统栈上：平均 log₂n 层，最坏 n 层；这是它比堆排序费空间的地方。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「快排是稳定的」</i><b>不稳定</b></div><span>划分时元素是隔空搬的，相等的关键字会被拆开：3, 2₁, 2₂ 一趟后变成 2₂, 2₁, 3。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>怎么防退化</i><b>三数取中 / 随机</b></div><span>首、尾、中间三个位置取中位数当枢轴，或随机挑一个当枢轴，让划分尽量均匀。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>用在哪</i><b>只能顺序表</b></div><span>划分要从两头随机访问元素，链表没法这样走；选择题常拿它当干扰项。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 快速排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-22-quick-sort-v2.html', page({
  title: '核心知识点 · 快速排序（v2 打样）',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  style: [
    '.canvas.core{--fs-body:16px;--fs-h3:17px;--fs-h2:19px;--fs-display:42px;}',
    '.canvas.core .subtitle{font-size:19px;}',
    '.canvas.core .px .bhead i{font-size:17px;}',
    '.canvas.core .px .bhead b{font-size:14px;}',
    '.canvas.core .px span{font-size:16px;line-height:1.55;}',
    '.note{margin:2px 0 16px;font-size:16px;line-height:1.62;color:var(--ink-2);}',
    '.note b{color:var(--ink);font-weight:900;margin-right:2px;}',
  ].join('\n'),
  body,
}));

const title = '快速排序：一趟钉死一个枢轴';
const sub = '划得越匀越快；最怕输入本来就有序';
console.log('title chars', [...title].length, 'sub chars', [...sub].length);
console.log('written examples/ds-22-quick-sort-v2.html  H1=', H1, 'H2=', H2);
