import { page, save } from '../lib/page.mjs';
import { T, R, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 400;
const g = [];
g.push(R(20, 20, 1000, 360, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 52, '索引表（块最大关键字 · 块起始地址）：3 项 → 查找表：3 块，每块 3 个记录', { size: 13, fill: 'var(--muted)' }));

const ROWS = [110, 180, 250], CH = 62, CY = (y) => y + CH / 2;
const MAXK = ['32', '64', '96'], ADDR = ['0', '3', '6'];
const BLOCKS = [['24', '8', '32'], ['61', '45', '64'], ['78', '70', '96']];

for (let r2 = 0; r2 < 3; r2++) {
  const y = ROWS[r2], cy = CY(y);
  g.push(R(60, y, 100, CH, { fill: 'color-mix(in srgb, var(--amber) 16%, var(--surface))', stroke: 'var(--amber)', sw: 1.6, rx: 10 }));
  g.push(R(162, y, 100, CH, { fill: 'color-mix(in srgb, var(--amber) 8%, var(--surface))', stroke: 'var(--amber)', sw: 1.3, rx: 10 }));
  g.push(T(110, cy + 6, MAXK[r2], { size: 17, weight: 900, anchor: 'middle', mono: true, fill: 'var(--amber-ink)' }));
  g.push(T(212, cy + 5, ADDR[r2], { size: 14, weight: 800, anchor: 'middle', mono: true, fill: 'var(--ink-2)' }));
  g.push(arrow(268, cy, 392, cy, { stroke: 'var(--brand)', sw: 2.0 }));
  for (let c = 0; c < 3; c++) {
    const x = 400 + c * 188;
    g.push(R(x, y, 184, CH, { fill: 'color-mix(in srgb, var(--brand) 9%, var(--surface))', stroke: 'var(--brand)', sw: 1.3, rx: 10 }));
    g.push(T(x + 92, cy + 6, BLOCKS[r2][c], { size: 17, weight: 900, anchor: 'middle', mono: true, fill: 'var(--brand-ink)' }));
  }
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.2.3 分块查找</span>',
  '  </div>',
  '  <h1 class="title">分块查找：s 取 √n 时 ASL 最小</h1>',
  '  <p class="subtitle">索引表先定块，块内再顺序扫，总代价是两段 ASL 相加</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>√n + 1</b>最小 ASL</span><span class="sep"></span><span class="item"><b>b = s = √n</b>最优分法</span><span class="sep"></span><span class="item"><b>2 步</b>先定块再块内</span></div>',
  '',
  '<div class="sec">① 索引表定块，块内再扫：代价分两段</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">先用 key 逐项比索引表的最大关键字定块（右列就是该块的起始地址，箭头指过去），再在那一块里顺序扫 3 个记录；块内是乱序的，因为块间已经有序，乱序不影响正确性。</div></div>',
  '',
  '<div class="sec t">② 两段代价怎么合起来</div>',
  '<div class="kvs">',
  '  <div class="k">块间有序</div><div class="v">任意前一块的<b>最大关键字</b>小于后一块中的所有关键字；块内元素可以无序 —— 这正是它既保留动态性、又比纯顺序查找快的原因</div>',
  '  <div class="k">索引表</div><div class="v">每项两个字段：该块的<b>最大关键字</b> + 该块的<b>起始地址</b>，索引表本身按最大关键字有序排列</div>',
  '  <div class="k">两步走</div><div class="v">① 在索引表中确定待查记录所在的块（顺序查找、折半查找都可以）② 在目标块内做顺序查找</div>',
  '  <div class="k">ASL 公式</div><div class="v">设表长 <b>n</b> 均分成 <b>b</b> 块、每块 <b>s</b> 个记录（n = bs），两段都用顺序查找：<span class="fm">ASL = LI + LS = (b+1)/2 + (s+1)/2 = (s²+2s+n)/(2s)</span>，其中 <b>LI</b> = 索引查找的平均查找长度、<b>LS</b> = 块内查找的平均查找长度</div>',
  '  <div class="k">最优块长</div><div class="v">把 s = √n 代入，ASL 取到最小值 <b>√n + 1</b>；n = 9、b = s = 3 时 ASL = (3+1)/2 + (3+1)/2 = <b>4 = √9 + 1</b>，块长再小或再大都会变差</div>',
  '  <div class="k">和折半比</div><div class="v">分块查找的 ASL 量级是 O(√n)，折半是 O(log₂n)、顺序查找是 O(n)；但分块只要求块间有序，插删只在一个块内挪动，动态性比"每次都要保持整体有序"的顺序表好</div>',
  '  <div class="k">代价</div><div class="v">索引表要额外占用存储，索引查找也带来系统开销；但分块结构把块内查找的范围限制住了，总体效率仍显著优于普通的顺序查找</div>',
  '</div>',
  '',
  '<div class="sec a">③ 块长别凭感觉挑</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>s 越小越好</i><b>不成立</b></div><span>s 小则块数 b = n/s 变大，索引那一段 (b+1)/2 反而涨；两项之和只在 s = √n 处取最小。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>s 越大越好</i><b>不成立</b></div><span>s 大则块内要逐个扫过去，(s+1)/2 这一项变大 —— 只是把代价从索引段挪到了块内段。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>块内也能折半</i><b>只能顺序</b></div><span>块内无序，块内查找只能是顺序查找；能折半的是索引表，因为它按最大关键字有序。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 分块查找</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-05-block-search.html', page({
  title: '核心知识点 · 分块查找',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-05-block-search.html');
