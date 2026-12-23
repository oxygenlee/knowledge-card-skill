import { page, save } from '../lib/page.mjs';
import { T, R, C, L, path, arrow, svg } from '../lib/svg.mjs';

/* 22 快速排序 —— 形状：点阵（双指针划分）+ 树（递归树）
   信息关系 = 一段序列被两个指针从两端往中间挤后分成三块（点阵），加上"每趟选出的枢轴把剩下的一摊劈成两半"（树）
   数值已用代码复算：{49,38,65,97,76,13,27} 一趟划分后 27,38,13,49,76,97,65（枢轴 49 落在第 4 位）；
   递归树 7 个结点的枢轴依次为 49 / 27,76 / 13,38,65,97，共 3 层 */

/* ---------- 图①：一趟划分（点阵 + 双指针） ---------- */
const W1 = 1040, H1 = 292;
const CW = 116, GAP = 16, X0 = 66, CH = 52;
const YA = 88, YB = 186;
const cx = (i) => X0 + i * (CW + GAP) + CW / 2;
const lead = ['49', '38', '65', '97', '76', '13', '27'];
const done = ['27', '38', '13', '49', '76', '97', '65'];

const g1 = [];
g1.push(R(20, 20, 1000, H1 - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
for (let i = 0; i < 7; i++) {
  const pvA = i === 0, pvB = i === 3;
  g1.push(R(X0 + i * (CW + GAP), YA, CW, CH, {
    fill: pvA ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))' : 'var(--surface)',
    stroke: pvA ? 'var(--amber)' : 'var(--line-strong)', sw: pvA ? 2.4 : 1.4, rx: 10,
  }));
  g1.push(R(X0 + i * (CW + GAP), YB, CW, CH, {
    fill: pvB ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))' : 'var(--surface)',
    stroke: pvB ? 'var(--amber)' : 'var(--line-strong)', sw: pvB ? 2.4 : 1.4, rx: 10,
  }));
}
// i / j 两个指针（不用文字，靠三角 + 颜色区分，图注说明）
g1.push(path('M ' + (cx(0) - 8) + ' 142 L ' + (cx(0) + 8) + ' 142 L ' + cx(0) + ' 154 Z', { fill: 'var(--teal)', stroke: 'var(--teal)', sw: 1 }));
g1.push(path('M ' + (cx(6) - 8) + ' 142 L ' + (cx(6) + 8) + ' 142 L ' + cx(6) + ' 154 Z', { fill: 'var(--rose)', stroke: 'var(--rose)', sw: 1 }));
// 枢轴从 1 号位挪到 4 号位
g1.push(path('M ' + cx(0) + ' 144 C ' + (cx(0) + 70) + ' 168, ' + (cx(3) - 70) + ' 168, ' + (cx(3) - 4) + ' 182', {
  stroke: 'var(--amber)', sw: 2.4, arrow: true, cap: true,
}));
g1.push(T(X0, 78, '初始：取第 1 个元素当枢轴', { size: 13, fill: 'var(--muted)', weight: 800 }));
g1.push(T(1000, 176, '一趟划分后：枢轴归位，左边全小、右边全不小', { size: 13, fill: 'var(--muted)', weight: 800, anchor: 'end' }));
for (let i = 0; i < 7; i++) {
  g1.push(T(cx(i), YA + 33, lead[i], { size: 20, weight: 900, anchor: 'middle', mono: true, fill: i === 0 ? 'var(--amber-ink)' : 'var(--ink)' }));
  g1.push(T(cx(i), YB + 33, done[i], { size: 20, weight: 900, anchor: 'middle', mono: true, fill: i === 3 ? 'var(--amber-ink)' : 'var(--ink)' }));
}

/* ---------- 图②：递归树 ---------- */
const W2 = 1040, H2 = 262, R2 = 25;
const ly = (d) => 58 + d * 70;
const T1 = { x: 520, y: ly(0), v: '49' };
const L2a = { x: 320, y: ly(1), v: '27' }, L2b = { x: 720, y: ly(1), v: '76' };
const L3 = [
  { x: 210, y: ly(2), v: '13', p: L2a }, { x: 430, y: ly(2), v: '38', p: L2a },
  { x: 650, y: ly(2), v: '65', p: L2b }, { x: 870, y: ly(2), v: '97', p: L2b },
];
const g2 = [];
g2.push(R(20, 20, 1000, H2 - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
const edge = (a, b) => g2.push(L(a.x, a.y + R2, b.x, b.y - R2, { stroke: 'var(--line-strong)', sw: 1.8 }));
edge(T1, L2a); edge(T1, L2b);
for (const n of L3) edge(n.p, n);
for (const n of [T1, L2a, L2b, ...L3]) {
  g2.push(C(n.x, n.y, R2, { fill: 'color-mix(in srgb, var(--brand) 12%, var(--surface))', stroke: 'var(--brand)', sw: 1.9 }));
}
g2.push(C(T1.x, T1.y, R2, { fill: 'color-mix(in srgb, var(--amber) 22%, var(--surface))', stroke: 'var(--amber)', sw: 2.4 }));
g2.push(T(44, 63, '第 1 趟', { size: 12.5, fill: 'var(--muted)', weight: 800 }));
g2.push(T(44, 133, '第 2 趟', { size: 12.5, fill: 'var(--muted)', weight: 800 }));
g2.push(T(44, 203, '第 3 趟', { size: 12.5, fill: 'var(--muted)', weight: 800 }));
for (const n of [T1, L2a, L2b, ...L3]) {
  g2.push(T(n.x, n.y + 8, n.v, {
    size: 19, weight: 900, anchor: 'middle', mono: true,
    fill: n === T1 ? 'var(--amber-ink)' : 'var(--brand-ink)',
  }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.3.2 快速排序</span>',
  '  </div>',
  '  <h1 class="title">快速排序：划分让枢轴一次归位</h1>',
  '  <p class="subtitle">每趟只保枢轴到位；树越歪越慢，退化成一条链就是 n²</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>n-1</b>次递归（最坏）</span><span class="sep"></span><span class="item"><b>O(log₂n)</b>栈深（最好）</span><span class="sep"></span><span class="item"><b>不稳定</b></span></div>',
  '',
  '<div class="sec">① 一趟划分：两个指针从两头往中间填坑</div>',
  '<div class="figure">' + svg(W1, H1, g1.join('\n')) + '<div class="figcap">绿色三角是 i（从 low 往右走），玫红三角是 j（从 high 往左走）。j 找到一个比枢轴小的就填进 i 的坑，i 找到一个比枢轴大的就填进 j 的坑，两人相遇时把枢轴放进相遇的那个格子 —— 橙弧就是 49 从 1 号位挪到 4 号位这一步。</div></div>',
  '',
  '<div class="sec t">② 递归树：每个结点都是一趟选出来的枢轴</div>',
  '<div class="figure">' + svg(W2, H2, g2.join('\n')) + '<div class="figcap">第 1 层的 49 归位后，左子表和右子表各选各的枢轴；每一层往下就是一次递归。树的层数等于递归的最大深度，也就是递归栈的容量 —— 这一棵 7 个元素正好 3 层。</div></div>',
  '',
  '<div class="sec">③ 划分到底保证了什么</div>',
  '<div class="kvs">',
  '  <div class="k">枢轴怎么选</div><div class="v">教材代码固定取 <code>A[low]</code>（子表第一个元素）；划分完返回枢轴的最终位置 k</div>',
  '  <div class="k">划分的界线</div><div class="v">左子表 <b>L[low..k-1]</b> 全部小于枢轴，右子表 <b>L[k+1..high]</b> 全部大于或等于枢轴，枢轴自己坐在 L(k) 上</div>',
  '  <div class="k">只保枢轴</div><div class="v">一趟下来只有枢轴到了最终位置，左右两块内部仍然是乱的 —— 快排每趟不产生全局有序子序列</div>',
  '  <div class="k">递归出口</div><div class="v"><code>if (low &lt; high)</code> 才继续；子表只剩一个元素或为空，它天然有序，不用再划</div>',
  '  <div class="k">时间</div><div class="v">最好（每次等分）<b>O(nlog₂n)</b>；最坏（初始已基本有序或基本逆序，每趟只减少一个元素）比较约 <span class="fm">n(n-1)/2</span>，退化到 <b>O(n²)</b>；平均 O(nlog₂n)，接近最好情况</div>',
  '  <div class="k">空间</div><div class="v">没有辅助数组，但要递归栈，容量 = 递归最大层数：最好 <b>O(log₂n)</b>，最坏 n-1 次递归调用 → <b>O(n)</b>，平均 O(log₂n)</div>',
  '  <div class="k">怎么防退化</div><div class="v">提高划分平衡性有两个办法：<b>三数取中</b>（首、尾、中间三个位置取中位数当枢轴），或随机选一个元素当枢轴</div>',
  '  <div class="k">适用性</div><div class="v">划分时要从两头随机访问元素，只能用于<b>顺序存储</b>的线性表，链表不行</div>',
  '</div>',
  '',
  '<div class="sec a">④ 四句常错</div>',
  '<div class="cols">',
  '  <div class="px p4"><div class="bhead"><i>「一趟划完两边就排好了」</i><b>只归位枢轴</b></div><span>左右两块只是满足「左边全小、右边全不小」，块内仍是乱的；能一趟定全局有序子序列的是冒泡、简单选择、堆排序。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「初始有序时最快」</i><b>反而最慢</b></div><span>基本有序或基本逆序时，每趟划分只减掉一个元素，递归树退化成一条链，比较次数涨到 n(n-1)/2。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「递归不占额外空间」</i><b>栈深 O(log₂n)</b></div><span>每层递归的上下文都压在系统栈上，平均要 log₂n 层、最坏 n 层；这是它空间复杂度比堆排序差的地方。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「快排是稳定的」</i><b>不稳定</b></div><span>划分时元素是跨格搬家的，相等的关键字会被拆开。反例记两个 2 为 2₁、2₂：L={3,2₁,2₂} 一趟后变成 {2₂,2₁,3} —— 两个 2 换了先后。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 快速排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-22-quick-sort.html', page({
  title: '核心知识点 · 快速排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
const title = '快速排序：划分让枢轴一次归位';
const sub = '每趟只保枢轴到位；树越歪越慢，退化成一条链就是 n²';
console.log('title chars', [...title].length, 'sub chars', [...sub].length);
console.log('texts fig1', 7 + 7 + 2, 'fig2', 8 + 3);
console.log('written ds-22-quick-sort.html');
