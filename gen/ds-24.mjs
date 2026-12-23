import { page, save } from '../lib/page.mjs';
import { T, R, C, L, path, arrow, svg } from '../lib/svg.mjs';

/* 24 堆排序 —— 形状：树 + 点阵（完全二叉树与数组同构）
   信息关系 = 同一组数据"树上看父子、数组上看下标"，形状 = 树（完全二叉树）+ 点阵（层序数组）
   数值已用代码复算：教材 8.4.2 例 {53,17,78,09,45,65,87,32} 建大根堆结果为 87,45,78,32,17,65,53,09
   （逐趟：i=4 换 09/32；i=3 换 78/87；i=2 换 17/45；i=1 换 53/87 再沿 L(3) 换 53/78） */

const W = 1040, H = 434, NR = 23;
const lv = (d) => 64 + d * 60;
const nodes = [
  { i: 1, v: '87', x: 520, y: lv(0) },
  { i: 2, v: '45', x: 400, y: lv(1) }, { i: 3, v: '78', x: 640, y: lv(1) },
  { i: 4, v: '32', x: 300, y: lv(2) }, { i: 5, v: '17', x: 462, y: lv(2) },
  { i: 6, v: '65', x: 598, y: lv(2) }, { i: 7, v: '53', x: 740, y: lv(2) },
  { i: 8, v: '09', x: 268, y: lv(3) },
];
const byI = (k) => nodes.find((n) => n.i === k);
const tint = {
  1: { fill: 'color-mix(in srgb, var(--amber) 22%, var(--surface))', stroke: 'var(--amber)' },
  2: { fill: 'color-mix(in srgb, var(--teal) 16%, var(--surface))', stroke: 'var(--teal)' },
  3: { fill: 'color-mix(in srgb, var(--brand) 14%, var(--surface))', stroke: 'var(--brand)' },
  4: { fill: 'color-mix(in srgb, var(--muted) 14%, var(--surface))', stroke: 'var(--muted)' },
};
const tintOf = (k) => tint[k <= 1 ? 1 : k <= 3 ? 2 : k <= 7 ? 3 : 4];
const inkOf = (k) => (k === 1 ? 'var(--amber-ink)' : k <= 3 ? 'var(--teal-ink)' : k <= 7 ? 'var(--brand-ink)' : 'var(--muted)');

const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

// 树的边
for (const n of nodes) {
  if (n.i === 1) continue;
  const p = byI(Math.floor(n.i / 2));
  g.push(L(p.x, p.y + NR, n.x, n.y - NR, { stroke: 'var(--line-strong)', sw: 1.8 }));
}
// 树的结点
for (const n of nodes) {
  g.push(C(n.x, n.y, NR, { fill: tintOf(n.i).fill, stroke: tintOf(n.i).stroke, sw: n.i === 1 ? 2.6 : 1.9 }));
}
// 层序数组（下标从 1 开始，与结点一一对应）
const ACW = 104, AGAP = 15, AX0 = 52, AY = 300, ACH = 52;
const acx = (k) => AX0 + (k - 1) * (ACW + AGAP) + ACW / 2;
for (let k = 1; k <= 8; k++) {
  g.push(R(AX0 + (k - 1) * (ACW + AGAP), AY, ACW, ACH, {
    fill: k === 1 ? 'color-mix(in srgb, var(--amber) 20%, var(--surface))'
      : k <= 3 ? 'color-mix(in srgb, var(--teal) 9%, var(--surface))'
        : k <= 7 ? 'color-mix(in srgb, var(--brand) 7%, var(--surface))'
          : 'color-mix(in srgb, var(--muted) 10%, var(--surface))',
    stroke: k === 1 ? 'var(--amber)' : 'var(--line-strong)', sw: k === 1 ? 2.2 : 1.4, rx: 10,
  }));
}
// 堆顶 <-> 堆底：一次交换，最大值归位
g.push(path('M ' + acx(1) + ' 354 C 300 396, 740 396, ' + (acx(8) - 2) + ' 356', {
  stroke: 'var(--amber)', sw: 2.2, arrow: true, cap: true,
}));

// ——— 文字最后画
for (const n of nodes) {
  g.push(T(n.x, n.y + 8, n.v, { size: 19, weight: 900, anchor: 'middle', mono: true, fill: inkOf(n.i) }));
}
for (let k = 1; k <= 8; k++) {
  g.push(T(acx(k), AY + 33, nodes[k - 1].v, {
    size: 20, weight: 900, anchor: 'middle', mono: true, fill: inkOf(k),
  }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.4.2 堆排序</span>',
  '  </div>',
  '  <h1 class="title">堆排序：顶上换堆底，余下再下沉</h1>',
  '  <p class="subtitle">先自底向上建堆 O(n)；再反复「顶上换堆底 + 从根往下筛」n-1 趟</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>O(n)</b>建堆</span><span class="sep"></span><span class="item"><b>O(nlog₂n)</b>排序</span><span class="sep"></span><span class="item"><b>O(1)</b>空间</span></div>',
  '',
  '<div class="sec">① 同一棵树，两种存法：层序读出来就是数组</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">同一种颜色 = 同一层 = 数组里同一段下标。结点的编号就是数组下标：i 的双亲是 ⌊i/2⌋，左孩子 2i，右孩子 2i+1。橙色的 87 是堆顶最大值；下面那条弧是「堆顶和堆底交换」那一步，87 归位到数组末尾，换上去的原堆底 09 再沿子树往下筛。</div></div>',
  '',
  '<div class="sec t">② 两个阶段：建堆和「换走再下沉」</div>',
  '<div class="kvs">',
  '  <div class="k">什么叫大根堆</div><div class="v">n 个关键字序列 <b>L[1..n]</b> 满足 <span class="fm">L(i) ≥ L(2i) 且 L(i) ≥ L(2i+1)</span>（1 ≤ i ≤ ⌊n/2⌋）：根是全局最大，任意非根结点都不大于双亲。把两个 ≥ 换成 ≤ 就是小根堆</div>',
  '  <div class="k">为什么能塞进数组</div><div class="v">堆是一棵<b>完全二叉树</b>，按层序编号就是数组下标：i 的双亲 ⌊i/2⌋、左孩子 2i、右孩子 2i+1；n 个结点的最后一个分支结点是 <b>⌊n/2⌋</b></div>',
  '  <div class="k">建堆怎么走</div><div class="v">从 <b>i = ⌊n/2⌋</b> 往前到 i = 1：每个分支结点和左右孩子里<b>较大</b>的那个比，小了就换下去；换完可能破坏下层，得沿这条路径继续往下筛</div>',
  '  <div class="k">建堆的代价</div><div class="v">单次调整 O(h)，但绝大部分结点都在底层、下沉距离很短，总比较次数不超过 <b>4n</b> → 建堆是 <b>O(n)</b>，不是 O(nlog₂n)</div>',
  '  <div class="k">排序怎么走</div><div class="v">堆顶（最大值）与堆底交换，最大值归位；剩下 n-1 个从根向下筛一遍恢复堆性质；重复 n-1 趟，堆空即全部有序</div>',
  '  <div class="k">时间复杂度</div><div class="v">建堆 O(n) + n-1 次 O(log₂n) 的调整 → <b>最好、最坏、平均都是 O(nlog₂n)</b>，不会退化</div>',
  '  <div class="k">空间与稳定性</div><div class="v">只用常数个辅助单元 <b>O(1)</b>，比快排的递归栈省；调整时相等关键字会被换位，<b>不稳定</b>（L={1,2,2} 建堆可能变成 {2,1,2}）</div>',
  '  <div class="k">适用性</div><div class="v">靠完全二叉树的随机访问，只能用于<b>顺序存储</b>；Top-K 也用它 —— 1 亿个数里挑最大的 100 个，时间 O(nlog₂k)、空间 O(k)</div>',
  '</div>',
  '',
  '<div class="sec t">③ 大根堆和小根堆只差一个不等号</div>',
  '<div class="cmp">',
  '  <div>维度</div><div class="hh a">大根堆（大顶堆）</div><div class="hh t">小根堆（小顶堆）</div>',
  '  <div>定义</div><div>L(i) ≥ L(2i) 且 L(i) ≥ L(2i+1)</div><div>L(i) ≤ L(2i) 且 L(i) ≤ L(2i+1)</div>',
  '  <div>根是谁</div><div>全局最大值，一定在 L(1)</div><div>全局最小值，一定在 L(1)</div>',
  '  <div>排出来的次序</div><div>一趟趟换到堆底，从末尾往前填 → 得到<b>升序</b></div><div>同样换到堆底 → 得到<b>降序</b></div>',
  '  <div>建堆时怎么筛</div><div>和左右孩子里<b>较大</b>的那个比，小于它就换下去</div><div>和左右孩子里<b>较小</b>的那个比，大于它就换下去</div>',
  '</div>',
  '',
  '<div class="sec a">④ 三句常错</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>「建堆就要 O(nlog₂n)」</i><b>建堆是 O(n)</b></div><span>O(nlog₂n) 是<b>整个堆排序</b>的代价。建堆时底层结点居多、下沉距离短，总比较次数不超过 4n，是线性时间。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「堆就是一棵二叉排序树」</i><b>只保证父子有序</b></div><span>堆只约束「双亲 vs 孩子」，兄弟之间、左右子树之间没有任何大小关系，中序遍历也不是有序序列。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「堆排序和快排一样要额外空间」</i><b>只要 O(1)</b></div><span>换位就在原数组里做，不借辅助数组、也不用递归栈；快排平均要 O(log₂n) 的栈，堆排序确实更省。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 堆排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-24-heap-sort.html', page({
  title: '核心知识点 · 堆排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
const title = '堆排序：顶上换堆底，余下再下沉';
console.log('title chars', [...title].length, 'sub chars', [...'先自底向上建堆 O(n)；再反复「顶上换堆底 + 从根往下筛」n-1 趟'].length, 'fig texts', 8 + 8);
