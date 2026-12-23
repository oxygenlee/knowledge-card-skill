import { page, save } from '../lib/page.mjs';
import { T, R, svg } from '../lib/svg.mjs';

// 形状：两条序列对照（稳定 / 不稳定）
const W = 1040, H = 424;
const CW = 150, CH = 66;
const CX = [210, 382, 554];
const RY = [88, 190, 292];
const rows = [
  ['49₁', '27', '49₂'],
  ['27', '49₁', '49₂'],
  ['27', '49₂', '49₁'],
];
const rowLab = ['排序前', '稳定', '不稳定'];
const rowInk = ['var(--ink)', 'var(--teal-ink)', 'var(--rose-ink)'];
const rowLine = ['var(--line-strong)', 'var(--teal)', 'var(--rose)'];

const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(48, 52, '下标 1、2 是两个不同的记录，它们的关键字都是 49', { size: 13, fill: 'var(--muted)' }));

for (let r = 0; r < 3; r++) {
  g.push(T(60, RY[r] + 42, rowLab[r], { size: 17, weight: 900, fill: rowInk[r] }));
  for (let c = 0; c < 3; c++) {
    const isKey = rows[r][c].indexOf('49') === 0;
    g.push(R(CX[c], RY[r], CW, CH, {
      fill: isKey ? 'color-mix(in srgb, var(--amber) 18%, var(--surface))' : 'var(--surface)',
      stroke: isKey ? 'var(--amber)' : rowLine[r],
      sw: isKey ? 2.2 : 1.4,
      rx: 10,
    }));
  }
}
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    const isKey = rows[r][c].indexOf('49') === 0;
    g.push(T(CX[c] + CW / 2, RY[r] + 42, rows[r][c], {
      size: 20, weight: 900, anchor: 'middle', mono: true,
      fill: isKey ? 'var(--amber-ink)' : 'var(--ink)',
    }));
  }
}
g.push(T(740, RY[1] + 41, '49₁ 仍排在 49₂ 前面', { size: 15, weight: 900, fill: 'var(--teal-ink)' }));
g.push(T(740, RY[2] + 41, '49₂ 跑到了 49₁ 前面', { size: 15, weight: 900, fill: 'var(--rose-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.1 排序的基本概念</span>',
  '  </div>',
  '  <h1 class="title">排序稳定性：相等元素次序不变</h1>',
  '  <p class="subtitle">相等的两个元素，排完谁在前还谁在前；反了就是不稳定的</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>相对次序</b>不变才是稳定</span><span class="sep"></span><span class="item"><b>1 组</b>反例就能推翻</span><span class="sep"></span><span class="item"><b>关键字不重复</b>时无意义</span></div>',
  '',
  '<div class="sec">① 两条序列对照：稳定与不稳定差在谁先谁后</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">同一组记录两种排法：下标 1 与下标 2 的关键字都是 49，只有先后不同。稳定排法里 49₁ 仍在 49₂ 前面，不稳定排法里两者对调 —— 值的序列一模一样，记录的身份次序反了。</div></div>',
  '',
  '<div class="sec t">② 定义、判据与边界</div>',
  '<div class="kvs">',
  '  <div class="k">排序的定义</div><div class="v">输入 n 个记录 <b>R₁…Rₙ</b>，关键字 <b>k₁…kₙ</b>；输出这些记录的一个重排，使 <b>k′₁ ≤ k′₂ ≤ … ≤ k′ₙ</b> —— 排序只改记录次序，不改记录内容</div>',
  '  <div class="k">默认从小到大</div><div class="v">书里凡未特殊注明，默认排序结果就是<b>非递减</b>有序序列；式中的「≤」可以按需要换成别的比较关系</div>',
  '  <div class="k">稳定的定义</div><div class="v">待排表中有两个元素 <b>Rᵢ</b> 与 <b>Rⱼ</b>，关键字分别是 <b>keyᵢ</b>、<b>keyⱼ</b>；若 keyᵢ = keyⱼ 且排序前 Rᵢ 在 Rⱼ 之前，排序后 Rᵢ 仍在 Rⱼ 之前 → 稳定，否则不稳定</div>',
  '  <div class="k">推翻只要一组</div><div class="v">判定不稳定不必证明所有情况，只需举出<b>一组</b>关键字实例，让相等元素的相对次序反了即可</div>',
  '  <div class="k">不衡量优劣</div><div class="v">稳定性只是算法的性质之一，<b>不能用来衡量算法优劣</b>；待排序关键字互不重复时排序结果唯一，稳定性就无关紧要</div>',
  '  <div class="k">内部与外部</div><div class="v">元素全程在内存里参与排序叫<b>内部排序</b>；装不下、要反复在内、外存之间交换数据叫<b>外部排序</b></div>',
  '  <div class="k">两大基本操作</div><div class="v">内部排序靠<b>比较</b>关键字定次序、靠<b>移动</b>元素就位；时间复杂度主要就看这两项的次数量级</div>',
  '  <div class="k">另一条独立性质</div><div class="v">每趟能否把某个元素放到<b>最终位置</b>与稳定性无关：插入类每趟只让左端一小段局部有序，冒泡、简单选择、堆、快速才每趟定一个终位</div>',
  '</div>',
  '',
  '<div class="sec a">③ 它属于哪一类排序</div>',
  '<div class="cols3">',
  '  <div class="px p3"><div class="bhead"><i>五大类</i><b>按手段分</b></div><span>插入、交换、选择、归并、基数排序；前四类都靠比较关键字，基数排序按位分配-收集，是典型的非比较排序。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>多数只认顺序表</i><b>链表受限</b></div><span>大多数内部排序算法更适用于顺序存储的线性表；链表上定位元素只能顺着链往后面找。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>拓扑排序不算</i><b>不满足定义</b></div><span>它把有向图结点排成线性序列，不满足「按关键字重排记录」这条定义，不属于这里说的内部排序。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 排序的基本概念与稳定性</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-17-sort-stability.html', page({
  title: '核心知识点 · 排序的基本概念与稳定性',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-17-sort-stability.html');
