import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 420;
const CW = 72, GAP = 8, X0 = 220;
const xc = (i) => X0 + i * (CW + GAP) + CW / 2;   // i = 0..6 格中心

// 每层的段：[左格下标, 右格下标, 文字]
const L0 = ['49', '38', '65', '97', '76', '13', '27'];
const L1 = [[0, 1, '38 49'], [2, 3, '65 97'], [4, 5, '13 76'], [6, 6, '27']];
const L2 = [[0, 3, '38 49 65 97'], [4, 6, '13 27 76']];
const L3 = [[0, 6, '13 27 38 49 65 76 97']];

const g = [];
g.push(R(20, 20, 1000, 380, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const Y0 = 340, Y1 = 258, Y2 = 176, Y3 = 94, RH = 34;
const span = (a, b) => [xc(a) - CW / 2, xc(b) + CW / 2];
const cxx = (a, b) => (xc(a) + xc(b)) / 2;

// 连接线：下一层段中心 → 上一层段底边（先画，被格子盖住）
const link = (a1, b1, a2, b2, yTop, yBot, col) => {
  g.push(L(cxx(a1, b1), yTop, cxx(a2, b2), yBot, { stroke: col, sw: 1.5 }));
};
for (const [a, b] of L1) { g.push(L(cxx(a, b), Y0 - RH / 2, cxx(a, b), Y1 + RH / 2, { stroke: 'var(--line-strong)', sw: 1.5 })); }
for (const [a1, b1, , ] of [[0, 1], [2, 3], [4, 5], [6, 6]]) { /* noop */ }
// 第1趟 → 第2趟：每个上层段接住它的两个下层段
const groupOf1 = (i) => L1.findIndex(([a, b]) => i >= a && i <= b);
const groupOf2 = (i) => L2.findIndex(([a, b]) => i >= a && i <= b);
for (const [a, b] of L2) {
  for (let i = a; i <= b; i++) {
    const k = groupOf1(i);
    if (k < 0) continue;
    const [pa, pb] = L1[k];
    if (i !== pa) continue; // 每个下层段只连一次
    g.push(L(cxx(pa, pb), Y1 - RH / 2, cxx(a, b), Y2 + RH / 2, { stroke: 'var(--line-strong)', sw: 1.5 }));
  }
}
for (const [a, b] of L3) {
  for (const [pa, pb] of L2) {
    g.push(L(cxx(pa, pb), Y2 - RH / 2, cxx(a, b), Y3 + RH / 2, { stroke: 'var(--line-strong)', sw: 1.5 }));
  }
}

// 格子
const child = (x, y, w, txt, tone) => {
  const fill = tone === 'brand'
    ? 'color-mix(in srgb, var(--brand) 12%, var(--surface))'
    : 'var(--surface)';
  const stroke = tone === 'brand' ? 'var(--brand)' : 'var(--line-strong)';
  g.push(R(x, y - RH / 2, w, RH, { fill, stroke, sw: tone === 'brand' ? 1.8 : 1.4, rx: 8 }));
  g.push(T(x + w / 2, y + 5, txt, {
    size: 14, weight: 900, anchor: 'middle', mono: true,
    fill: tone === 'brand' ? 'var(--brand-ink)' : 'var(--ink)',
  }));
};

// 初始：7 个单元素格（点阵）
L0.forEach((v, i) => child(xc(i) - CW / 2, Y0, CW, v, 'brand'));
// 第1~3 趟
for (const [a, b, txt] of L1) { const [x0, x1] = span(a, b); child(x0, Y1, x1 - x0, txt, 'plain'); }
for (const [a, b, txt] of L2) { const [x0, x1] = span(a, b); child(x0, Y2, x1 - x0, txt, 'plain'); }
for (const [a, b, txt] of L3) { const [x0, x1] = span(a, b); child(x0, Y3, x1 - x0, txt, 'brand'); }

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.5.1 归并排序</span>',
  '  </div>',
  '  <h1 class="title">归并排序：⌈log₂n⌉ 趟并一个有序表</h1>',
  '  <p class="subtitle">两两归并、段长翻倍，7 个元素 3 趟到底；比较次数与初态无关，代价是 n 个辅助单元</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>⌈log₂n⌉</b>趟</span><span class="sep"></span><span class="item"><b>O(n)</b>辅助数组</span><span class="sep"></span><span class="item"><b>稳定</b>相等取前段</span></div>',
  '',
  '<div class="sec">① 归并树：每往上一层，有序段长度翻倍</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">从最下面一行往上，就是初始关键字和三趟归并；每一层的段长翻一倍，段数减半，所以层数只有 ⌈log₂n⌉。上层格子正好接住下面两个格子，合并时只比较两个段各自的当前队头。</div></div>',
  '',
  '<div class="sec t">② 趟数、比较次数、空间怎么来</div>',
  '<div class="kvs">',
  '  <div class="k">归并是什么</div><div class="v">把两个（或多个）<b>有序表</b>合并成一个更长的有序表，这一步由 <code>Merge()</code> 完成，本身不排序，只负责合流</div>',
  '  <div class="k">一趟怎么做</div><div class="v">把当前序列切成若干个长 <b>h</b> 的有序段，两两归并成 <b>2h</b> 的段；每趟要调用 <span class="fm">⌈n/(2h)⌉</span> 次 Merge</div>',
  '  <div class="k">趟数</div><div class="v">段长从 1 翻倍到 ≥ n，设走 m 趟，则 <span class="fm">2^m ≥ n</span>，所以 <span class="fm">m = ⌈log₂n⌉</span>；推广到 k 路就是 <span class="fm">⌈log_k N⌉</span></div>',
  '  <div class="k">一趟的代价</div><div class="v">Merge 先把整段复制进辅助数组，再一个一个写回，等于把 <b>n 个元素</b>都过一遍，一趟 O(n)；乘上趟数就是 O(nlog₂n)</div>',
  '  <div class="k">比较次数</div><div class="v">两个<b>长度都是 N</b> 的有序段归并：一段整体小于另一段时最少比 <b>N</b> 次，元素交错着走时最多比 <b>2N−1</b> 次</div>',
  '  <div class="k">空间</div><div class="v">要一个和待排表<b>等长</b>的辅助数组，空间复杂度 <b>O(n)</b> —— 这是内部排序里最费空间的一个</div>',
  '  <div class="k">稳定性</div><div class="v">Merge 里相等时优先取<b>前一段</b>的元素，相同关键字的先后次序不变，所以归并排序稳定</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三处最容易想歪</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>一趟之后就有元素归位</i><b>不一定</b></div><span>一趟只是把相邻的小段各自理顺，元素还可能往后挪，不能像冒泡、选择、堆那样每趟钉死一个终位。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>比较次数看初态</i><b>与初态无关</b></div><span>每一趟都要把 n 个元素整过一遍，比较次数的数量级只跟 n 有关，不给「基本有序」占便宜。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>只能用在顺序表上</i><b>链表也行</b></div><span>归并只要求能顺序访问元素，不要求按下标随机访问，所以顺序存储和链式存储的线性表都适用。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 归并排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-26-merge-sort.html', page({
  title: '核心知识点 · 归并排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-26-merge-sort.html');
