import { page, save } from '../lib/page.mjs';
import { T, R, C, L, path, arrow, svg, palette } from '../lib/svg.mjs';

const W = 1040, H = 400;
const g = [];
// 面板
g.push(R(20, 20, 1000, H - 40, { fill: 'color-mix(in srgb, var(--surface) 94%, var(--brand))', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

/* ── 上：五步轨道 ── */
const CY = 84, Rr = 21;
const XS = [128, 320, 512, 704, 896];
const STEPS = ['对阶', '尾数加减', '规格化', '舍入', '判溢出'];
g.push(arrow(107, CY, 866, CY, { stroke: 'var(--line-strong)', sw: 2.2 }));
XS.forEach((x, i) => {
  const hot = i === 0;
  g.push(C(x, CY, Rr, hot
    ? { fill: palette.amber.fill, stroke: 'var(--amber)', sw: 2.2 }
    : { fill: 'var(--surface)', stroke: 'var(--line-strong)', sw: 1.6 }));
  g.push(T(x, CY + 6, String(i + 1), { mono: true, size: 17, weight: 900, anchor: 'middle', fill: hot ? 'var(--amber-ink)' : 'var(--muted)' }));
  g.push(T(x, 132, STEPS[i], { size: 16, weight: 900, anchor: 'middle', fill: hot ? 'var(--amber-ink)' : 'var(--ink)' }));
});

/* ── 下：第 ① 步放大 ── */
g.push(T(48, 200, '① 对阶放大：小阶的尾数右移，末位被挤出字长', { size: 16, weight: 900 }));

const CW = 42, PITCH = 48, X0 = 212;
const cellX = (i) => X0 + i * PITCH;
const midX = (i) => cellX(i) + CW / 2;

function bitRow(y, label, ev, bits, opt = {}) {
  g.push(T(58, y + 24, label, { size: 16, weight: 900 }));
  g.push(T(110, y + 23, ev, { mono: true, size: 15, weight: 800, fill: 'var(--muted)' }));
  bits.forEach((b, i) => {
    g.push(R(cellX(i), y, CW, 36, { fill: 'var(--surface)', stroke: 'var(--line-strong)', sw: 1.3, rx: 8 }));
    g.push(T(midX(i), y + 25, b, { mono: true, size: 17, weight: 900, anchor: 'middle', fill: opt.dim ? 'var(--muted)' : 'var(--ink)' }));
  });
}

bitRow(246, 'B', 'E=2', ['1', '0', '0', '1']);
bitRow(316, 'B′', 'E=3', ['0', '1', '0', '0']);

// 被挤出的那一位
g.push(R(cellX(4), 316, CW, 36, { fill: palette.amber.fill, stroke: 'var(--amber)', sw: 1.8, dash: '5 4', rx: 8 }));
g.push(T(midX(4), 341, '1', { mono: true, size: 17, weight: 900, anchor: 'middle', fill: 'var(--amber-ink)' }));
g.push(path('M ' + midX(3) + ' 286 V 300 H ' + midX(4) + ' V 312', { stroke: 'var(--amber)', sw: 1.6, dash: '4 4', arrow: true, cap: true }));

// ΔE 说明块
g.push(R(512, 236, 468, 116, { fill: palette.amber.fill, stroke: 'var(--amber)', sw: 1.4, rx: 12 }));
g.push(T(540, 274, 'ΔE = 3 − 2 = 1', { mono: true, size: 21, weight: 900, fill: 'var(--amber-ink)' }));
g.push(T(540, 310, '小阶 B 右移 1 位，阶码补到 3', { size: 14, weight: 800, fill: 'var(--ink-2)' }));
g.push(T(540, 332, '右移 = 除以 2，丢的只是最低位', { size: 14, weight: 800, fill: 'var(--ink-2)' }));

const fig1 = svg(W, H, g.join('\n'));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">计算机组成原理</span>',
  '    <span class="pill">第2章 数据的表示和运算</span>',
  '    <span class="pill">2.3 浮点数的运算</span>',
  '  </div>',
  '  <h1 class="title">浮点加减：五步流水，溢出只看阶码</h1>',
  '  <p class="subtitle">小阶向大阶看齐；尾数溢出能救，阶码溢出不能</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">五步走完</span><span class="item"><b>ΔE</b>位右移</span><span class="sep"></span><span class="item"><b>2</b>位符号位</span><span class="sep"></span><span class="item"><b>阶码</b>判溢出</span></div>',
  '',
  '<div class="sec t">① 五步流水，第 ① 步最要命</div>',
  '<div class="figure">' + fig1 + '<div class="figcap">格子里是尾数的小数位。B 的 4 位尾数右移一位：最高位补 0，最低位那个 1 被挤出字长（虚线格），阶码同时 +1 追平 A。这一步就丢了精度，后面的舍入是把它尽量找回来。</div></div>',
  '',
  '<div class="sec">② 符号先认清楚，再看每一步在动谁</div>',
  '<div class="kvs">',
  '  <div class="k">ΔE（阶差）</div><div class="v"><span class="fm">ΔE = 大阶 − 小阶</span> 它就是小阶那个数要右移的位数。3 阶的和 2 阶的相加，2 阶那个得往右挪 1 位才够得着。</div>',
  '  <div class="k">尾数 M</div><div class="v">真正做加减的<b>只有它</b>。阶码从头到尾不参与运算，只负责记账 —— 所以「尾数溢出」和「阶码溢出」压根是两回事。</div>',
  '  <div class="k">为什么只许右移</div><div class="v">小阶尾数右移 = 除以 2，丢的是最低位，还能靠舍入补一点；让大阶左移 = 乘 2，会把最高位挤出字长，丢了<b>永远补不回来</b>。</div>',
  '  <div class="k">规格化怎么判</div><div class="v">双符号位指尾数带两位符号：正常是 <span class="fm">00.…</span> 或 <span class="fm">11.…</span>。最高位和符号位相同 → <b>左规</b>：左移 1 位、阶码 −1，可能要连挪好几次；变成 <span class="fm">01.…</span> 或 <span class="fm">10.…</span> → <b>右规</b>：右移 1 位、阶码 +1，最多做一次。</div>',
  '  <div class="k">舍入的两种</div><div class="v"><b>0 舍 1 入</b> —— 丢掉的那位是 1 就进一；<b>恒置 1</b> —— 不看丢掉什么，末位一律写 1。对阶右移和右规之后都要补一次舍入。</div>',
  '  <div class="k">溢出只看阶码</div><div class="v">阶码上溢 → 真溢出，报错；阶码下溢 → 直接当 0（机器零）；尾数溢出看着吓人，右规一步就修好了。</div>',
  '</div>',
  '',
  '<div class="sec a">③ 四道门槛，各有一句判据</div>',
  '<div class="cols">',
  '  <div class="px p1"><div class="bhead"><i>对阶</i><b>只右移，不左移</b></div><span>小阶向大阶看齐，尾数右移 ΔE 位；反过来会挤掉高位有效数字。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>尾数加减</i><b>阶码不动</b></div><span>两边阶码已经对齐了，这一步只把两个尾数（连同符号位）按补码加减。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>规格化</i><b>左规多次，右规一次</b></div><span>左规一位一位挪，可能要好几次；右规说明尾数已 ≥ 1，挪一位就够。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>判溢出</i><b>只认阶码</b></div><span>尾数溢出是假警报，右规能救；阶码上溢才是真的算不出来。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>计算机组成原理 · 数据的表示和运算 · 浮点数的加减运算</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/co-01-float-add.html', page({
  title: '核心知识点 · 浮点数的加减运算五步',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written co-01-float-add.html');
