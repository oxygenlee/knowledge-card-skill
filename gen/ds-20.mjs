import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

// 形状：点阵（同一数组按 d 跳着比）
const W = 1040, H = 448;
const CW = 130, CH = 66, GAP = 30, X0 = 190;
const RY = [116, 268];
const top = ['49', '38', '65', '97', '76'];
const bot = ['13', '27', '49', '55', '04'];
const cx = (c) => X0 + c * (CW + GAP) + CW / 2;

// 数值复算：d=5 一趟后各组有序，把前 5 个位置与后 5 个位置合起来看
const arr = [49, 38, 65, 97, 76, 13, 27, 49, 55, 4];
for (let i = 0; i < 5; i++) {
  if (arr[i] > arr[i + 5]) { const t = arr[i]; arr[i] = arr[i + 5]; arr[i + 5] = t; }
}
console.log('d=5 一趟后: ' + arr.join(' '));

const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(48, 50, '同一数组按 d = 5 跳着分组：上下相差 5 个位置的元素属于同一个子序列', { size: 13, fill: 'var(--muted)' }));

for (let c = 0; c < 5; c++) {
  g.push(L(cx(c), RY[0] + CH, cx(c), RY[1], { stroke: 'var(--brand)', sw: 1.6, dash: '5 4' }));
}
for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 5; c++) {
    g.push(R(X0 + c * (CW + GAP), RY[r], CW, CH, {
      fill: 'var(--surface)', stroke: 'var(--brand)', sw: 1.6, rx: 10,
    }));
  }
}
for (let c = 0; c < 5; c++) {
  g.push(T(cx(c), RY[0] + 42, top[c], { size: 20, weight: 900, anchor: 'middle', mono: true, fill: 'var(--ink)' }));
  g.push(T(cx(c), RY[1] + 42, bot[c], { size: 20, weight: 900, anchor: 'middle', mono: true, fill: 'var(--ink)' }));
}
g.push(T(56, RY[0] + 39, '位置 1–5', { size: 13, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(56, RY[1] + 39, '位置 6–10', { size: 13, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(56, 386, '增量序列 5 → 3 → 1：每趟组越分越少，组内做直接插入', { size: 14, weight: 800, fill: 'var(--brand-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.2.3 希尔排序</span>',
  '  </div>',
  '  <h1 class="title">希尔排序：缩小增量，组内插入排序</h1>',
  '  <p class="subtitle">先大跳着分组插，跳到最后一趟就基本顺了</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>5 → 3 → 1</b>增量逐趟缩小</span><span class="sep"></span><span class="item"><b>最后一趟</b>全体直接插入</span><span class="sep"></span><span class="item"><b>不稳定</b>仅限顺序表</span></div>',
  '',
  '<div class="sec">① 同一数组按 d 跳着分组，组内直接插入</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">d 是增量：上下同列的两个元素下标相差 5，属于同一个子序列，就在虚线两端做直接插入。下一趟把 d 换成 3，再下一趟换成 1，一组比一组大、表一次比一次接近正序。</div></div>',
  '',
  '<div class="sec t">② 增量怎么变，代价是多少</div>',
  '<div class="kvs">',
  '  <div class="k">基本思想</div><div class="v">取一个小于 n 的增量 d，把表分成 d 个子序列（下标间隔为 d 的记录同组），各组分别做直接插入；再取更小的 d 重复这一过程</div>',
  '  <div class="k">增量序列</div><div class="v">依次取更小的增量 <b>d₁ &gt; d₂ &gt; … &gt; 1</b>；目前尚未找到理论上最优的增量序列，教材实现取 dk = n/2、每趟再折半</div>',
  '  <div class="k">每一步都是直接插入</div><div class="v">组内那一趟就是把「每次往前挪 <b>1</b> 位」换成「每次往前挪 <b>d</b> 位」，其余比较、后移、暂存单元和直接插入一模一样</div>',
  '  <div class="k">为什么有效</div><div class="v">大增量时元素一次能跨很远，逆序对一片一片消掉；d 缩到 1 时表已基本有序，最后一趟直接插入几乎不挪东西就收尾</div>',
  '  <div class="k">一趟排完什么有序</div><div class="v">只有各子序列<b>内部</b>有序，组与组之间仍然乱；要等 d = 1 那一趟做完，整表才真正有序</div>',
  '  <div class="k">空间</div><div class="v">仅用常数个辅助单元，空间复杂度 <b>O(1)</b>；注意 A[0] 只是<b>暂存单元，不是哨兵</b>，循环靠 j &gt; 0 自己停</div>',
  '  <div class="k">时间</div><div class="v">依赖所选增量序列：n 在常见范围内约为 <b>O(n^1.3)</b>，最坏情况退化到 <b>O(n²)</b></div>',
  '  <div class="k">稳定性</div><div class="v"><b>不稳定</b>：相等关键字一旦被分进不同子表，跨组的移动就可能交换它们的相对次序（教材示例里两个 49 就换了）</div>',
  '  <div class="k">适用性</div><div class="v">仅适用于<b>顺序存储</b>的线性表 —— 要按下标 i−d、i−2d 直接算出同组元素，链表只能顺着链走</div>',
  '</div>',
  '',
  '<div class="sec a">③ 它在排序家族里的位置</div>',
  '<div class="cols3">',
  '  <div class="px p3"><div class="bhead"><i>属于插入排序</i><b>是改进不是新类</b></div><span>它又称缩小增量排序，是直接插入排序的改进，组内那一趟用的还是直接插入。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>每趟不一定定终位</i><b>别拿终位判它</b></div><span>它每趟只让整个表更接近正序，不保证有元素落到最终位置上。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>增量没有最优解</i><b>只能给范围</b></div><span>最优增量序列至今是数学上的未解难题，所以时间复杂度只能写成一个范围而不是确定值。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 希尔排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-20-shell-sort.html', page({
  title: '核心知识点 · 希尔排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-20-shell-sort.html');
