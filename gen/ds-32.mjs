import { page, save } from '../lib/page.mjs';
import { T, R, L, path, arrow, svg } from '../lib/svg.mjs';

// 卡 32 置换-选择排序 —— 流程：工作区选出、补入、换段
const W = 1040, H = 420;
const g = [];
g.push(R(20, 20, 1000, 380, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

// 行一：FI 还没读入的记录
g.push(T(60, 80, 'FI 输入文件（还没读进来的）', { size: 13.5, weight: 800, fill: 'var(--muted)' }));
for (const [x, v] of [[466, '32'], [524, '29']]) {
  g.push(R(x, 52, 52, 40, { fill: 'var(--surface)', stroke: 'var(--line-strong)', sw: 1.4, rx: 8 }));
  g.push(T(x + 26, 78, v, { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--ink)' }));
}
g.push(arrow(521, 96, 516, 130, { stroke: 'var(--ink-2)', sw: 2 }));

// 行二：WA 工作区三格
g.push(T(60, 162, 'WA 内存工作区（w = 3）', { size: 13.5, weight: 800, fill: 'var(--muted)' }));
const wa = [[390, '10', 'frozen'], [476, '12', 'frozen'], [562, '56', 'chosen']];
for (const [x, v, st] of wa) {
  const chosen = st === 'chosen';
  g.push(R(x, 136, 80, 46, {
    fill: chosen ? 'color-mix(in srgb, var(--amber) 22%, var(--surface))' : 'color-mix(in srgb, var(--rose) 10%, var(--surface))',
    stroke: chosen ? 'var(--amber)' : 'var(--rose)',
    sw: chosen ? 2.4 : 1.4, rx: 10, dash: chosen ? null : '6 4',
  }));
  g.push(T(x + 40, 165, v, {
    size: 16, weight: 900, anchor: 'middle', mono: true,
    fill: chosen ? 'var(--amber-ink)' : 'var(--rose-ink)',
  }));
}
g.push(T(660, 164, '10、12 都比上界 44 小 → 冻结', { size: 13.5, weight: 800, fill: 'var(--ink-2)' }));
g.push(arrow(602, 184, 612, 228, { stroke: 'var(--amber)', sw: 2.2 }));

// 行三：FO 段 1
const fo = [[390, '05'], [454, '17'], [518, '21'], [582, '44']];
for (const [x, v] of fo) {
  g.push(R(x, 232, 60, 44, {
    fill: 'color-mix(in srgb, var(--brand) 12%, var(--surface))', stroke: 'var(--brand)', sw: 1.4, rx: 8,
  }));
  g.push(T(x + 30, 260, v, { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--brand-ink)' }));
}
g.push(T(660, 258, 'FO：段 1 已经写到 44', { size: 13.5, weight: 800, fill: 'var(--ink-2)' }));

// 冻结的记录流向下一段
g.push(path('M 430 186 L 330 226', { stroke: 'var(--rose)', sw: 1.6, dash: '6 4', arrow: true }));
g.push(path('M 516 186 L 350 226', { stroke: 'var(--rose)', sw: 1.6, dash: '6 4', arrow: true }));
g.push(R(60, 232, 300, 44, {
  fill: 'color-mix(in srgb, var(--rose) 8%, var(--surface))', stroke: 'var(--rose)', sw: 1.4, rx: 10, dash: '6 4',
}));
g.push(T(210, 260, '段 2：10 12 29 32', { size: 15, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));

// 底部一句话
g.push(T(520, 348, '挑不出「不比上界小」的记录时，本段收尾，冻结的那些抬成下一段', { size: 13.5, weight: 800, anchor: 'middle', fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.7.4 置换-选择排序</span>',
  '  </div>',
  '  <h1 class="title">置换-选择：段长不再看内存大小</h1>',
  '  <p class="subtitle">先输出最小，之后只挑不比它小的；挑不动就换段</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>w</b>工作区格数</span><span class="sep"></span><span class="item"><b>2×</b>段长</span><span class="sep"></span><span class="item"><b>≈1/2</b>归并段数</span></div>',
  '',
  '<div class="sec">① 工作区里选、从 FI 补、挑不动就换段</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">图上画的是段 1 走到一半时的状态：段 1 已经写到 44，工作区里的 10、12 比上界 44 小，被冻结着等下一段，只有 56 合格、下一个写进段 1。虚线箭头就是冻结记录的去向。</div></div>',
  '',
  '<div class="sec t">② 六个要点</div>',
  '<div class="kvs">',
  '  <div class="k">三个角色</div><div class="v"><b>FI</b> = 待排输入文件，<b>FO</b> = 输出的初始归并段文件，<b>WA</b> = 内存工作区，能装 <b>w</b> 个记录；一开始 FO 和 WA 都是空的</div>',
  '  <div class="k">先读满</div><div class="v">从 FI 读入 w 个记录把 WA 装满，再从 WA 里选出关键字最小的记录，它就是 <b>MINIMAX</b> 记录，写进 FO</div>',
  '  <div class="k">补入与卡点</div><div class="v">WA 空出一个位置就从 FI 补一个进来；下一步只能从 WA 里<b>关键字不小于当前 MINIMAX</b> 的记录中挑最小 —— 卡这条界线，本段才能保持非降</div>',
  '  <div class="k">段什么时候断</div><div class="v">WA 里所有记录都小于当前 MINIMAX，就是挑不动了：本段收尾，写个段结束标记；这些冻结的记录留作<b>下一段的开头</b>，再走一遍同样的流程</div>',
  '  <div class="k">为什么能超过 w</div><div class="v">段长不再由内存容量决定，而由<b>数据分布</b>决定：数据基本有序时，WA 里的记录往往都合格，段长可以远超 w；数据逆序时，段长就只有 w</div>',
  '  <div class="k">实际效果</div><div class="v">平均段长约为普通内部排序造段的 <b>2 倍</b>，归并段个数 r 掉到近一半，归并趟数 S = ⌈log_k r⌉ 跟着少一层；挑 MINIMAX 用败者树，不必每次扫 w 个</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三处别记错</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>「它就能排好整个文件」</i><b>只造段</b></div><span>置换-选择只负责生成初始归并段，不是一种完整的生成有序文件的外部排序算法，后面还得做多路归并。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>「每段正好 w 个记录」</i><b>长短不一</b></div><span>段长由数据和上界共同决定，各段不等长 —— 正是段长不等，才要按最佳归并树安排归并次序。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>「段数 r 与 n 成正比」</i><b>没有定比</b></div><span>r 与待排文件本身、工作区大小 w 都有关系；w = 1 且数据逆序时，几乎一条记录一段。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 置换-选择排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-32-replacement-selection.html', page({
  title: '核心知识点 · 置换-选择排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-32-replacement-selection.html');
