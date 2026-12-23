import { page, save } from '../lib/page.mjs';
import { T, R, C, L, arrow, svg } from '../lib/svg.mjs';

const W = 1040, H = 524;
const CW = 470, CH = 214, R0 = 19;
const PANEL = { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 };
const CELL = { fill: 'color-mix(in srgb, var(--surface) 96%, var(--brand))', stroke: 'var(--line)', sw: 1.2, rx: 12 };
const COL = {
  A: { fill: 'color-mix(in srgb, var(--brand) 16%, var(--surface))', stroke: 'var(--brand)', sw: 2.2, ink: 'var(--brand-ink)' },
  B: { fill: 'color-mix(in srgb, var(--teal) 17%, var(--surface))', stroke: 'var(--teal)', sw: 2.2, ink: 'var(--teal-ink)' },
  C: { fill: 'color-mix(in srgb, var(--amber) 20%, var(--surface))', stroke: 'var(--amber)', sw: 2.2, ink: 'var(--amber-ink)' },
};

const g = [];
g.push(R(20, 20, 1000, 484, PANEL));
const cells = [{ x: 40, y: 40 }, { x: 530, y: 40 }, { x: 40, y: 270 }, { x: 530, y: 270 }];
for (const c of cells) g.push(R(c.x, c.y, CW, CH, CELL));

const edge = (x1, y1, x2, y2) => {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
  g.push(L(x1 + (dx / d) * R0, y1 + (dy / d) * R0, x2 - (dx / d) * R0, y2 - (dy / d) * R0, { stroke: 'var(--line-strong)', sw: 1.6 }));
};
const node = (x, y, k, letters) => {
  const st = COL[k];
  g.push(C(x, y, R0, { fill: st.fill, stroke: st.stroke, sw: st.sw }));
  if (letters) g.push(T(x, y + 6.5, k, { size: 17, weight: 900, anchor: 'middle', mono: true, fill: st.ink }));
};

// 每格：左＝插入后失衡的小树（节点带 A/B/C 字母），右＝旋转后的骨架（只靠颜色认人）
const cases = [
  { cx: 40, cy: 40, t: 'LL｜右单旋转',
    before: [['A', 118, 78], ['B', 74, 122], ['C', 30, 166]], be: [[0, 1], [1, 2]],
    after: [['B', 356, 120], ['C', 306, 164], ['A', 406, 164]], ae: [[0, 1], [0, 2]] },
  { cx: 530, cy: 40, t: 'RR｜左单旋转',
    before: [['A', 118, 78], ['B', 162, 122], ['C', 206, 166]], be: [[0, 1], [1, 2]],
    after: [['B', 356, 120], ['A', 306, 164], ['C', 406, 164]], ae: [[0, 1], [0, 2]] },
  { cx: 40, cy: 270, t: 'LR｜先左后右',
    before: [['A', 118, 78], ['B', 74, 122], ['C', 118, 166]], be: [[0, 1], [1, 2]],
    after: [['C', 356, 120], ['B', 306, 164], ['A', 406, 164]], ae: [[0, 1], [0, 2]] },
  { cx: 530, cy: 270, t: 'RL｜先右后左',
    before: [['A', 118, 78], ['B', 162, 122], ['C', 118, 166]], be: [[0, 1], [1, 2]],
    after: [['C', 356, 120], ['A', 306, 164], ['B', 406, 164]], ae: [[0, 1], [0, 2]] },
];
for (const cs of cases) {
  g.push(T(cs.cx + 20, cs.cy + 30, cs.t, { size: 14.5, weight: 900, fill: 'var(--brand-ink)' }));
  for (const [i, j] of cs.be) edge(cs.cx + cs.before[i][1], cs.cy + cs.before[i][2], cs.cx + cs.before[j][1], cs.cy + cs.before[j][2]);
  for (const [k, x, y] of cs.before) node(cs.cx + x, cs.cy + y, k, true);
  for (const [i, j] of cs.ae) edge(cs.cx + cs.after[i][1], cs.cy + cs.after[i][2], cs.cx + cs.after[j][1], cs.cy + cs.after[j][2]);
  for (const [k, x, y] of cs.after) node(cs.cx + x, cs.cy + y, k, false);
  g.push(arrow(cs.cx + 202, cs.cy + 120, cs.cx + 300, cs.cy + 120, { stroke: 'var(--brand)', sw: 2 }));
}

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.3.2 平衡二叉树</span>',
  '  </div>',
  '  <h1 class="title">平衡二叉树旋转：只调最小不平衡子树</h1>',
  '  <p class="subtitle">LL 右旋、RR 左旋、LR 先左后右、RL 先右后左；转完中间值当根</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>4</b>种情形</span><span class="sep"></span><span class="item"><b>1</b>次单旋（LL、RR）</span><span class="sep"></span><span class="item"><b>2</b>次双旋（LR、RL）</span><span class="sep"></span><span class="item"><b>|BF|&gt;1</b>才动手</span></div>',
  '',
  '<div class="sec">① 四种情形：左格是插完失衡的样子，右格是转完的样子</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">颜色就是身份：靛蓝＝A（平衡因子变成 ±2 的那个祖先）、青＝B（A 的左孩子或右孩子）、琥珀＝C（B 的孩子，新结点落在它这一侧）。右格只标颜色不标字母，是为了让那三个结点换了位置也认得出 —— 四种情形转完都是同一副骨架：中间值的那个当根，小的挂左、大的挂右。</div></div>',
  '',
  '<div class="sec t">② A、B、C 分别是谁，谁当新根</div>',
  '<div class="kvs">',
  '  <div class="k">平衡因子</div><div class="v">结点左子树高度减右子树高度；平衡二叉树里它只能取 <b>−1、0、1</b> 三种值</div>',
  '  <div class="k">A 怎么找</div><div class="v">插入后沿查找路径往上查，第一个平衡因子绝对值大于 1 的祖先就是 A；以 A 为根的子树叫<b>最小不平衡子树</b>，只调它</div>',
  '  <div class="k">B 和 C 是谁</div><div class="v">B 是 A 的左孩子或右孩子，C 是 B 的左孩子或右孩子 —— 新结点就落在 C 这一侧，所以看折线是往哪边拐的</div>',
  '  <div class="k">LL / RR</div><div class="v">插在<b>左孩子的左子树</b>/<b>右孩子的右子树</b>：一次单旋转，分别是右单旋、左单旋，B 顶上当新根</div>',
  '  <div class="k">LR / RL</div><div class="v">插在<b>左孩子的右子树</b>/<b>右孩子的左子树</b>：两次旋转，先左后右 / 先右后左，最后是 C 顶上当新根</div>',
  '  <div class="k">双旋先转谁</div><div class="v">第一次转的是 B 和 C —— 把 C 向上顶掉 B；第二次才是 C 向上顶掉 A。跳过第一次直接转 A，折线还在，仍然不平衡</div>',
  '  <div class="k">转完变了什么</div><div class="v">中间值的那个当根、小的在左、大的在右；中序遍历出来的序列<b>一个字都不变</b>，平衡树同时还是二叉排序树</div>',
  '  <div class="k">一个细节</div><div class="v">LR、RL 里新结点落在 C 的左子树还是右子树，转法完全一样 —— 四种情形只看「折线往哪边拐」</div>',
  '</div>',
  '',
  '<div class="sec a">③ 三句话都不对</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>整棵树都要重排</i><b>只动子树</b></div><span>调整对象永远是那棵最小不平衡子树，A 的父结点把指针改指新根就行，其余分支原样挂着不动。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>旋转会打乱中序</i><b>不会</b></div><span>旋转只换位置、不换先后，左 &lt; 根 &lt; 右 的关系全程成立；破坏中序的就不是二叉排序树了。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>LR 就是「先左旋 A」</i><b>先转 B 和 C</b></div><span>第一次是 B 的右孩子 C 向左上顶掉 B，第二次才是 C 向右上顶掉 A；只对 A 转一次，折线依旧在。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 平衡二叉树的四种旋转</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-08-avl-rotations.html', page({
  title: '核心知识点 · 平衡二叉树的四种旋转',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-08-avl-rotations.html');
