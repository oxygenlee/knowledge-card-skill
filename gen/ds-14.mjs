import { page, save } from '../lib/page.mjs';
import { T, R, path, svg, palette } from '../lib/svg.mjs';

const W = 1040, H = 450;
const g = [];
g.push(R(20, 20, 1000, 410, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const KX = 56, KW = 150, KH = 50, KR = KX + KW;
const ADX = 780, ADW = 200, ADH = 50;
const FX = 400, FY = 195, FW = 240, FH = 120;

const keys = [
  { v: '14', y: 88,  conflict: false },
  { v: '68', y: 150, conflict: false },
  { v: '19', y: 212, conflict: true  },
  { v: '84', y: 274, conflict: true  },
  { v: '23', y: 336, conflict: false },
];
const addrs = [
  { a: '1',  y: 88,  conflict: false },
  { a: '3',  y: 150, conflict: false },
  { a: '6',  y: 243, conflict: true  },
  { a: '10', y: 336, conflict: false },
];

g.push(R(FX, FY, FW, FH, { fill: 'color-mix(in srgb, var(--brand) 7%, var(--surface))', stroke: 'var(--brand)', sw: 1.6, rx: 14 }));
keys.forEach((k) => {
  g.push(R(KX, k.y, KW, KH, {
    fill: k.conflict ? 'color-mix(in srgb, var(--rose) 14%, var(--surface))' : palette.brand.fill,
    stroke: k.conflict ? 'var(--rose)' : 'var(--brand)',
    sw: k.conflict ? 2.2 : 1.4, rx: 10,
  }));
});
addrs.forEach((a) => {
  g.push(R(ADX, a.y, ADW, ADH, {
    fill: a.conflict ? 'color-mix(in srgb, var(--rose) 14%, var(--surface))' : palette.teal.fill,
    stroke: a.conflict ? 'var(--rose)' : 'var(--teal)',
    sw: a.conflict ? 2.2 : 1.4, rx: 10,
  }));
});

const fanIn = [215, 235, 252, 269, 289];
const fanOut = [225, 245, 265, 285];
keys.forEach((k, i) => {
  const y1 = k.y + KH / 2, y2 = fanIn[i];
  g.push(path('M' + KR + ',' + y1 + ' C' + (KR + 78) + ',' + y1 + ' ' + (FX - 78) + ',' + y2 + ' ' + (FX - 2) + ',' + y2,
    { stroke: k.conflict ? 'var(--rose)' : 'var(--brand)', sw: 1.8, arrow: true, cap: true }));
});
addrs.forEach((a, i) => {
  const y1 = fanOut[i], y2 = a.y + ADH / 2;
  g.push(path('M' + (FX + FW + 2) + ',' + y1 + ' C' + (FX + FW + 50) + ',' + y1 + ' ' + (ADX - 50) + ',' + y2 + ' ' + (ADX - 2) + ',' + y2,
    { stroke: a.conflict ? 'var(--rose)' : 'var(--teal)', sw: 1.8, arrow: true, cap: true }));
});

g.push(T(131, 66, '关键字 key', { size: 13, fill: 'var(--muted)', weight: 800, anchor: 'middle' }));
g.push(T(880, 66, '地址 Addr', { size: 13, fill: 'var(--muted)', weight: 800, anchor: 'middle' }));
keys.forEach((k) => g.push(T(KX + KW / 2, k.y + 31, k.v, {
  size: 18, weight: 900, anchor: 'middle', mono: true,
  fill: k.conflict ? 'var(--rose-ink)' : 'var(--brand-ink)',
})));
addrs.forEach((a) => g.push(T(ADX + ADW / 2, a.y + 31, '地址 ' + a.a, {
  size: 16, weight: 900, anchor: 'middle',
  fill: a.conflict ? 'var(--rose-ink)' : 'var(--teal-ink)',
})));
g.push(T(520, 245, 'H(key) = key % 13', { size: 15, weight: 900, anchor: 'middle', mono: true, fill: 'var(--brand-ink)' }));
g.push(T(520, 276, '把关键字映射成地址', { size: 12.5, weight: 800, anchor: 'middle', fill: 'var(--muted)' }));
g.push(T(880, 322, '冲突：两个关键字互称同义词', { size: 12.5, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.5.2 散列函数的构造方法</span>',
  '  </div>',
  '  <h1 class="title">散列函数四种构造：除留余数最常用</h1>',
  '  <p class="subtitle">函数只负责把关键字散匀，撞车归冲突处理管；p 取不大于表长的质数</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>4</b>种构造法</span><span class="sep"></span><span class="item"><b>O(1)</b>理想查找</span><span class="sep"></span><span class="item"><b>%p</b>最常用的一个</span></div>',
  '',
  '<div class="sec">① 它只干一件事：把关键字换成地址</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">同一份 H(key) = key % 13，14 落到 1 号地址、19 和 84 都落到 6 号地址。撞在同一格就是冲突，这两个关键字互称同义词 —— 散列函数只决定落点，撞不撞得上它管不了。</div></div>',
  '',
  '<div class="sec t">② 四种构造法各自怎么散</div>',
  '<div class="kvs">',
  '  <div class="k">直接定址法</div><div class="v"><span class="fm">H(key) = key 或 H(key) = a·key + b</span>（a、b 为常数）；计算最简单、<b>不会产生冲突</b>，只适合关键字基本连续的情形 —— 关键字稀疏、空位多就白白浪费空间</div>',
  '  <div class="k">除留余数法</div><div class="v"><span class="fm">H(key) = key % p</span>；p 取<b>不大于表长 m 且最接近 m 的质数</b>。它最简单也最常用，p 选对了才能让关键字近似等概率落满整个地址空间</div>',
  '  <div class="k">数字分析法</div><div class="v">关键字是 r 进制数时，挑<b>数码分布均匀的那几位</b>拼成散列地址；只适合关键字集合已知且固定的场合，集合一变就得重新构造</div>',
  '  <div class="k">平方取中法</div><div class="v">取关键字<b>平方值的中间几位</b>作地址；平方运算把每一位都算了进去，分布更均匀，适合各位取值不均或关键字位数较少的情形</div>',
  '</div>',
  '',
  '<div class="sec a">③ 造函数之前先守四条</div>',
  '<div class="cols">',
  '  <div class="px p1"><div class="bhead"><i>定义域</i><b>装下全部关键字</b></div><span>定义域必须包含全部关键字，值域范围则由散列表的大小决定，不是关键字的取值范围。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>地址分布</i><b>越均匀越少撞</b></div><span>地址应尽可能均匀地铺满整个地址空间，这是唯一能比较两个散列函数好坏的地方。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>计算代价</i><b>常数时间算完</b></div><span>每次查找都要先算一遍它，所以散列函数必须尽量简单，不能带循环和复杂变换。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>冲突</i><b>函数管不了</b></div><span>再好的散列函数也无法绝对避免冲突，撞上之后要靠下一个地址 —— 那是处理冲突的事。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 散列函数的四种构造法</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-14-hash-func.html', page({
  title: '核心知识点 · 散列函数的四种构造法',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-14-hash-func.html');