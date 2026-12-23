import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 380;
const g = [];
g.push(R(20, 20, 1000, 340, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 52, '以 n = 5 的顺序查找为例：Cᵢ = n − i + 1（第 i 个要比几次），Pᵢ = 1/n', { size: 13, fill: 'var(--muted)' }));

const BASE = 320, UNIT = 42, BW = 76, GAP = 34, X0 = 262;
const C = [5, 4, 3, 2, 1];
for (let i = 0; i < 5; i++) {
  const x = X0 + i * (BW + GAP);
  const h = C[i] * UNIT;
  const top = BASE - h;
  g.push(R(x, top, BW, h, { fill: 'color-mix(in srgb, var(--brand) 12%, var(--surface))', stroke: 'var(--brand)', sw: 1.4, rx: 8 }));
  const wh = (C[i] / 5) * UNIT;
  g.push(R(x, BASE - wh, BW, wh, { fill: 'color-mix(in srgb, var(--amber) 55%, var(--surface))', stroke: 'var(--amber)', sw: 1.6, rx: 6 }));
  g.push(T(x + BW / 2, top - 12, String(C[i]), { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--ink)' }));
  g.push(T(x + BW / 2, 344, 'i=' + (i + 1), { size: 12.5, weight: 800, anchor: 'middle', mono: true, fill: 'var(--muted)' }));
}
g.push(L(240, BASE, 800, BASE, { stroke: 'var(--line-strong)', sw: 1.6 }));
g.push(T(812, 186, 'ASL = Σ Pᵢ·Cᵢ', { size: 14, weight: 900, fill: 'var(--ink)' }));
g.push(T(812, 218, '= (5+4+3+2+1)/5', { size: 13, weight: 800, mono: true, fill: 'var(--ink-2)' }));
g.push(T(812, 262, '= 3', { size: 22, weight: 900, mono: true, fill: 'var(--brand-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.1 查找的基本概念</span>',
  '  </div>',
  '  <h1 class="title">查找与平均查找长度：比较次数按概率加权</h1>',
  '  <p class="subtitle">表静就顺序/折半，表动才上二叉排序树</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>Σ PᵢCᵢ</b>ASL 定义</span><span class="sep"></span><span class="item"><b>1/n</b>等概率</span><span class="sep"></span><span class="item"><b>2 类</b>静态 / 动态</span></div>',
  '',
  '<div class="sec">① 每个元素比几次，乘上它被查的概率才有意义</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">柱子高就是 Cᵢ（找到第 i 个元素要比几次），柱底琥珀段是这个元素真正贡献给 ASL 的那一份 PᵢCᵢ；五段琥珀加起来正好 3。</div></div>',
  '',
  '<div class="sec t">② ASL 里的四个符号怎么读</div>',
  '<div class="kvs">',
  '  <div class="k">查找表</div><div class="v">同一类型的数据元素（记录）组成的集合，常见操作只有两种：查询符合条件的数据元素、插入或删除数据元素</div>',
  '  <div class="k">关键字</div><div class="v">数据元素中<b>唯一标识</b>该元素的某个数据项的值，基于关键字的查找应返回唯一结果</div>',
  '  <div class="k">静态查找表</div><div class="v">操作只涉及查找、无须动态修改 —— 顺序查找、折半查找都只服务这类表</div>',
  '  <div class="k">动态查找表</div><div class="v">要支持插入或删除 —— 二叉排序树查找走这类；散列查找既可用于静态表也可用于动态表</div>',
  '  <div class="k">ASL 定义</div><div class="v"><span class="fm">ASL = Σ PᵢCᵢ</span>，其中 <b>n</b> = 查找表的长度、<b>Pᵢ</b> = 查找第 i 个元素的概率（等概率时 Pᵢ = 1/n）、<b>Cᵢ</b> = 找到第 i 个元素所需的比较次数；一次查找的<b>查找长度</b>就是该次查找的关键字比较次数</div>',
  '  <div class="k">两种口径</div><div class="v">同一个 ASL 要分开算两次：查找<b>成功</b>的 ASL 用「查到目标要比几次」，查找<b>失败</b>的 ASL 用「确认不存在要比几次」，两者一般不相等</div>',
  '  <div class="k">为什么加权</div><div class="v">各元素被查的概率并不相等，直接平均会偏；把概率乘进去，ASL 才是衡量查找算法效率的核心指标，n = 5 的顺序查找代入得 <b>ASL = 3 = (n+1)/2</b></div>',
  '</div>',
  '',
  '<div class="sec a">③ 表的动静决定选哪种结构</div>',
  '<div class="cols3">',
  '  <div class="px p3"><div class="bhead"><i>表是静态的</i><b>顺序或折半</b></div><span>只查不改时，顺序查找连链表都能用；折半查找要求关键字有序且顺序存储，但 ASL 只有 O(log₂n)。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>表要频繁插删</i><b>二叉排序树</b></div><span>插入删除只改指针，平均 O(log₂n)；有序顺序表要维持有序就得挪元素，代价 O(n)。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>散列查找</i><b>两类表都能用</b></div><span>既可用于静态表也可用于动态表，取决于具体实现；它的 ASL 由装填因子决定，不按比较次数逐层累加。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 查找与平均查找长度</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-01-asl.html', page({
  title: '核心知识点 · 查找与平均查找长度',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-01-asl.html');
