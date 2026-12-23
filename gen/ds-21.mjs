import { page, save } from '../lib/page.mjs';
import { T, R, C, L, path, arrow, svg } from '../lib/svg.mjs';

/* 21 冒泡排序 —— 形状：点阵（一趟相邻交换）
   信息关系 = 同一条序列在一趟前后的两次快照 + 一个元素沿相邻位置逐格左移，形状 = 点阵（两行格阵 + 上浮弧）
   数值已用代码复算：49,38,65,97,76,13,27 第一趟 6 次比较 5 次交换，结果 13,49,38,65,97,76,27 */

const W = 1040, H = 312;
const CW = 116, GAP = 16, X0 = 66, CH = 52;
const YA = 86, YB = 194;
const cx = (i) => X0 + i * (CW + GAP) + CW / 2;
const lead = ['49', '38', '65', '97', '76', '13', '27'];
const after = ['13', '49', '38', '65', '97', '76', '27'];

const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

// 两行格子
for (let i = 0; i < 7; i++) {
  const hotA = i === 5, hotB = i === 0;
  g.push(R(X0 + i * (CW + GAP), YA, CW, CH, {
    fill: hotA ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))'
      : hotB ? 'color-mix(in srgb, var(--amber) 16%, var(--surface))' : 'var(--surface)',
    stroke: hotA || hotB ? 'var(--amber)' : 'var(--line-strong)',
    sw: hotA || hotB ? 2.4 : 1.4, rx: 10,
  }));
  g.push(R(X0 + i * (CW + GAP), YB, CW, CH, {
    fill: i === 0 ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))' : 'var(--surface)',
    stroke: i === 0 ? 'var(--amber)' : 'var(--line-strong)',
    sw: i === 0 ? 2.4 : 1.4, rx: 10,
  }));
}
// 19 号位 -> 1 号位的上浮轨迹
g.push(path('M ' + cx(5) + ' 140 C ' + (cx(5) - 90) + ' 172, ' + (cx(0) + 96) + ' 172, ' + (cx(0) + 6) + ' 190', {
  stroke: 'var(--amber)', sw: 2.4, arrow: true, cap: true,
}));
// ——— 文字全部最后画（避免被后画的格子盖住）
g.push(T(X0, 74, '初始', { size: 13, fill: 'var(--muted)', weight: 800 }));
g.push(T(X0 + 7 * (CW + GAP) - GAP, 278, '第一趟后：6 次比较 5 次交换', { size: 13, fill: 'var(--muted)', weight: 800, anchor: 'end' }));
for (let i = 0; i < 7; i++) {
  g.push(T(cx(i), YA + 33, lead[i], {
    size: 20, weight: 900, anchor: 'middle', mono: true,
    fill: i === 5 ? 'var(--amber-ink)' : 'var(--ink)',
  }));
  g.push(T(cx(i), YB + 33, after[i], {
    size: 20, weight: 900, anchor: 'middle', mono: true,
    fill: i === 0 ? 'var(--amber-ink)' : 'var(--ink)',
  }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.3.1 冒泡排序</span>',
  '  </div>',
  '  <h1 class="title">冒泡排序：一趟浮一个最值</h1>',
  '  <p class="subtitle">从后往前两两比，逆序就换；一趟下来一次没换过，直接收工</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>n-1</b>趟封顶</span><span class="sep"></span><span class="item"><b>flag</b>一趟没换就停</span><span class="sep"></span><span class="item"><b>3</b>次移动/交换</span></div>',
  '',
  '<div class="sec">① 一趟怎么走：13 连着顶掉 5 个邻居，直接浮到第 1 位</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">扫描方向是从后往前：每比一对相邻元素，逆序就换，于是 13 每比一次就左移一格，一趟走完它到了第 1 位。其余元素各右移一格 —— 橙色弧就是这一趟唯一「跨了多格」的那个元素。</div></div>',
  '',
  '<div class="sec t">② 两个数分开记：比较次数和移动次数</div>',
  '<div class="kvs">',
  '  <div class="k">趟数上限</div><div class="v">最多 <b>n-1</b> 趟；每趟把未排序部分的极值送到最终位置，已就位的不再参与比较</div>',
  '  <div class="k">比较次数</div><div class="v">第 i 趟固定比 <b>n-i</b> 次（相邻对全比一遍），最坏合计 <span class="fm">(n-1)+(n-2)+…+1 = n(n-1)/2</span></div>',
  '  <div class="k">移动次数</div><div class="v">每次交换固定 <b>3</b> 次移动，逆序时每对都要换，<span class="fm">Σ3(n-i) = 3n(n-1)/2</span></div>',
  '  <div class="k">怎么提前停</div><div class="v">教材代码用一个 <b>flag</b> 记本趟有没有交换，一趟下来还是 false 就直接 <code>return</code> —— 这是它最好情况能到 O(n) 的唯一原因</div>',
  '  <div class="k">空间与稳定性</div><div class="v">辅助单元常数个，空间 <b>O(1)</b>；只在逆序时才换，相等元素不会互换，<b>稳定</b></div>',
  '  <div class="k">存储结构</div><div class="v">只做相邻两格的读写，顺序存储和链式存储都能用</div>',
  '</div>',
  '',
  '<div class="sec t">③ 正序和逆序差多少：同一份代码，两个极端</div>',
  '<div class="cmp">',
  '  <div>维度</div><div class="hh t">正序（最好）</div><div class="hh r">逆序（最坏）</div>',
  '  <div>趟数</div><div>1 趟：第一趟一次交换都没有，flag 直接结束</div><div>跑满 n-1 趟，每趟都要换</div>',
  '  <div>比较次数</div><div>n-1 次，只把相邻对过一遍</div><div>n(n-1)/2 次，每一趟都比满</div>',
  '  <div>移动次数</div><div>0 次</div><div>3n(n-1)/2 次，每次交换固定 3 次赋值</div>',
  '  <div>时间复杂度</div><div>O(n)</div><div>O(n²)，平均情况也是 O(n²)</div>',
  '</div>',
  '',
  '<div class="sec a">④ 三句常错</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>「冒泡每趟只是局部有序」</i><b>全局有序</b></div><span>它每趟产出的有序区带全局性：已排序部分的所有元素都小于未排序部分的所有元素。局部有序说的是直接插入排序。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「比较次数与初态无关」</i><b>那是简单选择</b></div><span>冒泡能靠无交换提前收工，正序只比 n-1 次、逆序要比 n(n-1)/2 次；比较次数恒定的只有简单选择排序。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「交换只挪一个元素」</i><b>一次 3 次移动</b></div><span>每次交换要走 3 次赋值，逆序输入下移动总量是 3n(n-1)/2 —— 记录本身很大时，这笔开销比比较次数更疼。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 冒泡排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-21-bubble-sort.html', page({
  title: '核心知识点 · 冒泡排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));

// 自查：标题/副标题宽度
const title = '冒泡排序：一趟浮一个最值';
const sub = '从后往前两两比，逆序就换；一趟下来一次没换过，直接收工';
console.log('title chars', [...title].length, 'sub chars', [...sub].length);
console.log('written ds-21-bubble-sort.html');
