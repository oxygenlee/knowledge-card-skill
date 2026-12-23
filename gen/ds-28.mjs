import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 490;
const BW = 80, GAP = 40, X0 = 300;
const xc = (i) => X0 + i * (BW + GAP) + BW / 2;
const BASE_A = 200, BASE_B = 430;
const cnt = [1, 0, 2, 2, 1];        // 计数：A={2,4,3,0,2,3}
const cum = [1, 1, 3, 5, 6];        // 累加：小于或等于 x 的总数
const HA = 30, HB = 30;   // 两排共用同一刻度，柱子高度可以直接比

const g = [];
g.push(R(20, 20, 1000, 450, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

// ① 计数数组（高度 = 出现次数）
g.push(T(52, 108, '计数 C[x]：', { size: 13, weight: 900, fill: 'var(--amber-ink)' }));
g.push(T(52, 128, '值 x 出现几次', { size: 13, weight: 800, fill: 'var(--muted)' }));
g.push(L(250, BASE_A, 940, BASE_A, { stroke: 'var(--line-strong)', sw: 1.4 }));
for (let i = 0; i < 5; i++) {
  const h = cnt[i] * HA;
  if (h > 0) {
    g.push(R(xc(i) - BW / 2, BASE_A - h, BW, h, {
      fill: 'color-mix(in srgb, var(--amber) 20%, var(--surface))',
      stroke: 'var(--amber)', sw: 1.6, rx: 8,
    }));
  } else {
    g.push(R(xc(i) - BW / 2, BASE_A - 3, BW, 3, { fill: 'var(--line-strong)', rx: 2 }));
  }
}

// ② 累加后的计数数组（高度 = 小于或等于 x 的总数）
g.push(T(52, 292, '累加后 C[x]：', { size: 13, weight: 900, fill: 'var(--brand-ink)' }));
g.push(T(52, 312, '小于或等于 x 的总数', { size: 13, weight: 800, fill: 'var(--muted)' }));
g.push(L(250, BASE_B, 940, BASE_B, { stroke: 'var(--line-strong)', sw: 1.4 }));
for (let i = 0; i < 5; i++) {
  const h = cum[i] * HB;
  g.push(R(xc(i) - BW / 2, BASE_B - h, BW, h, {
    fill: 'color-mix(in srgb, var(--brand) 18%, var(--surface))',
    stroke: 'var(--brand)', sw: 1.8, rx: 8,
  }));
  g.push(T(xc(i), BASE_B - h - 11, String(cum[i]), { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--brand-ink)' }));
}

// ③ 下标（就是元素值）
for (let i = 0; i < 5; i++) {
  g.push(T(xc(i), BASE_B + 26, String(i), { size: 14, weight: 900, anchor: 'middle', mono: true, fill: 'var(--muted)' }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">*8.5.3 计数排序</span>',
  '  </div>',
  '  <h1 class="title">计数排序：数次数、累加成位置</h1>',
  '  <p class="subtitle">C[x] 先数出现几次，再累加成「小于或等于 x 的总数」；从后往前回填才稳定</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>O(n+k)</b>总时间</span><span class="sep"></span><span class="item"><b>O(k)</b>辅助（不算 B）</span><span class="sep"></span><span class="item"><b>稳定</b>从后往前回填</span></div>',
  '',
  '<div class="sec">① 两根柱子的高度：先数次数，再累加成位置</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">两排柱子共用同一个高度刻度，可以直接比高低。横轴下标就是元素值 x，取 0~4（k = 5）；以 A = 2,4,3,0,2,3 为例：上排高度是该值出现的次数，下排是累加后「小于或等于 x 的总数」，这个数正好是 x 在有序序列里最后能站的位置。</div></div>',
  '',
  '<div class="sec t">② 四个循环各干什么</div>',
  '<div class="kvs">',
  '  <div class="k">核心思想</div><div class="v">对每个元素 x，统计<b>小于 x</b> 的元素个数，就知道它该排第几位：有 8 个元素比它小，它就排第 9 位</div>',
  '  <div class="k">两个辅助数组</div><div class="v"><code>B[n]</code> 放排好序的结果，<code>C[k]</code> 放计数值；C 的<b>下标就是元素值</b>，这是它能线性时间的前提</div>',
  '  <div class="k">四个循环</div><div class="v">①C 全部清零 O(k)；②扫 A 把 C[A[i]] 加 1 O(n)；③把 C 前缀累加 O(k)；④从后往前把 A[i] 放进 <code>B[C[A[i]]−1]</code> 并让 C[A[i]] 减 1 O(n)</div>',
  '  <div class="k">累加后是什么</div><div class="v">C[x] 变成<b>小于或等于 x 的元素总数</b>，也就是 x 在有序序列里<b>最后可能出现的位置</b>（从 1 开始计数）</div>',
  '  <div class="k">时间</div><div class="v">两个 k 的循环加两个 n 的循环，<span class="fm">O(n+k)</span>；当 k = O(n) 时就是线性时间 O(n)</div>',
  '  <div class="k">空间</div><div class="v">输出数组 B 长 n、计数数组 C 长 k，一起是 <b>O(n+k)</b>；不把输出数组当辅助空间时是 <b>O(k)</b></div>',
  '  <div class="k">稳定性</div><div class="v">第 4 个循环<b>从后往前</b>扫 A，每放一个就把对应计数减 1，先出现的相同元素仍在前面，所以稳定</div>',
  '  <div class="k">适用性</div><div class="v">只适用于<b>顺序存储</b>的线性表，元素要非负整数、取值范围 0~k−1 不宜太大；k 比 O(nlog₂n) 还大时反而不如快排、堆排序</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三处最容易想歪</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>以为它靠比较大小</i><b>靠下标</b></div><span>它用元素值直接当数组下标，位置由「数出来多少个」决定，一个关键字之间的比较都不做。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>以为回填正着扫也行</i><b>必须从后往前</b></div><span>正着扫会把相同元素的先后顺序颠倒；从后往前扫加上计数递减，才保住稳定性。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>以为取值范围多大都行</i><b>k 太大会翻车</b></div><span>空间要 O(n+k)：k 远大于 n 时大部分计数格是空的，还不如用快排、堆排序这类比较排序。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 计数排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-28-counting-sort.html', page({
  title: '核心知识点 · 计数排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-28-counting-sort.html');
