import { page, save } from '../lib/page.mjs';
import { T, R, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 420;
const g = [];
g.push(R(20, 20, 1000, 380, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const CW = 76, GAP = 6, CH = 56;
// 两栏底框
g.push(R(36, 64, 470, 316, { fill: 'var(--surface)', stroke: 'var(--line)', sw: 1.3, rx: 14 }));
g.push(R(534, 64, 470, 316, { fill: 'var(--surface)', stroke: 'var(--line)', sw: 1.3, rx: 14 }));

// 结点：cx 中心、cy 顶边、keys 关键字数组
const node = (cx, cy, keys, o = {}) => {
  const n = keys.length;
  const w = n * CW + (n - 1) * GAP;
  g.push(R(cx - w / 2 - 12, cy - 14, w + 24, CH + 28, {
    fill: o.frameFill || 'color-mix(in srgb, var(--brand) 5%, var(--surface))',
    stroke: o.frameStroke || 'var(--brand)', sw: 1.5, rx: 10,
  }));
  keys.forEach((k, i) => {
    const x = cx - w / 2 + i * (CW + GAP);
    g.push(R(x, cy, CW, CH, {
      fill: o.cellFill || 'color-mix(in srgb, var(--amber) 18%, var(--surface))',
      stroke: o.cellStroke || 'var(--amber)', sw: 1.4, rx: 8,
    }));
    g.push(T(x + CW / 2, cy + 35, k, { size: 17, weight: 900, anchor: 'middle', mono: true, fill: o.ink || 'var(--amber-ink)' }));
  });
};

// ===== 左：B 树 =====
g.push(T(58, 94, 'm 阶 B 树', { size: 17, weight: 900, fill: 'var(--brand-ink)' }));
node(271, 114, ['20']);
g.push(L(250, 184, 150, 236, { stroke: 'var(--line-strong)', sw: 1.6 }));
g.push(L(292, 184, 392, 236, { stroke: 'var(--line-strong)', sw: 1.6 }));
node(150, 250, ['8', '12']);
node(392, 250, ['25', '30']);
g.push(T(58, 366, 'n 个关键字 → n+1 棵子树；每个关键字全树只出现一次', { size: 13, weight: 800, fill: 'var(--ink-2)' }));

// ===== 右：B+ 树 =====
g.push(T(556, 94, 'm 阶 B+ 树', { size: 17, weight: 900, fill: 'var(--teal-ink)' }));
const teal = { frameStroke: 'var(--teal)', frameFill: 'color-mix(in srgb, var(--teal) 5%, var(--surface))', cellFill: 'color-mix(in srgb, var(--teal) 14%, var(--surface))', cellStroke: 'var(--teal)', ink: 'var(--teal-ink)' };
node(769, 114, ['12', '30'], teal);
g.push(L(728, 184, 660, 236, { stroke: 'var(--line-strong)', sw: 1.6 }));
g.push(L(810, 184, 880, 236, { stroke: 'var(--line-strong)', sw: 1.6 }));
node(660, 250, ['8', '12'], teal);
node(880, 250, ['25', '30'], teal);
g.push(arrow(756, 278, 784, 278, { stroke: 'var(--teal)', sw: 2.4 }));
g.push(T(556, 366, 'n 个关键字 → n 棵子树；非叶只是副本，叶子拉成链', { size: 13, weight: 800, fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.4.2 B+树的基本概念</span>',
  '  </div>',
  '  <h1 class="title">B+树：关键字全下放到叶，非叶只当索引</h1>',
  '  <p class="subtitle">n 个关键字配 n 棵树，叶间拉一根链就能顺着扫</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>n</b>关键字配 n 子树</span><span class="sep"></span><span class="item"><b>全量</b>数据只在叶</span><span class="sep"></span><span class="item"><b>1</b>条链串起所有叶</span></div>',
  '',
  '<div class="sec">① 同样的关键字，两棵树长得不一样</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">左边每个关键字只在一处出现；右边的 12 和 30 既是叶子里的数据，又被抄一份到上层当路标，叶子之间再用箭头串起来 —— 所以 B+ 树才有两条查找路径。</div></div>',
  '',
  '<div class="sec t">② 六条差别，一条一条对</div>',
  '<div class="cmp">',
  '  <div class="hh">对比维度</div><div class="hh t">m 阶 B 树</div><div class="hh a">m 阶 B+ 树</div>',
  '  <div>子树数</div><div>有 n 个关键字的结点带 <b>n+1</b> 棵子树</div><div>有 n 个关键字的结点恰好带 <b>n</b> 棵子树，一个关键字对一棵子树</div>',
  '  <div>关键字范围</div><div>非根非叶结点 ⌈m/2⌉−1 ≤ n ≤ m−1；根结点 1 ≤ n ≤ m−1</div><div>非根分支结点 ⌈m/2⌉ ≤ n ≤ m；非叶根结点 2 ≤ n ≤ m</div>',
  '  <div>关键字存放</div><div>每个关键字只出现一次，终端结点与其他结点的关键字互不重复</div><div>所有关键字和记录指针都放在叶结点；非叶里的是副本，通常是子树中的最大关键字</div>',
  '  <div>结点作用</div><div>每个结点都存数据，任何一个结点都可能是查找终点</div><div>只有叶结点含完整数据，非叶纯做索引，只放最大关键字和指针</div>',
  '  <div>顺序查找</div><div>不支持按关键字顺序遍历，只能从根出发多路往下找</div><div>有头指针指向最小的叶结点，所有叶结点按关键字顺序连成线性链表，可顺序遍历、可范围查询</div>',
  '  <div>查找终止</div><div>在某个结点内碰到相等关键字就停，不往下走</div><div>在非叶结点碰到相等也不停，一路查到叶结点为止，每次查找都走一条根到叶的路径</div>',
  '</div>',
  '',
  '<div class="sec a">③ 为什么数据库索引偏爱 B+ 树</div>',
  '<div class="kvs">',
  '  <div class="k">同样一页装得多</div><div class="v">非叶结点只有关键字和指针、没有记录，结构更紧凑，<b>一个磁盘块能装下更多关键字</b> —— 分支更多、树更矮，查找时读盘次数更少</div>',
  '  <div class="k">范围查询直接扫叶</div><div class="v">要查「20 到 50 之间的所有记录」，顺着叶结点那根链一路扫下去就行，不用反复从根出发；B 树做不到这一点，得一个一个单独查</div>',
  '  <div class="k">每次都要走到叶</div><div class="v">B+ 树的查找路径长度永远等于树高，<b>查询时间稳定</b>；B 树在中间结点就可能命中，快慢取决于关键字落在哪一层</div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · B+树与B树的区别</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-13-bplus.html', page({
  title: '核心知识点 · B+树与B树的区别',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-13-bplus.html');
