import { page, save } from '../lib/page.mjs';
import { T, R, C, L, path, arrow, svg } from '../lib/svg.mjs';

/* 23 简单选择排序 —— 形状：点阵（扫最小 + 一次交换）
   信息关系 = 一趟里"扫 7 格只挑 1 个、只换 1 次位置"，形状 = 点阵（两行格阵 + 两条交叉直线箭头 = 对调）
   数值已用代码复算：{49,38,65,97,76,13,27} 第 1 趟选出 13（第 6 位），与第 1 位对调 -> 13,38,65,97,76,49,27 */

const W = 1040, H = 306;
const CW = 116, GAP = 16, X0 = 66, CH = 52;
const YA = 88, YB = 196;
const cx = (i) => X0 + i * (CW + GAP) + CW / 2;
const lead = ['49', '38', '65', '97', '76', '13', '27'];
const done = ['13', '38', '65', '97', '76', '49', '27'];

const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
for (let i = 0; i < 7; i++) {
  // 上排：第 1 位是待填的位（brand 实线），第 6 位是本趟扫描选出的最小（amber 虚线），其余是扫过的范围（淡青）
  const isSlot = i === 0, isMin = i === 5;
  g.push(R(X0 + i * (CW + GAP), YA, CW, CH, {
    fill: isSlot ? 'var(--surface)' : isMin ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))'
      : 'color-mix(in srgb, var(--teal) 7%, var(--surface))',
    stroke: isSlot ? 'var(--brand)' : isMin ? 'var(--amber)' : 'var(--line-strong)',
    sw: isSlot ? 2.4 : isMin ? 2.2 : 1.4, rx: 10, dash: isMin ? '6 4' : null,
  }));
  g.push(R(X0 + i * (CW + GAP), YB, CW, CH, {
    fill: i === 0 ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))' : 'var(--surface)',
    stroke: i === 0 ? 'var(--amber)' : 'var(--line-strong)', sw: i === 0 ? 2.4 : 1.4, rx: 10,
  }));
}
// 第 6 位 <-> 第 1 位：一次对调（两条交叉直线，不是滑移）
g.push(arrow(cx(5) - 16, YA + CH + 4, cx(0) + 10, YB - 4, { stroke: 'var(--amber)', sw: 2.2 }));
g.push(arrow(cx(0) + 16, YA + CH + 4, cx(5) - 10, YB - 4, { stroke: 'var(--teal)', sw: 2.2 }));

g.push(T(X0, 78, '初始：一趟扫 7 格，只挑出最小的那一个', { size: 13, fill: 'var(--muted)', weight: 800 }));
g.push(T(1000, 186, '第 1 趟后：只换了 1 次（3 次移动）', { size: 13, fill: 'var(--muted)', weight: 800, anchor: 'end' }));
for (let i = 0; i < 7; i++) {
  g.push(T(cx(i), YA + 33, lead[i], {
    size: 20, weight: 900, anchor: 'middle', mono: true,
    fill: i === 5 ? 'var(--amber-ink)' : i === 0 ? 'var(--brand-ink)' : 'var(--ink)',
  }));
  g.push(T(cx(i), YB + 33, done[i], {
    size: 20, weight: 900, anchor: 'middle', mono: true,
    fill: i === 0 ? 'var(--amber-ink)' : i === 5 ? 'var(--teal-ink)' : 'var(--ink)',
  }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.4.1 简单选择排序</span>',
  '  </div>',
  '  <h1 class="title">简单选择排序：比较次数与初态无关</h1>',
  '  <p class="subtitle">每趟扫一遍只换一次；n(n-1)/2 次比较，一次都省不掉</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>n-1</b>趟收工</span><span class="sep"></span><span class="item"><b>1</b>次交换/趟</span><span class="sep"></span><span class="item"><b>O(1)</b>辅助空间</span></div>',
  '',
  '<div class="sec">① 一趟的动作：扫一遍、挑一个、换一次</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">上排淡青色是这一趟要扫的范围，虚线框是扫出来的最小值 13（第 6 位），粗靛框是它该去的位置（第 1 位）。两条交叉直线表示这两个位置直接对调 —— 整趟只有这一次交换，其余元素一格都不挪。</div></div>',
  '',
  '<div class="sec t">② 两个数分开记：比较恒定，移动很少</div>',
  '<div class="kvs">',
  '  <div class="k">一趟做什么</div><div class="v">第 i 趟在 <b>L[i..n]</b> 里扫出关键字最小的记录，直接和 <b>L(i)</b> 交换；换完前 i 个都已经在最终位置上</div>',
  '  <div class="k">比较次数</div><div class="v">与序列初态无关，恒为 <span class="fm">(n-1)+(n-2)+…+1 = n(n-1)/2</span> —— 已经排好序也一次不少</div>',
  '  <div class="k">移动次数</div><div class="v">每趟最多换一次，每次交换固定 3 次移动，总量 <span class="fm">≤ 3(n-1)</span>；正序时 min 就是 i，一次都不换，<b>0</b> 次</div>',
  '  <div class="k">时间复杂度</div><div class="v">比较次数占绝对主导且恒定，所以最好、最坏、平均都是 <b>O(n²)</b></div>',
  '  <div class="k">空间</div><div class="v">只用常数个辅助单元，<b>O(1)</b></div>',
  '  <div class="k">稳定性</div><div class="v"><b>不稳定</b>：最小值要跨过一串记录去做交换，同关键字的相对次序会被打乱。反例 {2,2,1} 一趟换完是 {1,2,2}，两个 2 的先后已经反了</div>',
  '  <div class="k">适用性</div><div class="v">顺序存储和链式存储都能用；<b>记录本身信息量大时</b>它比直接插入划算 —— 移动次数少</div>',
  '</div>',
  '',
  '<div class="sec t">③ 和直接插入排序比：它只在「移动」这一项上便宜</div>',
  '<div class="cmp">',
  '  <div>维度</div><div class="hh t">简单选择排序</div><div class="hh">直接插入排序</div>',
  '  <div>比较次数</div><div>恒 n(n-1)/2，与初态无关</div><div>正序只要 n-1 次，逆序要 n(n-1)/2 次，看初态</div>',
  '  <div>移动次数</div><div>≤ 3(n-1)：每趟最多换一次，正序时 0 次</div><div>与初态有关，基本有序时极少，逆序时每趟都要挪一串</div>',
  '  <div>时间复杂度</div><div>最好、最坏、平均全是 O(n²)</div><div>最好 O(n)，平均与最坏 O(n²)</div>',
  '  <div>辅助空间</div><div>O(1)</div><div>O(1)</div>',
  '  <div>稳定性</div><div>不稳定</div><div>稳定</div>',
  '  <div>谁更合适</div><div>记录本身信息量大（移动一次很贵）时更划算</div><div>序列已基本有序时更划算，能提前跑到 O(n)</div>',
  '</div>',
  '',
  '<div class="sec a">④ 三句常错</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>「比较次数随初态变」</i><b>恒定</b></div><span>不管输入是正序、逆序还是乱的，比较次数都是 n(n-1)/2。比较次数与初态无关的，就是它。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「移动少所以更快」</i><b>仍是 O(n²)</b></div><span>移动最多 3(n-1) 次确实不多，但 n(n-1)/2 次比较跑不掉，时间恒为 O(n²)，比 O(nlog₂n) 的算法慢一个量级。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「每趟换一次 = 稳定」</i><b>不稳定</b></div><span>换得少不等于不乱序：被选中的最小值要跨过同关键字的记录，跨过去次序就反了。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 简单选择排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-23-select-sort.html', page({
  title: '核心知识点 · 简单选择排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
const title = '简单选择排序：比较次数与初态无关';
console.log('title chars', [...title].length, 'sub chars', [...'每趟扫一遍只换一次；n(n-1)/2 次比较，一次都省不掉'].length, 'fig texts', 7 + 7 + 2);
