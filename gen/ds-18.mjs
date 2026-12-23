import { page, save } from '../lib/page.mjs';
import { T, R, C, svg } from '../lib/svg.mjs';

// 形状：点阵（有序区逐趟扩大）
const W = 1040, H = 440;
const X0 = 240, DX = 110, RR = 20;
const RY = [96, 162, 228, 294, 360];
const vals = ['49', '38', '65', '97', '76'];
const seq = [49, 38, 65, 97, 76];
const rowLab = ['初始', 'i = 2', 'i = 3', 'i = 4', 'i = 5'];

// 逐趟把 seq[i] 插进前面的有序段，顺便算出它落在第几格
const states = [[49]];
for (let i = 1; i < seq.length; i++) {
  const a = states[i - 1].slice();
  let k = a.length;
  while (k > 0 && a[k - 1] > seq[i]) k--;
  a.splice(k, 0, seq[i]);
  states.push(a);
}
const insPos = states.map((a, r) => (r === 0 ? -1 : a.indexOf(seq[r])));
console.log('逐趟有序段: ' + states.map((a) => a.join(',')).join(' | '));
console.log('本趟插入下标: ' + insPos.join(','));

const cx = (c) => X0 + c * DX;
const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(48, 50, '初始序列 49 38 65 97 76：左边已经排好的一段叫有序区', { size: 13, fill: 'var(--muted)' }));

for (let r = 0; r < 5; r++) {
  g.push(R(205, RY[r] - 32, 55 + 110 * r, 64, { fill: 'color-mix(in srgb, var(--amber) 9%, var(--surface))', rx: 10 }));
}
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 5; c++) {
    const ordered = c <= r;
    g.push(C(cx(c), RY[r], RR, {
      fill: ordered ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))' : 'var(--surface)',
      stroke: ordered ? 'var(--amber)' : 'var(--line-strong)',
      sw: ordered ? 1.8 : 1.5,
    }));
  }
}
for (let r = 1; r < 5; r++) {
  g.push(C(cx(insPos[r]), RY[r], RR + 5, { fill: 'none', stroke: 'var(--brand)', sw: 2.6 }));
}
for (let c = 0; c < 5; c++) {
  g.push(T(cx(c), RY[0] + 6, vals[c], { size: 16, weight: 900, anchor: 'middle', mono: true, fill: 'var(--ink)' }));
}
for (let r = 0; r < 5; r++) {
  g.push(T(56, RY[r] + 6, rowLab[r], { size: 15, weight: 900, fill: r === 0 ? 'var(--ink)' : 'var(--ink-2)' }));
}
const lx = 780, ly = [120, 168, 216];
g.push(C(lx, ly[0], 13, { fill: 'color-mix(in srgb, var(--amber) 20%, var(--surface))', stroke: 'var(--amber)', sw: 1.8 }));
g.push(C(lx, ly[1], 13, { fill: 'var(--surface)', stroke: 'var(--line-strong)', sw: 1.5 }));
g.push(C(lx, ly[2], 18, { fill: 'none', stroke: 'var(--brand)', sw: 2.6 }));
g.push(T(802, ly[0] + 5, '已有序区', { size: 14, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(802, ly[1] + 5, '待排序区', { size: 14, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(802, ly[2] + 5, '本趟插入的元素', { size: 14, weight: 800, fill: 'var(--brand-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.2.1 直接插入排序</span>',
  '  </div>',
  '  <h1 class="title">直接插入排序：前面有序，插一个扩一格</h1>',
  '  <p class="subtitle">每趟只插一个，左边有序区就长一格；最后一趟插完全表有序</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>n−1</b>趟插入</span><span class="sep"></span><span class="item"><b>n(n−1)/2</b>最坏比较</span><span class="sep"></span><span class="item"><b>O(1)</b>辅助空间</span></div>',
  '',
  '<div class="sec">① 有序区从左往右长，每趟只插一个</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">每一行是一趟插入后的状态，左边的琥珀底色块就是有序区，一行比一行宽一格。亮圈是这一趟刚插进去的那个元素 —— 它不一定落在有序区最右边，具体位置由比较结果决定。</div></div>',
  '',
  '<div class="sec t">② 三个数怎么来的</div>',
  '<div class="kvs">',
  '  <div class="k">一趟三步</div><div class="v">①在 L[1..i−1] 里找 <b>L(i)</b> 的插入位置 k；②把 <b>L[k..i−1]</b> 整体后移一位；③把 L(i) 放进 k。比较从<b>后往前</b>做，遇到不大于它的元素就停</div>',
  '  <div class="k">趟数</div><div class="v">从 L(2) 开始插，共 <b>n−1</b> 趟；初始时把 L[1] 单独看成一个长度为 1 的有序子序列</div>',
  '  <div class="k">空间</div><div class="v">只用常数个辅助单元（A[0] 暂存待插元素兼当哨兵），空间复杂度 <b>O(1)</b>，属于原地排序</div>',
  '  <div class="k">最好情况</div><div class="v">表已正序：每趟只比 <b>1</b> 次、一个元素都不用挪，共 <b>n−1</b> 次比较，时间 <b>O(n)</b></div>',
  '  <div class="k">最坏情况</div><div class="v">表完全逆序：第 i 趟比较 <b>i−1</b> 次并移动 <b>i−1</b> 个元素，合计 <b>n(n−1)/2</b> 次，时间 <b>O(n²)</b>（不计与哨兵那次比较）</div>',
  '  <div class="k">平均情况</div><div class="v">元素随机排列时，比较次数与移动次数都约为 <b>n²/4</b>，量级仍是 <b>O(n²)</b></div>',
  '  <div class="k">哨兵省的是判断</div><div class="v">A[0] 暂存待插元素，从后往前比较时它自己会把循环挡停，于是每轮不必再判 <b>j</b> 会不会越界 —— 比较次数并没减少</div>',
  '  <div class="k">换到链表上</div><div class="v">链式存储时先断开、再顺着链找到位置插进去，<b>移动次数变成 0</b>，比较次数不变；只是定位时只能顺着链一个一个往后找</div>',
  '  <div class="k">稳定性与适用性</div><div class="v">从后往前比、找到位置才移动，相等元素不会越过彼此 → <b>稳定</b>；顺序存储和链式存储都能用，链表上不需要移动元素</div>',
  '</div>',
  '',
  '<div class="sec a">③ 它什么时候最好使</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>序列基本正序</i><b>趋近 O(n)</b></div><span>每趟要挪的元素很少、比较也少；希尔排序正是冲着这个特性去改造它的。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>元素个数很少</i><b>常数最小</b></div><span>只有比较和移动两种动作，没有递归、没有额外数组，小规模时反而最省。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>表是链式存储</i><b>只改指针</b></div><span>链式存储没法按下标随机访问，但插入时也不用后移元素，比顺序表省事。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 直接插入排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-18-insert-sort.html', page({
  title: '核心知识点 · 直接插入排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-18-insert-sort.html');
