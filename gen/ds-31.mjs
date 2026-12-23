import { page, save } from '../lib/page.mjs';
import { T, R, L, arrow, svg } from '../lib/svg.mjs';

// 卡 31 败者树 —— 树：内部结点记败者、根记冠军
const W = 1040, H = 432;
const g = [];
g.push(R(20, 20, 1000, 392, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 52, 'k = 4 个归并段，叶上是各段当前的首元素', { size: 13, weight: 800, fill: 'var(--muted)' }));

const EA = 'var(--line-strong)';
// 连线：叶 → 第一层
g.push(L(180, 300, 243, 260, { stroke: EA, sw: 1.6 }));
g.push(L(350, 300, 287, 260, { stroke: EA, sw: 1.6 }));
g.push(L(690, 300, 753, 260, { stroke: EA, sw: 1.6 }));
g.push(L(860, 300, 797, 260, { stroke: EA, sw: 1.6 }));
// 第一层 → 根
g.push(L(265, 216, 487, 174, { stroke: EA, sw: 1.6 }));
g.push(L(775, 216, 553, 174, { stroke: EA, sw: 1.6 }));
g.push(arrow(520, 130, 520, 90, { stroke: 'var(--amber)', sw: 2.2 }));

// 冠军
g.push(R(400, 44, 240, 44, {
  fill: 'color-mix(in srgb, var(--amber) 20%, var(--surface))', stroke: 'var(--amber)', sw: 2, rx: 12, dash: '6 4',
}));
g.push(T(520, 72, '冠军 = 段3（05）', { size: 16, weight: 900, anchor: 'middle', fill: 'var(--amber-ink)' }));

// 根（也是内部结点，记最后一场的败者）
g.push(R(460, 130, 120, 44, {
  fill: 'color-mix(in srgb, var(--rose) 14%, var(--surface))', stroke: 'var(--rose)', sw: 2.2, rx: 10,
}));
g.push(T(520, 158, '败者 段1', { size: 15.5, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));

// 第一层内部结点
for (const [x, txt] of [[205, '败者 段2'], [715, '败者 段4']]) {
  g.push(R(x, 216, 120, 44, {
    fill: 'color-mix(in srgb, var(--rose) 12%, var(--surface))', stroke: 'var(--rose)', sw: 1.6, rx: 10,
  }));
  g.push(T(x + 60, 244, txt, { size: 15, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));
}

// 叶结点 = 各段首元素
const leaves = [[125, '段1 · 17'], [295, '段2 · 21'], [635, '段3 · 05'], [805, '段4 · 44']];
for (const [x, txt] of leaves) {
  g.push(R(x, 300, 110, 46, {
    fill: 'color-mix(in srgb, var(--teal) 15%, var(--surface))', stroke: 'var(--teal)', sw: 1.6, rx: 10,
  }));
  g.push(T(x + 55, 329, txt, { size: 15, weight: 900, anchor: 'middle', fill: 'var(--teal-ink)' }));
}
g.push(T(520, 400, '叶往根：每层只比 1 次，赢的往上走，输的留在这层', { size: 13, weight: 800, anchor: 'middle', fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.7.3 败者树</span>',
  '  </div>',
  '  <h1 class="title">败者树：根记冠军，内部结点记败者</h1>',
  '  <p class="subtitle">每层只比一次，一路走到根；选最小不用逐个扫</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>k</b>个归并段</span><span class="sep"></span><span class="item"><b>⌈log₂k⌉</b>次比较</span><span class="sep"></span><span class="item"><b>1</b>路走到根</span></div>',
  '',
  '<div class="sec">① 一棵完全二叉树，败者留在每层</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">从叶往上看：段1（17）和段2（21）比，21 输了就留在这一层，段1 继续往上；再和右边的胜者段3（05）比，17 输了也留下，于是冠军是段3。虚线的框不是结点，是根冒出来的结论。</div></div>',
  '',
  '<div class="sec t">② 七个要点</div>',
  '<div class="kvs">',
  '  <div class="k">叶结点</div><div class="v">k 个归并段各占一个叶，上面放<b>当前参与比较的那一个记录</b>；某段输出一个记录后，叶上换成它的下一个</div>',
  '  <div class="k">内部结点</div><div class="v">每层把两个候选比一次，<b>输的那个段号留在这个结点</b>，赢的继续往上走 —— 所以结点里存的是「谁输了」</div>',
  '  <div class="k">根与冠军</div><div class="v">最后一层比完，赢家就是全局最小；冠军结点保存的是<b>最小关键字所在的归并段号</b>，不是最小关键字本身</div>',
  '  <div class="k">为什么存段号</div><div class="v">知道最小在<b>哪一段</b>才能直接搬出那一段的下一个记录；只存关键字还要回头把 k 段首元素全找一遍，白花 O(k)</div>',
  '  <div class="k">选一次的代价</div><div class="v">只沿一条路径往上，<b>⌈log₂k⌉</b> 次比较；不用败者树而从 k 段里逐个挑，每次要 k−1 次比较</div>',
  '  <div class="k">维护走向</div><div class="v">从叶往根<b>一路走到根</b>，每层只和当前败者比 1 次，中途停不下来；堆相反，从根往下、每层比 2 次，且可以中途停</div>',
  '  <div class="k">用在哪</div><div class="v">多路归并里每次挑出最小记录；置换-选择排序在工作区里挑 <b>MINIMAX</b> 记录也靠它</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三句话都反了</div>',
  '<div class="cols3">',
  '  <div class="px p2"><div class="bhead"><i>「根上存最小关键字」</i><b>存段号</b></div><span>存关键字还要回查它出自哪一段；存段号一次就能定位，比较次数不变而后续动作省一步。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「内部结点记胜者」</i><b>记败者</b></div><span>胜者要往上继续比，位置每一层都在变；把败者钉在它输的那一层，下次只需沿路径重比一遍。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>「k 越大越慢」</i><b>反而可行</b></div><span>逐个挑是 k−1 次比较，k 一大就不划算；败者树只花 ⌈log₂k⌉ 次，k 才敢往大了取，趟数才降得下来。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 败者树</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-31-loser-tree.html', page({
  title: '核心知识点 · 败者树',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-31-loser-tree.html');
