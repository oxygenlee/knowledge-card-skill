import { page, save } from '../lib/page.mjs';
import { T, R, L, path, svg, palette } from '../lib/svg.mjs';

const W = 1040, H = 380;
const g = [];
g.push(R(20, 20, 1000, 340, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const X0 = 42, CW = 56, GAP = 4, PITCH = CW + GAP, CY = 80, CH = 96;
const cx = (i) => X0 + i * PITCH + CW / 2;
const vals = ['空', '14', '01', '68', '27', '55', '19', '20', '84', '79', '23', '11', '10', '空', '空', '空'];

vals.forEach((v, i) => {
  const filled = v !== '空';
  g.push(R(X0 + i * PITCH, CY, CW, CH, {
    fill: filled ? palette.amber.fill : 'var(--surface-2)',
    stroke: filled ? 'var(--amber)' : 'var(--line-strong)',
    sw: filled ? 1.8 : 1.2, rx: 10,
  }));
});
g.push(path('M' + cx(15) + ',' + (CY + CH) + ' L' + cx(15) + ',300 L' + cx(0) + ',300 L' + cx(0) + ',' + (CY + CH + 6),
  { stroke: 'var(--brand)', sw: 1.8, cap: true, arrow: true }));
// 堆积区括号（不写字，由 figcap 说明）
const bx1 = cx(1) - CW / 2 - 2, bx2 = cx(12) + CW / 2 + 2;
g.push(L(bx1, 216, bx1, 224, { stroke: 'var(--amber)', sw: 1.6 }));
g.push(L(bx1, 224, bx2, 224, { stroke: 'var(--amber)', sw: 1.6, dash: '7 5' }));
g.push(L(bx2, 216, bx2, 224, { stroke: 'var(--amber)', sw: 1.6 }));

vals.forEach((v, i) => {
  const filled = v !== '空';
  g.push(T(cx(i), CY + 52, filled ? i + '·' + v : String(i), {
    size: 13, weight: 900, anchor: 'middle', mono: true,
    fill: filled ? 'var(--amber-ink)' : 'var(--muted)',
  }));
});

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.5.3 开放定址法</span>',
  '  </div>',
  '  <h1 class="title">线性探测：表尾回绕，堆积越积越长</h1>',
  '  <p class="subtitle">撞了往后挪一格，让出的空位又被别人占；雪球就这样滚起来</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>1,2,…,m−1</b>增量</span><span class="sep"></span><span class="item"><b>%m</b>回绕</span><span class="sep"></span><span class="item"><b>2.5</b>教材例 ASL</span></div>',
  '',
  '<div class="sec">① 12 个关键字连成一片，从 1 号挤到 12 号</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">表长 m = 16，H(key) = key % 13，格子里写的是「地址·关键字」。本来只该占 1、3、6、7、10、11 这几个落点，结果 1~12 被填成一整条连续区 —— 这就是堆积；底部箭头是探到表尾 15 之后回绕到 0 号地址。</div></div>',
  '',
  '<div class="sec t">② 探测序列与堆积怎么算出来</div>',
  '<div class="kvs">',
  '  <div class="k">探测序列</div><div class="v">初始地址 H₀ = H(key)；第 i 次撞上就换 <span class="fm">Hᵢ = (H(key) + dᵢ) % m</span>，一直试到某个 H_k 是空单元，那就是它的落脚点</div>',
  '  <div class="k">字母是什么</div><div class="v">H(key) = 散列函数算出的初始地址；dᵢ = 第 i 次探测的增量；m = 散列表表长；i = 1,2,…,k，且探测次数上限 <b>k ≤ m−1</b></div>',
  '  <div class="k">线性探测的增量</div><div class="v">dᵢ = <b>1,2,…,m−1</b>：撞了就顺序看下一个单元，探到表尾 m−1 之后回绕到 0 —— 只要表没满，一定能找到空位</div>',
  '  <div class="k">堆积怎么长出来</div><div class="v">本该落在 i 的同义词被存进 <b>i+1</b>，本来就该在 i+1 的元素被迫让到 <b>i+2</b>，一路顶下去；同义词挤走非同义词，查找就得多比好几下</div>',
  '  <div class="k">教材例 ASL</div><div class="v">(1×6 + 2 + 3×3 + 4 + 9) / 12 = 30 / 12 = <b>2.5</b>：6 个关键字一次就中，79 却要一路探到第 9 次</div>',
  '  <div class="k">删除只能打标记</div><div class="v">直接物理删除会<b>截断同义词的查找路径</b>，让后面的查找误判失败；必须留删除标记做逻辑删除，标记攒多了表就「看似满、其实空」</div>',
  '</div>',
  '',
  '<div class="sec a">③ 增量序列一换，性格就变</div>',
  '<div class="cols">',
  '  <div class="px p2"><div class="bhead"><i>线性探测</i><b>表未满必找到</b></div><span>增量 1,2,…,m−1 正好走遍所有偏移，只要还剩一个空位就一定能停下；代价是堆积。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>平方探测</i><b>m 须是 4k+3 的素数</b></div><span>增量取 1²、−1²、2²、−2²…，能打散堆积，但扫不全表 —— 至少还能覆盖一半地址空间。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>双散列法</i><b>增量 i·H₂(key)</b></div><span>第二个散列函数专门算「一跳多远」，步子随关键字变，不容易扎堆。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>伪随机序列法</i><b>dᵢ 取第 i 个伪随机数</b></div><span>增量由伪随机数生成器给出，看上去是随机乱跳，但同一序列是可复现的。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 开放定址法：线性探测与堆积</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-15-linear-probe.html', page({
  title: '核心知识点 · 开放定址法：线性探测与堆积',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-15-linear-probe.html');