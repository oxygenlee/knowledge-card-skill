import { page, save } from '../lib/page.mjs';
import { T, R, C, L, svg } from '../lib/svg.mjs';

const W = 1040, H = 340;
const R0 = 19;
const P = [{ x: 40, w: 308 }, { x: 366, w: 308 }, { x: 692, w: 308 }];
const PANEL = { fill: 'var(--surface-2)', stroke: 'var(--line)', sw: 1.4, rx: 16 };
const CELL = { fill: 'color-mix(in srgb, var(--surface) 96%, var(--brand))', stroke: 'var(--line)', sw: 1.2, rx: 12 };

const NORMAL = { fill: 'var(--surface)', stroke: 'var(--line-strong)', sw: 1.5, ink: 'var(--ink)' };
const ROSE = { fill: 'color-mix(in srgb, var(--rose) 15%, var(--surface))', stroke: 'var(--rose)', sw: 2.2, ink: 'var(--rose-ink)', dash: '5 4' };
const TEAL = { fill: 'color-mix(in srgb, var(--teal) 17%, var(--surface))', stroke: 'var(--teal)', sw: 2.4, ink: 'var(--teal-ink)' };

const g = [];
g.push(R(20, 20, 1000, 300, PANEL));
for (const p of P) g.push(R(p.x, 44, p.w, 252, CELL));

const node = (x, y, v, st) => {
  g.push(C(x, y, R0, { fill: st.fill, stroke: st.stroke, sw: st.sw }));
  g.push(T(x, y + 7, v, { size: 16, weight: 900, anchor: 'middle', mono: true, fill: st.ink }));
};
const edge = (x1, y1, x2, y2) => {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
  g.push(L(x1 + (dx / d) * R0, y1 + (dy / d) * R0, x2 - (dx / d) * R0, y2 - (dy / d) * R0, { stroke: 'var(--line-strong)', sw: 1.6 }));
};
const cap = (i, t) => g.push(T(P[i].x + 22, 78, t, { size: 14.5, weight: 900, fill: 'var(--brand-ink)' }));

// ① 删叶结点 80
edge(194, 140, 140, 192); edge(194, 140, 248, 192); edge(248, 192, 300, 244);
node(194, 140, '50', NORMAL); node(140, 192, '30', NORMAL); node(248, 192, '70', NORMAL); node(300, 244, '80', ROSE);
cap(0, '① 叶结点 → 直接删');

// ② 只有一棵子树：删 30，左孩子 20 上移
edge(520, 140, 468, 192); edge(468, 192, 416, 244);
node(520, 140, '50', NORMAL); node(468, 192, '30', ROSE); node(416, 244, '20', TEAL);
cap(1, '② 只有一棵子树 → 子上移');

// ③ 两棵子树：删 70，直接后继 80 顶上
edge(846, 140, 792, 192); edge(846, 140, 900, 192); edge(900, 192, 848, 244); edge(900, 192, 952, 244);
node(846, 140, '50', NORMAL); node(792, 192, '30', NORMAL); node(900, 192, '70', ROSE);
node(848, 244, '60', NORMAL); node(952, 244, '80', TEAL);
cap(2, '③ 两棵子树 → 后继顶替');

const body = [
  '<div class="head">',
  '  <div class="pill-row">',
  '    <span class="pill">数据结构</span>',
  '    <span class="pill">第7章 查找</span>',
  '    <span class="pill">7.3.1 二叉排序树</span>',
  '  </div>',
  '  <h1 class="title">二叉排序树删除：效率只认树高</h1>',
  '  <p class="subtitle">叶直接摘、独子上移、双子用后继顶替；最坏的形状是单支树，退化到 (n+1)/2</p>',
  '</div>',
  '',
  '<div class="strip"><span class="label">一句话</span><span class="item"><b>3</b>种情形</span><span class="sep"></span><span class="item"><b>O(log₂n)</b>平衡时</span><span class="sep"></span><span class="item"><b>(n+1)/2</b>单支树</span></div>',
  '',
  '<div class="sec">① 三种情形，先看被删结点有几个孩子</div>',
  '<div class="figure">' + svg(W, H, g.join('\n')) + '<div class="figcap">青色＝顶上来的结点（情形②是它唯一的孩子，情形③是 70 的直接后继）；玫红虚线＝要被删掉的那个。三格各画一棵小树，只有情形③要再动一次手：把后继从原来的位置摘掉。</div></div>',
  '',
  '<div class="sec t">② 三情形怎么接，两个数怎么来</div>',
  '<div class="kvs">',
  '  <div class="k">情形① 叶结点</div><div class="v">直接摘掉，不破坏任何性质；要做的只是把父结点那根指针置空</div>',
  '  <div class="k">情形② 只有一棵子树</div><div class="v">把这棵唯一的子树上移，顶替 z 的位置 —— 父结点改指它，链就接回去了</div>',
  '  <div class="k">情形③ 两棵子树</div><div class="v">用 z 的<b>直接后继</b>（中序下一个，右子树里最小的）顶上，再把这个后继从原位删掉；它至多只有一棵子树，于是化成 ①或②</div>',
  '  <div class="k">为什么是后继</div><div class="v">直接后继比 z 大、又比 z 右子树上其他结点都小，换上后仍满足「左 &lt; 根 &lt; 右」；用直接前驱对称，也对</div>',
  '  <div class="k">效率看什么</div><div class="v">每下一层比一次，比较次数不超过树高 <b>h</b>；左右子树高度差不超过 1 时 <span class="fm">ASL = O(log₂n)</span></div>',
  '  <div class="k">最坏多坏</div><div class="v">输入序列本来有序，就长成只有左孩子（或只有右孩子）的单支树，<b>h = n</b>，<span class="fm">ASL 退化为 (n+1)/2</span></div>',
  '  <div class="k">教材的对照</div><div class="v">同样 10 个关键字：平衡那棵 <span class="fm">ASL=(1+2×2+3×4+4×3)/10=2.9</span>，单支那棵 <span class="fm">ASL=(1+…+10)/10=5.5</span></div>',
  '</div>',
  '',
  '<div class="sec a">③ 三种听起来对的错说法</div>',
  '<div class="cols3">',
  '  <div class="px p4"><div class="bhead"><i>删完再插回就复原</i><b>不保证</b></div><span>删掉后按普通插入法重插，新结点只能落到叶子的位置，形状和原来的树不一定相同。</span></div>',
  '  <div class="px p4"><div class="bhead"><i>它和二分查找完全等价</i><b>判定树不唯一</b></div><span>二分查找的判定树只有一棵；同一组关键字按不同插入序能长成不同形状的二叉排序树，ASL 也就跟着变。</span></div>',
  '  <div class="px p1"><div class="bhead"><i>增删也得移动元素</i><b>只改指针</b></div><span>二叉排序树增删平均 O(log₂n)，动的是指针；顺序表插删要移动元素 O(n)。静态表用折半，动态表才用它。</span></div>',
  '</div>',
  '',
  '<div class="sec">④ 摘之前先记住两件事</div>',
  '<div class="cols">',
  '  <div class="px p3"><div class="bhead"><i>不能整棵子树一起删</i><b>只摘一个结点</b></div><span>被删结点的子孙都还在，摘下它之后必须把断开的链重新接上，否则整片子树都跟着丢了。</span></div>',
  '  <div class="px p3"><div class="bhead"><i>接完要回头看中序</i><b>仍是递增序</b></div><span>后继顶上还是前驱顶上，中序遍历出来的序列必须和删除前只差那一个关键字，性质才算没破。</span></div>',
  '</div>',
  '',
  '<div class="foot">',
  '  <span>数据结构 · 查找 · 二叉排序树的删除与效率</span>',
  '  <span class="brandmark">CORE KNOWLEDGE CARD</span>',
  '</div>',
].join('\n');

save('examples/ds-07-bst-delete.html', page({
  title: '核心知识点 · 二叉排序树的删除与效率',
  cssHref: ['../assets/card.css', '../assets/ds.css'],
  canvasClass: 'core',
  body,
}));
console.log('written ds-07-bst-delete.html');
