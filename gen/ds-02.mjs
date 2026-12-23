import { page, save } from '../lib/page.mjs';
import { T, R, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 226;
const X0 = 47, CW = 130, GAP = 6, CY = 82, CH = 54;
const cx = (i) => X0 + i * (CW + GAP) + CW / 2;
const vals = ['key', '10', '20', '30', '40', '50', '60'];

const g = [];
g.push(R(20, 20, 1000, 186, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(arrow(985, 70, 112, 70, { stroke: 'var(--brand)', sw: 2.2 }));
g.push(T(548, 62, '从表尾往 0 号位找', { size: 12.5, anchor: 'middle', fill: 'var(--muted)', weight: 700 }));

for (let i = 0; i <= 6; i++) {
  const x = X0 + i * (CW + GAP);
  const isSent = i === 0;
  g.push(R(x, CY, CW, CH, {
    fill: isSent ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))' : 'var(--surface)',
    stroke: isSent ? 'var(--amber)' : 'var(--line-strong)',
    sw: isSent ? 2.2 : 1.4, rx: 10,
  }));
  g.push(T(cx(i), 118, vals[i], {
    size: 17, weight: 900, anchor: 'middle', mono: true,
    fill: isSent ? 'var(--amber-ink)' : 'var(--ink)',
  }));
}
for (let i = 1; i <= 6; i++) {
  g.push(T(cx(i), 160, String(7 - i), { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--amber-ink)' }));
}
g.push(T(cx(0), 182, '0 哨兵', { size: 12.5, weight: 800, anchor: 'middle', fill: 'var(--muted)' }));
g.push(T(cx(6), 182, '6 表尾', { size: 12.5, weight: 800, anchor: 'middle', fill: 'var(--muted)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.2.1 顺序查找</span>',
  '  </div>',
  '  <h1 class="title">顺序查找：哨兵只省越界判断</h1>',
  '  <p class="subtitle">成功 (n+1)/2 次、失败 n+1 次，一次都没少；换来的是随便什么存储都能用</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>(n+1)/2</b>成功</span><span class="sep"></span><span class="item"><b>n+1</b>失败</span><span class="sep"></span><span class="item"><b>0</b>次越界判断</span></div>',
  '',
  '<div class="sec">① 表尾往 0 号位走，第 i 个元素要比几次</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">下标 0 存的是待查关键字本身，所以循环一定停在这里 —— 这就是哨兵。格子上方的箭头是扫描方向，格子下方的数字是「查到第 i 个元素要比较的次数」，越往左越大，正是它慢的原因。</div></div>',
  '',
  '<div class="sec t">② 三个数怎么来的</div>',
  '<div class="kvs">',
  '  <div class="k">哨兵放哪</div><div class="v">先把待查的 <b>key</b> 存进 <code>ST.elem[0]</code>，再从 <code>TableLen</code> 往前扫，靠「总有一个元素等于 key」保证循环自己停下</div>',
  '  <div class="k">省的是什么</div><div class="v">每轮循环原本要判 <code>i ≥ 0</code> 会不会越界，现在判断全省了 —— <b>比较次数一次没少</b>，省的只是每轮那一次判断</div>',
  '  <div class="k">成功 ASL</div><div class="v">定位第 i 个元素要比 <b>n−i+1</b> 次，等概率时 <span class="fm">ASL成功 = (1/n)Σ(n−i+1) = (n+1)/2</span></div>',
  '  <div class="k">失败 ASL</div><div class="v">与 n 个元素全比完，最后还要和哨兵比一次，所以是 <b>n+1</b> 次 —— 不是 n 次</div>',
  '  <div class="k">概率不等时</div><div class="v">把查找概率大的记录往前挪，ASL 能低于 (n+1)/2；题目不说明就按等概率算</div>',
  '</div>',
  '',
  '<div class="sec a">③ 它什么时候反而是对的</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>表存在链表里</i><b>只能用它</b></div><span>折半查找要按下标随机访问中间元素，链表做不到；链式存储只剩顺序查找一条路。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>表是乱序的</i><b>不用先排序</b></div><span>不要求关键字有序，这是它相对折半、分块唯一的硬优势：零预处理。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>表很大</i><b>平均扫一半</b></div><span>n 大时 ASL 是 O(n)，比折半的 O(log₂n) 差一个量级；表大又有序就该换折半或散列。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 顺序查找与哨兵</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-02-seq-search.html', page({
  title: '核心知识点 · 顺序查找与哨兵',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-02-seq-search.html');
