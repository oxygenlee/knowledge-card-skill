import { page, save } from '../lib/page.mjs';
import { T, R, L, svg, palette } from '../lib/svg.mjs';

const W = 1040, H = 200;
const g = [];
g.push(R(20, 20, 1000, H - 40, { fill: 'color-mix(in srgb, var(--surface) 94%, var(--brand))', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const X0 = 40, CW = 30, BY = 80, BH = 44;
const bx = (bit) => X0 + bit * CW;   // bit = 从 0 数起的第几个二进制位

// 十六进制位标签（例：0x41A80000）
const HEXS = ['4', '1', 'A', '8', '0', '0', '0', '0'];
HEXS.forEach((h, i) => {
  g.push(T(X0 + i * 4 * CW + 2 * CW, 64, h, { mono: true, size: 15, weight: 900, anchor: 'middle', fill: 'var(--ink-2)' }));
});
g.push(T(30, 64, '0x', { mono: true, size: 13, weight: 800, fill: 'var(--muted)' }));

// 三段色带
g.push(R(bx(0), BY, 1 * CW, BH, { fill: palette.rose.fill, stroke: 'var(--rose)', sw: 1.4 }));
g.push(R(bx(1), BY, 8 * CW, BH, { fill: palette.amber.fill, stroke: 'var(--amber)', sw: 1.4 }));
g.push(R(bx(9), BY, 23 * CW, BH, { fill: palette.teal.fill, stroke: 'var(--teal)', sw: 1.4 }));
g.push(R(bx(0), BY, 32 * CW, BH, { fill: 'none', stroke: 'var(--line-strong)', sw: 1.4 }));

// hex 边界（虚线）—— 与字段边界错开
for (let i = 1; i < 8; i++) {
  const x = bx(i * 4);
  g.push(L(x, BY - 6, x, BY + BH + 6, { stroke: 'var(--line-strong)', sw: 1.1, dash: '4 4', op: 0.45 }));
}

// 段内数值
g.push(T(bx(0) + CW / 2, BY + 29, '0', { mono: true, size: 15, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));
g.push(T(bx(5), BY + 29, '1000 0011', { mono: true, size: 14, weight: 900, anchor: 'middle', fill: 'var(--amber-ink)' }));
g.push(T(bx(20.5), BY + 29, '0101000 0000000000000000', { mono: true, size: 14, weight: 900, anchor: 'middle', fill: 'var(--teal-ink)' }));

// 字段标签
g.push(T(bx(0.5), 166, 'S 1 位', { size: 15, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));
g.push(T(bx(5), 166, 'E 阶码 8 位', { size: 15, weight: 900, anchor: 'middle', fill: 'var(--amber-ink)' }));
g.push(T(bx(20.5), 166, 'M 尾数 23 位', { size: 15, weight: 900, anchor: 'middle', fill: 'var(--teal-ink)' }));

const fig1 = svg(W, H, g.join('\n'));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">计算机组成原理</span>',
  '    <span class="pill">第2章 数据的表示和运算</span>',
  '    <span class="pill">2.3 IEEE 754</span>',
  '  </div>',
  '  <h1 class="title">浮点数反推：切三段，减 127，补个 1</h1>',
  '  <p class="subtitle">一个十六进制位盖住 4 位；字段线落在十六进制位中间，别按两位一切</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">记住三个数</span><span class="item"><b>1·8·23</b>三段</span><span class="sep"></span><span class="item"><b>127</b>偏置</span><span class="sep"></span><span class="item"><b>1</b>个隐藏位</span></div>',
  '',
  '<div class="sec t">① 32 位到底怎么切</div>',
  '<div class="figure">' + fig1 + '<div class="figcap">上面 8 个十六进制位是 0x41A80000，每个盖住 4 个二进制位；下面三条色带才是真正的 1 / 8 / 23。虚线是十六进制边界，彩色分界是字段边界 —— 两套线错开，所以「两位一个字段」这么切一定错。</div></div>',
  '',
  '<div class="sec">② 五步把它算成一个具体的数</div>',
  '<div class="kvs">',
  '  <div class="k">① 一位拆四位</div><div class="v">十六进制每一位正好是 4 个二进制位，8 位合起来 32 位：<span class="fm">41A80000</span> → <span class="fm">0100 0001 1010 1000 0000 0000 0000 0000</span></div>',
  '  <div class="k">② 切三段</div><div class="v">最左 <b>1 位是符号位 S</b>（0 正、1 负）；接着 <b>8 位是阶码 E</b>；剩下 <b>23 位是尾数 M</b>。<span class="fm">0 | 10000011 | 0101000 0000000000000000</span></div>',
  '  <div class="k">③ 阶码减偏置</div><div class="v">E 存的是<b>加过 127 的偏移值</b>，不是真指数，所以 <span class="fm">e = E − 127</span>：131 − 127 = <b>4</b>。（双精度减的是 1023。）</div>',
  '  <div class="k">④ 尾数补回隐藏的 1</div><div class="v">规格化之后小数点前必然是 1，机器<b>省掉不存</b>，读的时候要自己加回来：M = 0101000… → 真尾数 <b>1.0101</b>₂。</div>',
  '  <div class="k">⑤ 带符号乘起来</div><div class="v"><span class="fm">值 = (−1)^S × 1.M × 2^e</span> = (+1) × 1.0101₂ × 2⁴ = 10101₂ = <b>21</b>。小数点右移 4 位就是乘 16。</div>',
  '</div>',
  '',
  '<div class="sec a">③ 四种边界，别只会常规的</div>',
  '<div class="cols">',
  '  <div class="px p4"><div class="bhead"><i>第 1 位 ≥ 8</i><b>负数</b></div><span>十六进制首字符的最高位就是 S：0~7 是正数，8~F 是负数，不用拆也知道。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>E 全 0</i><b>非规格化，不补 1</b></div><span>这时真尾数就是 0.M，指数固定按 1 − 127 算；E 和 M 全 0 才是 ±0。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>E 全 1</i><b>无穷或 NaN</b></div><span>M 全 0 是 ±∞，M 非 0 是 NaN —— 都不是普通的数，代不进公式。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>双精度</i><b>1 / 11 / 52</b></div><span>十六进制是 16 位，偏置 1023；切法一样，就是三段变长、减的数变大。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>计算机组成原理 · 数据的表示和运算 · IEEE 754 反推真值</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/co-02-float-from-hex.html', page({
  title: '核心知识点 · 从十六进制反推浮点数的真值',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written co-02');
