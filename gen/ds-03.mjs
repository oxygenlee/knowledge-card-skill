import { page, save } from '../lib/page.mjs';
import { T, R, C, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 320;
const CR = 24, DX = 128, DY = 28, X0 = 148, Y0 = 76;
const SQW = 92, SQH = 32, SQDY = 44, SQDX = 58;
const cx = (i) => X0 + i * DX;
const cy = (i) => Y0 + i * DY;
const sqx = (j) => (j < 6 ? cx(j) - SQDX : cx(5) + SQDX);
const sqy = (j) => cy(Math.min(j, 5)) + SQDY;
const vals = ['10', '20', '30', '40', '50', '60'];
const cnts = ['1', '2', '3', '4', '5', '6', '6'];

const g = [];
g.push(R(20, 20, 1000, 280, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 48, '有序表 10,20,30,40,50,60 —— 从前往后一个一个比，每往下一层多比一次', { size: 13, fill: 'var(--muted)' }));

for (let i = 0; i < 5; i++) {
  g.push(L(cx(i) + CR, cy(i) + 4, cx(i + 1) - CR, cy(i + 1) - 4, { stroke: 'var(--line-strong)', sw: 1.8 }));
}
for (let j = 0; j < 7; j++) {
  g.push(L(cx(Math.min(j, 5)), cy(Math.min(j, 5)) + CR, sqx(j), sqy(j) - SQH / 2, { stroke: 'var(--line-strong)', sw: 1.3, dash: '5 4' }));
}
for (let i = 0; i < 6; i++) {
  g.push(C(cx(i), cy(i), CR, { fill: 'color-mix(in srgb, var(--brand) 12%, var(--surface))', stroke: 'var(--brand)', sw: 1.8 }));
  g.push(T(cx(i), cy(i) + 6, vals[i], { size: 15, weight: 900, anchor: 'middle', fill: 'var(--brand-ink)' }));
}
for (let j = 0; j < 7; j++) {
  g.push(R(sqx(j) - SQW / 2, sqy(j) - SQH / 2, SQW, SQH, {
    fill: 'color-mix(in srgb, var(--amber) 14%, var(--surface))', stroke: 'var(--amber)', sw: 1.4, rx: 6, dash: '6 4',
  }));
  g.push(T(sqx(j), sqy(j) + 5, cnts[j], { size: 14, weight: 900, anchor: 'middle', mono: true, fill: 'var(--amber-ink)' }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.2.1 顺序查找</span>',
  '  </div>',
  '  <h1 class="title">有序表顺序查找：失败也能提前停</h1>',
  '  <p class="subtitle">成功仍 (n+1)/2；失败靠 n+1 个虚结点算，n=6 降到 3.86 次</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>(n+1)/2</b>成功不变</span><span class="sep"></span><span class="item"><b>n+1</b>个失败结点</span><span class="sep"></span><span class="item"><b>3.86</b>次失败（n=6）</span></div>',
  '',
  '<div class="sec">① 判定树：圆是真元素，方是失败结点</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">横向从左到右就是查找走的次序，每往右一层比较次数加一。7 个方框依次对应 (-∞,10)、(10,20)、(20,30)、(30,40)、(40,50)、(50,60)、(60,∞)；方框里的数字是走到它要比较几次 —— 正好等于父结点（左边那个圆）的层数。</div></div>',
  '',
  '<div class="sec t">② 三个数怎么来的</div>',
  '<div class="kvs">',
  '  <div class="k">为什么能停</div><div class="v">查到第 i 个时若发现 <b>xᵢ &lt; key</b> 且 <b>xᵢ₊₁ &gt; key</b>，就能断定不存在 —— 后面的元素只会更大，不用再往后扫</div>',
  '  <div class="k">失败次数怎么数</div><div class="v">走到某个失败结点用掉的比较次数 = 它父结点（路径上最后一个真实元素）所在的层数，不是结点总数</div>',
  '  <div class="k">失败 ASL</div><div class="v">等概率时 <span class="fm">ASL失败 = (1+2+…+n + n) / (n+1) = n/2 + n/(n+1)</span>，多出来的那个 <b>n</b> 是最后一个圆右侧那个方框</div>',
  '  <div class="k">n=6 代进去</div><div class="v">(1+2+3+4+5+6+6)/7 = <b>27/7 ≈ 3.86</b>，一般线性表的顺序查找失败要 n+1 = 7 次，省在这</div>',
  '  <div class="k">没省的部分</div><div class="v">成功 ASL 仍是 <b>(n+1)/2</b> —— 提前停只在查找失败时才有用，成功时该扫几个还是几个</div>',
  '</div>',
  '',
  '<div class="sec a">③ 这三句都是错的</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>「有序就能折半」</i><b>不行</b></div><span>折半要按下标随机访问中间元素，只能是顺序表；有序链表照样只能顺序查找，只是能提前停。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「这棵判定树是平衡的」</i><b>斜链</b></div><span>每层只有一个真结点，是一条向右的斜链；<b>折半查找</b>的判定树才是平衡二叉树。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「方框也是表中元素」</i><b>虚构</b></div><span>n 个元素对应 n+1 个空结点，实际并不存在，只是把「落在哪段区间」画清楚好数比较次数。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 有序表的顺序查找</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-03-ordered-seq-search.html', page({
  title: '核心知识点 · 有序表的顺序查找',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-03-ordered-seq-search.html');
