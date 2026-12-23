import { page, save } from '../lib/page.mjs';

// 卡 29 内部排序算法总比较 —— 全卡唯一一张纯表格卡
const G = (t) => '<tr class="grp"><td colspan="7">' + t + '</td></tr>';
const R = (a, b, c, d, e, s, f) =>
  '<tr><td>' + a + '</td><td>' + b + '</td><td>' + c + '</td><td>' + d + '</td><td>' + e +
  '</td><td class="' + s + '">' + (s === 'y' ? '是' : '否') + '</td><td class="' + f + '">' + (f === 'y' ? '是' : '否') + '</td></tr>';

const rows = [
  G('平均 O(n²)：三家，代码最短'),
  R('直接插入排序', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'y', 'n'),
  R('冒泡排序', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'y', 'y'),
  R('简单选择排序', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'n', 'y'),
  G('改进到 O(nlog₂n)：只有归并是稳的'),
  R('希尔排序', '未知', '未知', '未知', 'O(1)', 'n', 'n'),
  R('快速排序', 'O(nlog₂n)', 'O(nlog₂n)', 'O(n²)', 'O(log₂n)', 'n', 'y'),
  R('堆排序', 'O(nlog₂n)', 'O(nlog₂n)', 'O(nlog₂n)', 'O(1)', 'n', 'y'),
  R('2 路归并排序', 'O(nlog₂n)', 'O(nlog₂n)', 'O(nlog₂n)', 'O(n)', 'y', 'n'),
  G('按位分配，不比较关键字'),
  R('基数排序', 'O(d(n+r))', 'O(d(n+r))', 'O(d(n+r))', 'O(r)', 'y', 'n'),
].join('\n');

const css = [
  '.t8{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--line);',
  '  border-radius:14px;overflow:hidden;background:var(--surface);box-shadow:var(--shadow);margin:0 0 16px;}',
  '.t8 th{font-family:var(--font);font-size:14px;font-weight:900;letter-spacing:.03em;color:var(--brand-ink);',
  '  background:color-mix(in srgb,var(--brand) 9%,var(--surface));padding:9px 10px;text-align:center;',
  '  border-bottom:1.6px solid color-mix(in srgb,var(--brand) 24%,transparent);}',
  '.t8 th:first-child{text-align:left;padding-left:18px;}',
  '.t8 td{padding:7px 10px;text-align:center;font-family:var(--mono);font-size:14.5px;font-weight:800;',
  '  color:var(--ink-2);border-bottom:1px solid var(--line);white-space:nowrap;}',
  '.t8 td:first-child{text-align:left;padding-left:18px;font-family:var(--font);font-size:15.5px;',
  '  font-weight:900;color:var(--ink);}',
  '.t8 tr.grp td{background:color-mix(in srgb,var(--brand) 6%,var(--surface-2));text-align:left;padding:5px 18px;',
  '  font-family:var(--font);font-size:13.5px;font-weight:900;letter-spacing:.03em;color:var(--brand-ink);white-space:normal;}',
  '.t8 td.y{font-family:var(--font);font-weight:900;color:var(--teal-ink);background:color-mix(in srgb,var(--teal) 7%,transparent);}',
  '.t8 td.n{font-family:var(--font);font-weight:900;color:var(--rose-ink);background:color-mix(in srgb,var(--rose) 6%,transparent);}',
  '.t8 tr:last-child td{border-bottom:none;}',
  '.defs{font-size:14.5px;line-height:1.6;color:var(--ink-2);margin:-2px 0 11px;}',
  '.defs b{color:var(--brand-ink);font-weight:900;}',
].join('\n');

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.6 内部排序算法的比较</span>',
  '  </div>',
  '  <h1 class="title">内部排序总比较：只有归并既快又稳</h1>',
  '  <p class="subtitle">先看 n 再要稳：小 n 插入或选择，大 n 快堆归，要稳只剩归并</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>5</b>个维度</span><span class="sep"></span><span class="item"><b>4</b>种稳定</span><span class="sep"></span><span class="item"><b>1</b>种既稳又 O(nlog₂n)</span></div>',
  '',
  '<div class="sec">① 表 8.1：八个算法、五个维度</div>',
  '<div class="defs"><b>n</b> = 记录个数　<b>d</b> = 关键字位数　<b>r</b> = 每一位的基数（这一位有几种取值）。「空间」列写的是平均情况；「每趟定终位」= 这一趟结束后能不能确定至少一个元素的最终位置。</div>',
  '<table class="t8">',
  '  <thead><tr><th>算法</th><th>最好</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th><th>每趟定终位</th></tr></thead>',
  '  <tbody>',
  rows,
  '  </tbody>',
  '</table>',
  '',
  '<div class="sec t">② 表里五处不能读死</div>',
  '<div class="kvs">',
  '  <div class="k">稳定性</div><div class="v">稳定的只有<b>直接插入、冒泡、归并、基数</b>；简单选择、希尔、快排、堆都不稳 —— 平均 O(nlog₂n) 的四个里<b>只有归并稳定</b></div>',
  '  <div class="k">空间</div><div class="v">插入、冒泡、简单选择、希尔、堆都是 <b>O(1)</b>；快排靠递归工作栈，平均 O(log₂n)、最坏 O(n)；归并要 O(n) 辅助数组，是八者里最大的</div>',
  '  <div class="k">最好情况</div><div class="v">直接插入和冒泡最好能到 <b>O(n)</b>；简单选择的最好情况仍是 O(n²)，<b>与初始状态无关</b>；希尔依赖增量序列，给不出精确表达式，表里就写「未知」</div>',
  '  <div class="k">趟数</div><div class="v">直接插入、简单选择、堆排序固定 <b>n−1</b> 趟，2 路归并固定 <b>⌈log₂n⌉</b> 趟，都与初态无关；冒泡 1～n−1、快排 log₂n～n−1 趟，<b>看初态</b></div>',
  '  <div class="k">适用存储</div><div class="v">折半插入、希尔、快排、堆<b>只适用于顺序存储</b>（要按下标随机访问）；直接插入、冒泡、简单选择、归并、基数顺序表和链表都能用</div>',
  '</div>',
  '',
  '<div class="sec a">③ 按 n 和稳定性挑算法</div>',
  '<div class="cols">',
  '  <div class="px p1"><div class="bhead"><i>n 只有几十个</i><b>插入 / 选择</b></div><span>直接插入写起来最短；记录本身信息量大时改用简单选择，它的移动次数比直接插入少。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>n 很大</i><b>快 / 堆 / 归</b></div><span>关键字随机分布时快排通常最快；堆只花 O(1) 辅助空间且不退化到最坏；既要稳又要 O(nlog₂n) 就只能归并。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>基本有序</i><b>插入 / 冒泡</b></div><span>这两种最好情况都是 O(n)，几乎只扫一遍；此时快排反而会退化到 O(n²)。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>n 大、位数少</i><b>基数排序</b></div><span>关键字能拆成有限位、每位基数 r 又不大时，O(d(n+r)) 接近线性；记录信息量大又要少搬动，就把表存成链表配插入类或归并类。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 内部排序算法总比较</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-29-internal-sort-compare.html', page({
  title: '核心知识点 · 内部排序算法总比较',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  style: css,
  body,
}));
console.log('written ds-29-internal-sort-compare.html');
