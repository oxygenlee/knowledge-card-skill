import { page, save } from '../lib/page.mjs';
import { T, R, L, svg, palette } from '../lib/svg.mjs';

const W = 1040, H = 530;
const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'color-mix(in srgb, var(--surface) 94%, var(--brand))', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const LX = 44, X0 = 100, RW = 800;      // 时间轴 100..900 = 16r
const r = RW / 16, Tq = 4 * r;          // 1 单位 r = 50，存储周期 T = 4r = 200
const RH = 34, PITCH = 44;
const COLS = [
  palette.amber, palette.teal, palette.brand, palette.rose,
];
const INK = ['var(--amber-ink)', 'var(--teal-ink)', 'var(--brand-ink)', 'var(--rose-ink)'];

// t = 0 起跑线
g.push(L(X0, 70, X0, 466, { stroke: 'var(--line-strong)', sw: 1.2, dash: '5 5' }));

function bankLabel(i, y) {
  g.push(T(LX, y + 22, '体 ' + i, { size: 13, weight: 800, fill: 'var(--muted)' }));
}
function slot(x, y, w, txt, col, ink) {
  g.push(R(x, y, w, RH, { fill: col.fill, stroke: col.stroke, sw: 1.4, rx: 6 }));
  if (txt) g.push(T(x + w / 2, y + 22, txt, { mono: true, size: 13, weight: 900, anchor: 'middle', fill: ink }));
}

/* ── 上半：高位交叉 ── */
g.push(T(X0, 74, '高位交叉（顺序）：连续地址全排在一个体里', { size: 15, weight: 900 }));
const YA = 86;
for (let i = 0; i < 4; i++) {
  const y = YA + i * PITCH;
  bankLabel(i, y);
  if (i === 0) {
    for (let k = 0; k < 4; k++) slot(X0 + k * Tq, y, Tq, 'A' + k, COLS[0], INK[0]);
  } else {
    g.push(R(X0, y, RW, RH, { fill: 'var(--surface-2)', stroke: 'none', rx: 6, op: 0.75 }));
  }
}
g.push(T(906, YA + 22, '4T', { mono: true, size: 16, weight: 900, fill: 'var(--amber-ink)' }));

// 上下分隔
g.push(L(40, 264, 1000, 264, { stroke: 'var(--line)', sw: 1.2, dash: '6 6' }));

/* ── 下半：低位交叉 ── */
g.push(T(X0, 292, '低位交叉（交叉）：连续地址轮流撒到 4 个体上，每条错开 r', { size: 15, weight: 900 }));
const YB = 306;
for (let i = 0; i < 4; i++) {
  const y = YB + i * PITCH;
  bankLabel(i, y);
  slot(X0 + i * r, y, Tq, 'A' + i, COLS[i], INK[i]);
}
g.push(T(470, YB + 3 * PITCH + 22, 'T + 3r', { mono: true, size: 16, weight: 900, fill: 'var(--brand-ink)' }));

const fig1 = svg(W, H, g.join('\n'));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">计算机组成原理</span>',
  '    <span class="pill">第3章 存储系统</span>',
  '    <span class="pill">3.2 主存 · 多体并行</span>',
  '  </div>',
  '  <h1 class="title">交叉编址：低位提速，高位扩容</h1>',
  '  <p class="subtitle">连续地址撒到不同体才叫提速；堆在同一个体，只是加了容量</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">三个式子</span><span class="item"><b>T+(m−1)r</b>低位总时间</span><span class="sep"></span><span class="item"><b>m ≥ T/r</b>才不断流</span><span class="sep"></span><span class="item"><b>1/r</b>峰值带宽</span></div>',
  '',
  '<div class="sec t">① 同一批地址，两种撒法</div>',
  '<div class="figure">' + fig1 + '<div class="figcap">颜色 = 存储体：上面 4 个字都在体 0，只能排队；下面 4 个字分在 4 个体，各错开 r 开工，总时间从 4T 缩到 T + 3r。本例 m = 4、T = 4r，正好卡在 m ≥ T/r 这条线上。</div></div>',
  '',
  '<div class="sec">② 两个时间量，一个公式</div>',
  '<div class="kvs">',
  '  <div class="k">两种切法</div><div class="v">高位交叉：<b>体号取地址高位</b>，体内地址取低位；低位交叉反过来，<b>体号取地址低位</b> —— 只有它能让连续地址轮流落到不同体。</div>',
  '  <div class="k">T 和 r 是什么</div><div class="v">T = 一个存储体的<b>存储周期</b>（启动一次读/写到数据就绪）；r = 总线<b>传送一个字</b>的时间。低位交叉的流水节拍就是 r，不是 T。</div>',
  '  <div class="k">低位交叉读 m 个字</div><div class="v">第 i 个字在 <b>i·r</b> 时刻启动，各自要满 T 才出来，最后一个落在 (m−1)r + T 完成：<span class="fm">t = T + (m−1)r</span></div>',
  '  <div class="k">不断流的条件</div><div class="v">前一个体还没空出来，后面的就得等 —— 必须 <span class="fm">m ≥ T/r</span>（即 m·r ≥ T）。这时从第 2 个字起每 r 出一个，平均带宽逼近 <b>1/r 字</b>。</div>',
  '  <div class="k">高位交叉读 m 个字</div><div class="v">连续地址全挤在同一个体里，只能一个接一个等满 T：<span class="fm">t = mT</span>。它加的是<b>容量</b>，不是速度。</div>',
  '</div>',
  '',
  '<div class="sec a">③ 四种情况，对号入座</div>',
  '<div class="cols">',
  '  <div class="px p3"><div class="bhead"><i>高位交叉</i><b>扩容</b></div><span>多一个体只是多一份容量，连续地址仍排在同一体里，一个一个等满 T。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>低位交叉</i><b>提速</b></div><span>连续地址被撒到 m 个体上，读的时候错开 r 开工，m 个字几乎同时在路上。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>m 太小</i><b>断档</b></div><span>m &lt; T/r 时后面的字要等前面的体空出来，带宽打折，白加了体。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>体号要几位</i><b>log₂m</b></div><span>m = 4 就要 2 位体号：低 2 位当体号、剩下当体内地址。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>计算机组成原理 · 存储系统 · 多体并行：高位交叉与低位交叉</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/co-03-interleave.html', page({
  title: '核心知识点 · 交叉编址：高位扩容，低位提速',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written co-03');
