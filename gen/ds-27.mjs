import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 420;
const CW = 86, GAP = 8, X0 = 60;
const xc = (i) => X0 + i * (CW + GAP) + CW / 2;
const YROW = [76, 186, 296];       // 三趟的桶格顶边
const SH = 56;
const YTXT = [162, 272, 382];      // 每趟的收集结果基线

const digits = [
  { name: '个位', cnt: [1, 0, 0, 2, 1, 1, 0, 0, 2, 3], out: '930 063 083 184 505 278 008 109 589 269' },
  { name: '十位', cnt: [3, 0, 0, 1, 0, 0, 2, 1, 3, 0], out: '505 008 109 930 063 269 278 083 184 589' },
  { name: '百位', cnt: [3, 2, 2, 0, 0, 2, 0, 0, 0, 1], out: '008 063 083 109 184 269 278 505 589 930' },
];

const g = [];
g.push(R(20, 20, 1000, 380, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(60, 52, 'r = 10 个链队列，桶号就是当前位上的数字', { size: 13, weight: 800, fill: 'var(--ink-2)' }));

// 桶号
for (let i = 0; i < 10; i++) {
  g.push(T(xc(i), 74, String(i), { size: 14, weight: 900, anchor: 'middle', mono: true, fill: 'var(--brand-ink)' }));
}

digits.forEach((d, r) => {
  const y0 = YROW[r];
  for (let i = 0; i < 10; i++) {
    const x = X0 + i * (CW + GAP);
    const n = d.cnt[i];
    g.push(R(x, y0, CW, SH, {
      fill: n ? 'color-mix(in srgb, var(--amber) 11%, var(--surface))' : 'var(--surface)',
      stroke: n ? 'var(--amber)' : 'var(--line)', sw: n ? 1.8 : 1.2, rx: 10,
    }));
    // 桶里挂了几条记录：自底向上叠小格
    for (let k = 0; k < n; k++) {
      g.push(R(x + 30, y0 + SH - 14 - k * 14, 26, 11, {
        fill: 'color-mix(in srgb, var(--amber) 46%, var(--surface))',
        stroke: 'var(--amber)', sw: 1, rx: 3,
      }));
    }
  }
  g.push(T(X0, YTXT[r], d.name + '趟收集后 → ' + d.out, { size: 13, weight: 800, mono: false, fill: 'var(--ink-2)' }));
});

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.5.2 基数排序</span>',
  '  </div>',
  '  <h1 class="title">基数排序：按位分配收集，不比关键字</h1>',
  '  <p class="subtitle">不比较关键字，只按低位优先；d 位 d 趟，每趟把 n 个记录分进 r 个桶再连回来</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>d</b>趟分配收集</span><span class="sep"></span><span class="item"><b>O(d(n+r))</b>总时间</span><span class="sep"></span><span class="item"><b>O(r)</b>辅助指针</span></div>',
  '',
  '<div class="sec">① 矩阵：每行是一趟，每列是一个桶</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">格子里的每一小条代表一条记录，条数就是落进这个桶的记录数；同一行的桶按 0→9 顺序连起来就是这趟的收集结果。注意下一趟扫描的是上一趟收集后的序列，所以低位排好的次序一直保留着。</div></div>',
  '',
  '<div class="sec t">② 为什么每趟都要 n 和 r</div>',
  '<div class="kvs">',
  '  <div class="k">基本思路</div><div class="v">不比关键字之间谁大谁小，只看关键字<b>各位上的值</b>：d 位子关键字就做 d 趟，每趟处理一位</div>',
  '  <div class="k">两种次序</div><div class="v">最高位优先（MSD）按权重递减逐层划分子序列再连起来；教材讲的<b>分配-收集</b>是最低位优先（LSD），按权重递增做</div>',
  '  <div class="k">一趟两步</div><div class="v">①<b>分配</b>：扫一遍 n 个记录，当前位是 k 就挂到队列 Q_k 的队尾；②<b>收集</b>：按 Q₀→Q_{r−1} 的顺序把各队列首尾相连</div>',
  '  <div class="k">LSD 为什么能成立</div><div class="v">每趟「按原序入队、按桶号出队」本质上就是一次<b>稳定</b>排序，低位那趟已经理好的次序，不会被高位这趟打乱</div>',
  '  <div class="k">时间</div><div class="v">分配要遍历 n 个元素 O(n)，收集要过 r 个队列 O(r)，共 d 趟，所以 <span class="fm">O(d(n+r))</span>，与序列初态无关</div>',
  '  <div class="k">空间</div><div class="v">只要 r 个链队列的队头、队尾指针，各趟可以重复使用，空间是 <b>O(r)</b></div>',
  '  <div class="k">适用性</div><div class="v">顺序存储和链式存储的线性表都能用，<b>链式结构尤其适合</b> —— 分配是挂队尾、收集是改指针，不用搬元素</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三处最容易想歪</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>以为它也在比较关键字</i><b>只看到某一位</b></div><span>它不看两个关键字谁大谁小，只把当前位上的数字当地址用，这是它区别于一切比较排序的地方。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>以为一趟就能排好</i><b>一位一趟</b></div><span>百位、十位、个位各要一趟，d 就是子关键字的个数；d 越大趟数越多，代价跟着涨。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>以为只能用顺序表</i><b>链式更合适</b></div><span>分配只是把结点挂到队尾、收集只是改指针，链式存储连元素都不用搬，所以课本说链式尤其适合。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 基数排序</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-27-radix-sort.html', page({
  title: '核心知识点 · 基数排序',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-27-radix-sort.html');
