import { page, save } from '../lib/page.mjs';
import { T, R, arrow, svg, palette } from '../lib/svg.mjs';

const W = 1040, H = 480;
const g = [];
g.push(R(20, 20, 1000, 440, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const SX = 40, SW = 68, SH = 60, SY = 70, SP = 74;
const scx = (i) => SX + i * SP + SW / 2;
const chains = {
  1: ['14', '01', '27', '79'],
  3: ['68', '55'],
  6: ['19', '84'],
  7: ['20'],
  10: ['23', '10'],
  11: ['11'],
};
const NW = 62, NH = 44, ROW0 = 180, RP = 64;

for (let i = 0; i < 13; i++) {
  const on = chains[i] !== undefined;
  g.push(R(SX + i * SP, SY, SW, SH, {
    fill: on ? palette.brand.fill : 'var(--surface)',
    stroke: on ? 'var(--brand)' : 'var(--line-strong)',
    sw: on ? 1.8 : 1.2, rx: 10,
  }));
}
Object.keys(chains).map(Number).forEach((b) => {
  const x = scx(b);
  g.push(arrow(x, SY + SH + 2, x, ROW0 - 4, { stroke: 'var(--line-strong)', sw: 1.6 }));
  chains[b].forEach((k, j) => {
    const y = ROW0 + j * RP;
    g.push(R(x - NW / 2, y, NW, NH, {
      fill: j === 0 ? 'color-mix(in srgb, var(--brand) 18%, var(--surface))' : palette.brand.fill,
      stroke: 'var(--brand)', sw: j === 0 ? 2 : 1.4, rx: 8,
    }));
    if (j > 0) g.push(arrow(x, y - RP + NH + 2, x, y - 6, { stroke: 'var(--brand)', sw: 1.6 }));
  });
});

g.push(T(44, 52, '桶数组：13 个链首指针，下标 0…12', { size: 13, weight: 800, fill: 'var(--muted)' }));
Object.keys(chains).map(Number).forEach((b) => {
  const x = scx(b);
  chains[b].forEach((k, j) => {
    const y = ROW0 + j * RP;
    g.push(T(x, y + 28, j === 0 ? b + '·' + k : k, {
      size: j === 0 ? 14 : 16, weight: 900, anchor: 'middle', mono: true,
      fill: 'var(--brand-ink)',
    }));
  });
});

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.5.3 拉链法 · 7.5.4 性能分析</span>',
  '  </div>',
  '  <h1 class="title">拉链法与装填因子：ASL 当场数</h1>',
  '  <p class="subtitle">同义词挂成一条链，桶空就空着；装填因子只管冲突率，ASL 得按链上手数</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>12/13</b>装填因子 α</span><span class="sep"></span><span class="item"><b>1.75</b>成功 ASL</span><span class="sep"></span><span class="item"><b>2.5</b>同样的表换线性探测</span></div>',
  '',
  '<div class="sec">① 每个桶只存链首指针，同义词挂在链上</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">13 个格子是散列表的 13 个单元，下标 0~12；结点里写「桶号·关键字」，往下依次是这条链的第 2、3、4 个结点。空桶就空着 —— 所以 12 条记录占 13 个桶，装填因子 α = 12/13 ≈ 0.92。</div></div>',
  '',
  '<div class="sec t">② 三个数怎么当场数出来</div>',
  '<div class="kvs">',
  '  <div class="k">桶里存什么</div><div class="v">散列地址为 i 的记录全部挂成同一张链表，第 i 个单元只存<b>这条链的头指针</b>；查找、插入、删除都在这条链上做</div>',
  '  <div class="k">装填因子</div><div class="v">α = <b>n / m</b>（n = 表中记录数，m = 散列表长度）；本例 12 条记录、13 个桶，α = 12/13 ≈ <b>0.92</b></div>',
  '  <div class="k">成功 ASL</div><div class="v">链里第 j 个结点要比 j 次：(1+2+3+4) + (1+2) + (1+2) + 1 + (1+2) + 1 = <b>21</b>，ASL = 21/12 = <b>1.75</b></div>',
  '  <div class="k">失败 ASL</div><div class="v">要一路走到空指针才算失败，得把那条链扫完；13 个桶合起来共 12 个结点，平均 <b>12/13 ≈ 0.92</b> 次比较，正好等于 α</div>',
  '  <div class="k">谁决定 ASL</div><div class="v">散列函数、冲突处理方法和装填因子三者共同决定；ASL 主要依赖 α，<b>不直接依赖 n 或 m</b> —— α 越大表越满，撞得越凶</div>',
  '</div>',
  '',
  '<div class="sec a">③ 什么时候该用拉链法</div>',
  '<div class="cols3">',
  '  <div class="px p1"><div class="bhead"><i>经常插删</i><b>用拉链法</b></div><span>链上摘一个结点就行；开放定址法不能物理删除，只能打删除标记，标记攒多了表就废了一半。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>α 偏大</i><b>冲突变多</b></div><span>表越满，散列地址越容易撞；拉链法的链会变长，线性探测则会堆成一片。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>换个处理方法</i><b>ASL 立刻变</b></div><span>同样是 12 个关键字、同一个 H(key)=key%13：拉链法 1.75，线性探测 2.5。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 拉链法、装填因子与 ASL</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-16-chaining.html', page({
  title: '核心知识点 · 拉链法、装填因子与 ASL',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-16-chaining.html');