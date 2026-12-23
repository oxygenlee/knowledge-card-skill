import { page, save } from '../lib/page.mjs';
import { T, R, L, svg } from '../lib/svg.mjs';

// 卡 33 最佳归并树 —— 树：三叉哈夫曼归并树 + 0 权虚段
const W = 1040, H = 484;
const g = [];
g.push(R(20, 20, 1000, 444, { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 }));

const NW = 62, NH = 44, cx = (x) => x, cy = (y) => y;
const root = [520, 76], l1 = [[280, 184], [520, 184], [760, 184]];
const l2 = [[155, 292], [280, 292], [405, 292], [665, 292], [760, 292], [855, 292]];
const l3 = [[70, 396], [155, 396], [240, 396]];
const EA = 'var(--line-strong)';

const edge = (a, b) => L(a[0], a[1], b[0], b[1], { stroke: EA, sw: 1.5 });
for (const n of l1) g.push(edge(root, n));
for (const n of l1.slice(0, 1)) for (const c of l2.slice(0, 3)) g.push(edge(n, c));
for (const n of l1.slice(2)) for (const c of l2.slice(3)) g.push(edge(n, c));
for (const c of l3) g.push(edge(l1[0], c));

const node = (p, val, kind) => {
  const [x, y] = p;
  if (kind === 'null') {
    g.push(R(x - NW / 2, y - NH / 2, NW, NH, {
      fill: 'color-mix(in srgb, var(--amber) 14%, var(--surface))', stroke: 'var(--amber)', sw: 1.8, rx: 10, dash: '6 4',
    }));
    g.push(T(x, y + 6, val, { size: 16, weight: 900, anchor: 'middle', mono: true, fill: 'var(--amber-ink)' }));
    return;
  }
  const leaf = kind === 'leaf', rt = kind === 'root';
  g.push(R(x - NW / 2, y - NH / 2, NW, NH, {
    fill: leaf ? 'color-mix(in srgb, var(--teal) 14%, var(--surface))' : 'color-mix(in srgb, var(--brand) 12%, var(--surface))',
    stroke: leaf ? 'var(--teal)' : 'var(--brand)', sw: rt ? 2.4 : 1.5, rx: 10,
  }));
  g.push(T(x, y + 6, val, {
    size: 16, weight: 900, anchor: 'middle', mono: true,
    fill: leaf ? 'var(--teal-ink)' : 'var(--brand-ink)',
  }));
};

node(root, '91', 'root');
node(l1[0], '20', 'inner'); node(l1[1], '24', 'leaf'); node(l1[2], '47', 'inner');
node(l2[0], '5', 'inner'); node(l2[1], '6', 'leaf'); node(l2[2], '9', 'leaf');
node(l2[3], '12', 'leaf'); node(l2[4], '17', 'leaf'); node(l2[5], '18', 'leaf');
node(l3[0], '0', 'null'); node(l3[1], '2', 'leaf'); node(l3[2], '3', 'leaf');

g.push(T(44, 50, '叶 = 初始归并段，框里的数是段长', { size: 13, weight: 800, fill: 'var(--muted)' }));
g.push(T(70, 434, '虚段（0 权）', { size: 12.5, weight: 800, anchor: 'middle', fill: 'var(--amber-ink)' }));

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第8章 排序</span>',
  '    <span class="pill">8.7.5 最佳归并树</span>',
  '  </div>',
  '  <h1 class="title">最佳归并树：短段先归并，虚段补满叉</h1>',
  '  <p class="subtitle">权小的先并、往深里放；叶数不够就补 0 权虚段</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>WPL</b>读的记录数</span><span class="sep"></span><span class="item"><b>2×WPL</b>次 I/O</span><span class="sep"></span><span class="item"><b>0</b>权虚段补满叉</span></div>',
  '',
  '<div class="sec">① 8 个段、3 路：补 1 个虚段就成严格三叉树</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">从底往上看：权 0、2、3 这三个并成 5，5 再和 6、9 并成 20，12、17、18 并成 47，最后 20、24、47 并成根 91。WPL = 5+20+47+91 = 163，总 I/O = 2×163 = 326。</div></div>',
  '',
  '<div class="sec t">② 六个要点</div>',
  '<div class="kvs">',
  '  <div class="k">为什么要挑次序</div><div class="v">置换-选择之后各段<b>长短不一</b>；换一种归并方案就换一棵归并树，WPL 也不同，总 I/O 跟着变 —— 短段多走几趟、长段少走几趟才最省</div>',
  '  <div class="k">树怎么对到归并上</div><div class="v">叶结点 = 一个初始归并段，权 = <b>段长</b>；叶到根的路径长 = 这一段要参与几趟归并；非叶结点 = 归并出来的新段；根 = 最终有序文件</div>',
  '  <div class="k">WPL 是什么</div><div class="v"><b>WPL</b> = 带权路径长度 = 归并过程中<b>读取的总记录数</b>；一段记录每参与一趟就被读一次写一次，所以总 I/O 次数 = <b>2×WPL</b></div>',
  '  <div class="k">虚段怎么判</div><div class="v">设 <b>n₀</b> = 初始归并段个数、<b>k</b> = 归并路数、<b>n_k</b> = 度为 k 的结点个数；严格 k 叉树要求 n₀ = (k−1)n_k + 1。若 <b>(n₀−1) % (k−1) = u ≠ 0</b>，就补 <b>k−1−u</b> 个虚段</div>',
  '  <div class="k">虚段为什么压最深</div><div class="v">虚段权是 0，按哈夫曼「先并最小的」规则，它自然被排到最深处：不产生真实读写，只是把叶数凑够，让每一趟都能满路并</div>',
  '  <div class="k">本例代一遍</div><div class="v">8 个段、3 路：u = (8−1) % (3−1) = 1，补 3−1−1 = <b>1</b> 个虚段，叶数凑成 9 才满足 (9−1)%2 = 0；度为 3 的结点共 4 个</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三处别记错</div>',
  '<div class="cols3">',
  '  <div class="px p2"><div class="bhead"><i>「虚段也要算 I/O」</i><b>不算</b></div><span>虚段是 0 权空段，不搬任何记录，只占一个叶的位置；它影响树的形状，不影响 WPL 的数值。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>「叶数随便都能满叉」</i><b>要判余数</b></div><span>叶数不够时最后一趟只能少路归并，I/O 反而变大；用 (n₀−1)%(k−1) 判余数，再补 k−1−u 个虚段。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>「树越高越省」</i><b>越矮越省</b></div><span>WPL 才是要压的量：短的段放深层（多走几趟）、长的段放浅层（少走几趟），总读写才最少。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 排序 · 最佳归并树</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-33-optimal-merge-tree.html', page({
  title: '核心知识点 · 最佳归并树',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-33-optimal-merge-tree.html');
