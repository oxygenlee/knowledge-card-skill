import { page, save } from '../lib/page.mjs';
import { T, R, C, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 380;
const R0 = 24;
const g = [];
g.push(R(20, 20, 1000, 340, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 50, 'n = 7 的判定树：圆是表中的元素，往下多走一层就多比一次', { size: 13, fill: 'var(--muted)' }));

const N = {
  4: [560, 110], 2: [380, 196], 6: [740, 196],
  1: [270, 282], 3: [490, 282], 5: [630, 282], 7: [850, 282],
};
const EDGES = [[4, 2], [4, 6], [2, 1], [2, 3], [6, 5], [6, 7]];
const TRAIL = [[4, 2], [2, 1]];
const on = [4, 2, 1];

const seg = (a, b, o) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  return L(a[0] + dx / d * R0, a[1] + dy / d * R0, b[0] - dx / d * R0, b[1] - dy / d * R0, o);
};
for (const [p, q] of EDGES) g.push(seg(N[p], N[q], { stroke: 'var(--line-strong)', sw: 1.8 }));
for (const [p, q] of TRAIL) g.push(seg(N[p], N[q], { stroke: 'var(--amber)', sw: 2.8, cap: 'round' }));

for (const k of [1, 2, 3, 4, 5, 6, 7]) {
  const [x, y] = N[k];
  const hit = on.includes(k);
  g.push(C(x, y, R0, {
    fill: hit ? 'color-mix(in srgb, var(--amber) 22%, var(--surface))' : 'color-mix(in srgb, var(--brand) 12%, var(--surface))',
    stroke: hit ? 'var(--amber)' : 'var(--brand)', sw: hit ? 2.8 : 1.8,
  }));
  g.push(T(x, y + 6, String(k), { size: 16, weight: 900, anchor: 'middle', fill: hit ? 'var(--amber-ink)' : 'var(--brand-ink)' }));
}
for (const leaf of [270, 490, 630, 850]) {
  for (const cx of [leaf - 46, leaf + 46]) {
    g.push(R(cx - 17, 318, 34, 22, { fill: 'color-mix(in srgb, var(--rose) 12%, var(--surface))', stroke: 'var(--rose)', sw: 1.2, rx: 5, dash: '5 3' }));
  }
}
g.push(T(800, 60, '琥珀 = 查 key = 1 走的路径', { size: 13, fill: 'var(--amber-ink)' }));
g.push(T(56, 115, '1 次', { size: 13, weight: 900, mono: true, fill: 'var(--muted)' }));
g.push(T(56, 201, '2 次', { size: 13, weight: 900, mono: true, fill: 'var(--muted)' }));
g.push(T(56, 287, '3 次', { size: 13, weight: 900, mono: true, fill: 'var(--muted)' }));
g.push(T(596, 104, '区间 1~7', { size: 13, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(416, 190, '区间 1~3', { size: 13, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(240, 287, '区间 1~1', { size: 13, weight: 800, anchor: 'end', fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.2.2 折半查找</span>',
  '  </div>',
  '  <h1 class="title">折半查找：树高就是最多比较次数</h1>',
  '  <p class="subtitle">区间折一半比较次数加一，最坏 ⌈log₂(n+1)⌉ 次</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>⌈log₂(n+1)⌉</b>最多比较次数</span><span class="sep"></span><span class="item"><b>n+1</b>个失败结点</span><span class="sep"></span><span class="item"><b>O(log₂n)</b>时间</span></div>',
  '',
  '<div class="sec">① 每比一次，待查区间就砍掉一半</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">查 key = 1 时，区间从 1~7 缩到 1~3 再缩到 1~1，第三次比较就在第三层落地 —— 走几层就比较几次。底层 8 个虚线空框是失败结点（n = 7 对应 n+1 = 8 个），走到它的比较次数等于它父结点所在层数。</div></div>',
  '',
  '<div class="sec t">② 判定树上的四个数</div>',
  '<div class="kvs">',
  '  <div class="k">前提</div><div class="v">仅适用于<b>关键字有序的顺序表</b>：要能按下标随机访问中间元素，链式存储做不到</div>',
  '  <div class="k">一次比较</div><div class="v">mid = ⌊(low+high)/2⌋，拿 key 和 elem[mid] 比：相等即成功；key 偏小 → high = mid−1 去前半段；key 偏大 → low = mid+1 去后半段</div>',
  '  <div class="k">取整方式</div><div class="v">mid 向下取整、向上取整都可以，但同一次查找必须始终采用同一种，否则路径会乱</div>',
  '  <div class="k">判定树</div><div class="v">圆 = 表中真实存在的元素（n 个），方 = 失败结点（n+1 个虚构空结点）；任一结点大于左子树全部结点、小于右子树全部结点，所以它同时是一棵二叉排序树，并且是一棵<strong>平衡二叉树</strong></div>',
  '  <div class="k">成功次数</div><div class="v">从根到目的结点的路径上的结点数，也就是该结点所在的层数</div>',
  '  <div class="k">失败次数</div><div class="v">从根到失败结点<b>父结点</b>的路径上的结点数 —— 不是结点总数，也不是树高</div>',
  '  <div class="k">最多次数</div><div class="v">比较次数不超过判定树的高度 <b>h</b>；n 个元素时 h = <b>⌈log₂(n+1)⌉</b>，所以时间复杂度为 O(log₂n)</div>',
  '  <div class="k">ASL</div><div class="v">等概率时 <span class="fm">ASL成功 = (1/n)Σ li</span>（li = 第 i 个元素所在层数）；n = 7 时 (1×1+2×2+3×4)/7 = 17/7 ≈ <b>2.43</b></div>',
  '</div>',
  '',
  '<div class="sec a">③ 三句最容易记反的话</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>链表也能折半</i><b>只能顺序表</b></div><span>折半必须能一步跳到 mid，链表只能从表头一个个走；有序链表仍只能顺序查找，只是失败时能提前停。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>判定树随便长</i><b>一定平衡</b></div><span>每次都取中点，左右子树的结点数最多差 1，所以判定树必然平衡，树高被 ⌈log₂(n+1)⌉ 卡住。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>最坏要 n 次</i><b>最多 ⌈log₂(n+1)⌉</b></div><span>每比一次区间砍半，n = 7 时最多 3 次；而顺序查找最坏要 7 次，差的正好是一个数量级。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 折半查找与判定树</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-04-binary-search.html', page({
  title: '核心知识点 · 折半查找与判定树',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-04-binary-search.html');
