import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

// 形状：条形（比较次数 vs 移动次数）
const W = 1040, H = 412;
const BARX = 340, MAXLEN = 600, BH = 36;
const RY = [104, 172, 240, 308];
const N = 256;
const cmpWorst = (N * (N - 1)) / 2;
const cmpHalf = Math.round(N * Math.log2(N));
console.log('n=' + N + ' 比较最坏 n(n-1)/2 = ' + cmpWorst + '；折半比较约 n*log2(n) = ' + N + '*' + Math.log2(N) + ' = ' + cmpHalf);

const bars = [
  { lab: '直接插入 · 比较', v: cmpWorst, tone: 'amber' },
  { lab: '折半插入 · 比较', v: cmpHalf, tone: 'teal' },
  { lab: '直接插入 · 移动', v: cmpWorst, tone: 'amber' },
  { lab: '折半插入 · 移动', v: cmpWorst, tone: 'amber' },
];
const tone = {
  brand: { fill: 'color-mix(in srgb, var(--brand) 20%, var(--surface))', stroke: 'var(--brand)', ink: 'var(--brand-ink)' },
  teal: { fill: 'color-mix(in srgb, var(--teal) 22%, var(--surface))', stroke: 'var(--teal)', ink: 'var(--teal-ink)' },
  amber: { fill: 'color-mix(in srgb, var(--amber) 22%, var(--surface))', stroke: 'var(--amber)', ink: 'var(--amber-ink)' },
};

const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(48, 50, '把一次插入的代价拆成两半：找位置靠比较，腾位置靠移动', { size: 13, fill: 'var(--muted)' }));

g.push(L(BARX, 88, BARX, 352, { stroke: 'var(--line-strong)', sw: 1.4 }));
const len = bars.map((b) => Math.max(6, Math.round((MAXLEN * b.v) / cmpWorst)));
bars.forEach((b, i) => {
  const t = tone[b.tone];
  g.push(R(BARX, RY[i], len[i], BH, { fill: t.fill, stroke: t.stroke, sw: 1.4, rx: 8 }));
});
bars.forEach((b, i) => {
  g.push(T(56, RY[i] + 23, b.lab, { size: 15, weight: 900, fill: 'var(--ink)' }));
  g.push(T(BARX + len[i] + 14, RY[i] + 24, (i === 1 ? '约 ' : '') + String(b.v), {
    size: 15, weight: 900, mono: true, fill: tone[b.tone].ink,
  }));
});
console.log('条长: ' + len.join(', '));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.2.2 折半插入排序</span>',
  '  </div>',
  '  <h1 class="title">折半插入排序：比较省了，移动没省</h1>',
  '  <p class="subtitle">比的次数降了，挪的次数一点没变，总时间还是 O(n²)</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>O(nlog₂n)</b>比较</span><span class="sep"></span><span class="item"><b>n(n−1)/2</b>移动没变</span><span class="sep"></span><span class="item"><b>O(n²)</b>总时间</span></div>',
  '',
  '<div class="sec">① 只有「比较」那一半被压下来了</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">n = 256 时把整个排序要做的次数分开记：折半插入的比较（青条）约 2048 次，直接插入最坏要 32640 次；可两条移动都是 32640 次，一根没短。总时间由长条决定，所以还是 O(n²)。</div></div>',
  '',
  '<div class="sec t">② 改的到底是哪一步</div>',
  '<div class="kvs">',
  '  <div class="k">和直接插入的唯一区别</div><div class="v">趟数、移动次数、辅助空间全都一样，只有「找位置」这一步从顺序查找换成了<b>折半查找</b></div>',
  '  <div class="k">改进思路</div><div class="v">直接插入边比较边移动；折半插入把两件事拆开 —— 先用<b>折半查找</b>定出插入位置，再把这些元素一次性后移，空出位置</div>',
  '  <div class="k">比较次数</div><div class="v">第 i 个待插元素在长度为 <b>i−1</b> 的有序子表里折半，总比较次数约 <b>O(nlog₂n)</b>，只与元素个数 n 有关，<b>与初态无关</b></div>',
  '  <div class="k">移动次数</div><div class="v">位置定好后仍要把 L[k..i−1] 整体后移一位，移动次数与直接插入<b>完全相同</b>，取决于初始序列的有序程度</div>',
  '  <div class="k">时间复杂度</div><div class="v">比较降了、移动没降，n 大时移动占主导，总时间仍为 <b>O(n²)</b>；O(nlog₂n) 只是其中比较那半项的量级</div>',
  '  <div class="k">空间与稳定性</div><div class="v">仅用常数个辅助单元，空间复杂度 <b>O(1)</b>；插入时不会越过相等元素，排序<b>稳定</b></div>',
  '  <div class="k">比较与初态无关的后果</div><div class="v">输入已经基本有序时，直接插入的比较次数能掉到 <b>O(n)</b>，折半插入一次也省不下来</div>',
  '  <div class="k">适用性</div><div class="v">折半必须能按下标随机访问中间元素，所以只能用于<b>顺序存储</b>的线性表，链表上做不了</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三句话都错在哪</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>「比较少了就更快」</i><b>不一定</b></div><span>移动仍占 O(n²) 的大头，n 一大，省下的比较就被移动淹没，整体加速有限。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「总趟数变少了」</i><b>一样 n−1 趟</b></div><span>它和直接插入都是 n−1 趟，变的只是「找位置」这一步用的方法。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>「和初态完全无关」</i><b>只有比较</b></div><span>比较次数只看 n；移动次数、以及要不要移动，仍然看初始序列是否已基本有序。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 折半插入排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-19-binsert-sort.html', page({
  title: '核心知识点 · 折半插入排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-19-binsert-sort.html');
