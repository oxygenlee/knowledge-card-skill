import { page, save } from '../lib/page.mjs';
import { T, R, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 420;
const g = [];
g.push(R(20, 20, 1000, 380, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));
g.push(T(44, 54, 'm=3 的 B 树：一个结点最多 m−1 = 2 个关键字，塞进第 3 个就必须裂', { size: 13, fill: 'var(--muted)', weight: 700 }));

const CW = 76, GAP = 6, CELL_H = 56, CY = 140;
const stage = (cx, keys, o = {}) => {
  const n = keys.length;
  const w = n * CW + (n - 1) * GAP;
  const fx = cx - w / 2 - 12;
  g.push(R(fx, CY - 14, w + 24, CELL_H + 28, {
    fill: o.frameFill || 'color-mix(in srgb, var(--brand) 5%, var(--surface))',
    stroke: o.frameStroke || 'var(--brand)', sw: 1.6, rx: 10,
  }));
  keys.forEach((k, i) => {
    const x = cx - w / 2 + i * (CW + GAP);
    const hot = o.hot === i;
    g.push(R(x, CY, CW, CELL_H, {
      fill: hot ? 'color-mix(in srgb, var(--rose) 20%, var(--surface))' : 'color-mix(in srgb, var(--amber) 18%, var(--surface))',
      stroke: hot ? 'var(--rose)' : 'var(--amber)', sw: hot ? 2.2 : 1.4, rx: 8,
    }));
    g.push(T(x + CW / 2, CY + 35, k, {
      size: 17, weight: 900, anchor: 'middle', mono: true,
      fill: hot ? 'var(--rose-ink)' : 'var(--amber-ink)',
    }));
  });
};

g.push(T(200, 96, '① 插入前：2 = m−1，已满', { size: 13, weight: 900, anchor: 'middle', fill: 'var(--ink-2)' }));
g.push(T(520, 96, '② 插入 60：3 > m−1，溢出', { size: 13, weight: 900, anchor: 'middle', fill: 'var(--rose-ink)' }));
g.push(T(850, 96, '③ 分裂：中键 52 上移', { size: 13, weight: 900, anchor: 'middle', fill: 'var(--teal-ink)' }));

stage(200, ['50', '52']);
stage(520, ['50', '52', '60'], { hot: 2, frameStroke: 'var(--rose)', frameFill: 'color-mix(in srgb, var(--rose) 6%, var(--surface))' });
stage(790, ['50'], { frameStroke: 'var(--teal)', frameFill: 'color-mix(in srgb, var(--teal) 6%, var(--surface))' });
stage(910, ['60'], { frameStroke: 'var(--teal)', frameFill: 'color-mix(in srgb, var(--teal) 6%, var(--surface))' });

g.push(arrow(300, 168, 378, 168, { stroke: 'var(--line-strong)', sw: 2 }));
g.push(arrow(660, 168, 730, 168, { stroke: 'var(--line-strong)', sw: 2 }));

// 中键 52 往上搬
g.push(arrow(850, 250, 850, 208, { stroke: 'var(--teal)', sw: 2.4 }));
g.push(R(810, 254, 80, 48, { fill: 'color-mix(in srgb, var(--teal) 16%, var(--surface))', stroke: 'var(--teal)', sw: 1.6, rx: 8 }));
g.push(T(850, 286, '52', { size: 17, weight: 900, anchor: 'middle', mono: true, fill: 'var(--teal-ink)' }));

g.push(R(44, 320, 952, 1.4, { fill: 'var(--line)' }));
g.push(T(52, 348, '分裂只做一件事：把第 ⌈m/2⌉ 个关键字交给父结点，左半留在原结点、右半搬进新结点', { size: 13, weight: 700, fill: 'var(--ink-2)' }));
g.push(T(52, 378, '父结点收下后若也到 m 个，就照同样办法继续往上裂；裂到根，树高才 +1', { size: 13, weight: 700, fill: 'var(--ink-2)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.4.1 B树及其基本操作</span>',
  '  </div>',
  '  <h1 class="title">B树：插入靠分裂长高，删除靠借与合并</h1>',
  '  <p class="subtitle">满了从中键裂，空了向兄弟借，借不到就合并</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>m−1</b>关键字就满</span><span class="sep"></span><span class="item"><b>⌈m/2⌉−1</b>删到这就不够</span><span class="sep"></span><span class="item"><b>唯一</b>长高方式：根裂</span></div>',
  '',
  '<div class="sec">① 分裂三步：中键永远是那个被搬上去的</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">步骤 ② 到 ③ 之间只有一次操作：把整排关键字从中间劈开，中点那个（这里是 52）单独交给父结点，左半不动、右半整体搬进新结点。</div></div>',
  '',
  '<div class="sec t">② 插入四句话</div>',
  '<div class="kvs">',
  '  <div class="k">先定位</div><div class="v">用查找算法一路向下，最后必然落到一个<b>外部叶结点</b>上（说明没找到），而真正要插进去的位置是它的父结点，也就是最底层的终端结点</div>',
  '  <div class="k">放得下就直接放</div><div class="v">插完该结点的关键字数仍 ≤ <span class="fm">m−1</span>，就地放进有序位置，其它结点一个都不用动</div>',
  '  <div class="k">放不下就裂</div><div class="v">关键字数到 m 个超过上限：新建一个结点，从<b>第 ⌈m/2⌉ 个关键字</b>处劈开 —— 中键提升进父结点，左半留在原结点，右半搬进新结点</div>',
  '  <div class="k">裂会往上传染</div><div class="v">父亲收下中键后也可能到 m 个，同样递归裂；一直裂到根时根也裂开、中键成为新根，<b>树高 +1</b> —— 这是 B 树唯一的增高方式</div>',
  '</div>',
  '',
  '<div class="sec a">③ 删除：先把问题挪到终端结点，再分四种情况补够数</div>',
  '<div class="cols">',
  '  <div class="px p3"><div class="bhead"><i>删的是内部结点</i><b>先顶替</b></div><span>用它的前驱（左子树里最右下的关键字）或后继（右子树里最左下的关键字）顶替，然后去删那个前驱/后继 —— 它一定落在终端结点里，问题就转过来了。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>删完还够数</i><b>直接删</b></div><span>被删关键字所在结点原本有 ≥ ⌈m/2⌉ 个关键字，删掉一个后仍 ≥ ⌈m/2⌉−1，符合定义，直接删走，别的都不动。</span></div>',
  '  <div class="px p2"><div class="bhead"><i>自己不够、兄弟够</i><b>父子换位</b></div><span>自己是 ⌈m/2⌉−1 个而相邻兄弟 ≥ ⌈m/2⌉ 个：把父结点里隔开两者的那个关键字下移补进来，再把兄弟的最小（或最大）关键字上移填进父结点。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>兄弟也不够</i><b>合并，往上推</b></div><span>自己与兄弟都只有 ⌈m/2⌉−1 个：把两者连同父结点里隔开它们的关键字并成一个结点。父结点因此少一个关键字，若只剩 0 个且它就是根，删掉根、新结点当根，树高 −1。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · B树的插入与删除</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-12-btree-ops.html', page({
  title: '核心知识点 · B树的插入与删除',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-12-btree-ops.html');
