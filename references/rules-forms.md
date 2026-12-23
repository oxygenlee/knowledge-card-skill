# 形状库 —— 10 种画法，每种都带可复制的 SVG 骨架

> 本文件是 `SKILL.md` 的**展开层**，**画图之前必读**。
> 起因：用户原话 *「你的图做的是真的敷衍，每回都是大方框，我记得你之前也搜索过还写到 skill 里面了怎么不用」* ——
> 上一版 `rules-figure.md` 只给了**形状的名字**（维恩图 / 矩阵 / 树…）**没给怎么画** ✗，于是画的时候又退回成「方块 + 箭头」。本文件补的就是**骨架**。

## 目录

  - 选形流程（30 秒）
  - ① 流程图 sequential —— 步骤 / 因果
  - ② 时间轴 timeline —— 一次性 vs 反复 / 先后 / 持续
  - ③ 点阵 dot-matrix —— 数量 / 占用（要能数得出来）
  - ④ 条形 / 进度条 bar —— 每个对象各自的完成度
  - ⑤ 框套框 nesting —— 包含 / 层次
  - ⑥ 树 / 阶梯 hierarchy —— 从属 / 分解
  - ⑦ 矩阵 / 象限 matrix —— 两维分类
  - ⑧ 维恩 venn —— 重叠 / 交集
  - ⑨ 状态图 state —— 状态与迁移
  - ⑩ 环 / 循环 cycle —— 循环依赖
  - ⑪ 格子行 —— 清单的默认画法
  - ⑫ 位尺 —— N 位里有几段
  - ⑬ 三面板 —— 并列三类
  - ⑭ 双跳图 —— 中转时地址为什么变
  - 反例速查：什么信息画成什么形状是错的

---

## 选形流程（30 秒）

1. 用一句话说出**要读者看到什么**：「我要他看到 **X**」
2. 在下面的表里找到 **X** 对应的形状
3. **写代码之前，先在回复里写一句**：`信息关系 = <哪一种>，形状 = <哪一种>`
4. 画完自检：**最近 3 张卡是不是同一种形状**？是 → 换

| 要读者看到的 | 形状 | 小节 |
|---|---|---|
| 步骤、因果、判断分支 | **流程图** | ① |
| **一次性 / 反复**、先后、持续多久 | **时间轴** | ② |
| 数量、占用、够不够 | **点阵** | ③ |
| 每个对象各自完成了多少 | **条形 / 进度条** | ④ |
| 谁包着谁 | **框套框** | ⑤ |
| 从属、分解成几层 | **树 / 阶梯** | ⑥ |
| 按两个维度分类 | **矩阵 / 象限** | ⑦ |
| 两个集合哪里重叠 | **维恩** | ⑧ |
| 状态怎么迁移、边界上写什么条件 | **状态图** | ⑨ |
| 互相等待、绕成一圈 | **环** | ⑩ |

---

## ① 流程图 sequential

**何时用**：信息本质是**一条条往下走的步骤或判断**。
**警示**：**这是最容易滥用的** —— 只要不是「步骤」，就不该用它。

```html
<rect x="40" y="40" width="240" height="56" rx="10" .../><text x="160" y="74" text-anchor="middle">步骤一</text>
<path d="M 288 68 H 336" stroke-width="2"/><polygon points="348,68 336,62 336,74"/>
<rect x="348" y="40" width="240" height="56" rx="10" .../><text x="468" y="74" text-anchor="middle">步骤二</text>
```

**❌ 别画成**：把「两个概念对比」画成两个方块加一条箭头 —— 那不是流程。

---

## ② 时间轴 timeline

**何时用**：要表达 **「只在某个时刻发生一次」vs「反复发生」**、或**持续多久**。
**典型**：预防（运行前一次性）vs 避免（每次分配都算）—— 这条信息**只有时间轴画得出来**，画成两个方块就丢了「频率」。

```html
<!-- 一条横轴 -->
<path d="M 100 40 H 1020" stroke="var(--ink-2)" stroke-width="2"/><polygon points="1032,40 1020,34 1020,46"/>
<text x="20" y="45">运行时</text>
<!-- 一次性：一个标记 + 一条虚线表示「此后一直有效」 -->
<text x="140" y="82">✂</text>
<path d="M 150 90 H 1010" stroke-dasharray="5 5" stroke="var(--rose)"/>
<!-- 反复：一串等距标记，x = 140 + i * 150 -->
<text x="140" y="160">✓</text><text x="290" y="160">✓</text><text x="440" y="160">✓</text>
```

---

## ③ 点阵 dot-matrix

**何时用**：**数量本身就是信息**，读者应该**数得出来**（资源够不够、容量、n(m−1)+1）。
**关键**：**缺的那一个用空心圈** —— 比任何文字都直观。

```html
<!-- 每行 4 个：3 实心 + 1 空心 = 「差一个」 -->
<circle cx="94" cy="58" r="16" fill="var(--amber)"/>
<circle cx="160" cy="58" r="16" fill="none" stroke="var(--rose)" stroke-width="2.6"/>
```

---

## ④ 条形 / 进度条 bar

**何时用**：**每个对象各自的完成度**（进度、占比、还剩多少）。
**关键**：**所有条共用一条基线**（ONS 原则：consistent baselines）。

```html
<rect x="120" y="40" width="600" height="24" rx="12" fill="var(--line)"/>
<rect x="120" y="40" width="450" height="24" rx="12" fill="var(--teal)"/>
<!-- 450 / 600 = 75% -->
```

---

## ⑤ 框套框 nesting

**何时用**：**包含关系** —— 谁在谁里面（管程包着数据 / 临界区包着访问语句 / 进程包着 PCB）。
**关键**：**外框真的包住内框**，不要画成两个并排的兄弟方块 ✗

```html
<rect x="40" y="30" width="960" height="200" rx="14" .../>   <!-- 外框 -->
<rect x="64" y="70" width="912" height="60" rx="8" .../>     <!-- 内框：真的在它里面 -->
```

---

## ⑥ 树 / 阶梯 hierarchy

**何时用**：**从属 / 分解**（三级调度、OS 结构、进程的组成）。
**关键**：**层级用缩进或台阶高度**表达，不要拉平成一条链。

```html
<!-- 阶梯：每往下一级，x 缩进 60 -->
<rect x="40"  y="30"  width="700" height="44" rx="8" .../><text x="60"  y="58">高级调度</text>
<rect x="100" y="86"  width="640" height="44" rx="8" .../><text x="120" y="114">中级调度</text>
<rect x="160" y="142" width="580" height="44" rx="8" .../><text x="180" y="170">低级调度</text>
```

---

## ⑦ 矩阵 / 象限 matrix

**何时用**：**两个维度**同时分类（同步机制：互斥 vs 同步 × 有无归属）。
**关键**：**两条轴都要标出来**，否则读者不知道格子里为什么这么排。

```html
<text x="20" y="20">↑ 维度 B</text>
<text x="980" y="250" text-anchor="end">维度 A →</text>
<!-- 4 个格子：cell(i, j) 全部由轴算出来 -->
```

---

## ⑧ 维恩 venn

**何时用**：**两个集合的重叠 / 差异**（作业 vs 进程、互斥 vs 同步的共有部分）。
**关键**：**两个圆必须真的相交**，交集里写「共有的」。

```html
<circle cx="440" cy="120" r="110" fill="color-mix(in srgb, var(--rose) 14%, transparent)"/>
<circle cx="600" cy="120" r="110" fill="color-mix(in srgb, var(--teal) 14%, transparent)"/>
<!-- 交集 x = 520，把「共有的」写在这儿 -->
```

---

## ⑨ 状态图 state

**何时用**：**状态 + 迁移条件**（进程五态、挂起 / 激活）。
**关键**：**边上必须写条件**；状态用**圆圈**，和流程图的方块区分开。

```html
<circle cx="160" cy="120" r="56" .../><text x="160" y="126" text-anchor="middle">就绪</text>
<path d="M 220 120 H 356" .../><polygon points="368,120 356,114 356,126"/>
<text x="288" y="108" text-anchor="middle">被调度</text>   <!-- 边上写条件 -->
```

---

## ⑩ 环 / 循环 cycle

**何时用**：**循环依赖**（死锁的循环等待、互相持有）。
**关键**：**首尾要真的连上**，而且**每个节点都指下一个** —— 一条链不是环。

```html
<!-- 5 个节点排在一个圆上：角度 a = 90 + 72 * i -->
<!-- 弧线用 <path d="M ... A r r 0 0 1 ..."> -->
```

---

## 反例速查：什么信息画成什么形状是错的

| 信息 | ❌ 错画 | ✅ 该画 |
|---|---|---|
| 一次性 vs 反复 | 两个大方框 + 一条箭头 | **时间轴**（一个标记 vs 一串标记） |
| 数量够不够 | 方块里写「9 个」「10 个」 | **点阵**（让读者数） |
| 谁包着谁 | 两个并排方块 | **框套框** |
| 状态怎么变 | 流水线 | **状态图**（圆圈 + 边上条件） |
| 循环等待 | 一条链 | **环**（首尾连上） |
| 两个概念的重叠 | 两个分开的框 | **维恩** |
| 从属分几层 | 一条横排链 | **树 / 阶梯** |

> **判据**：如果你的图**只有方块和箭头** —— 停下来问一句「这是不是一条步骤？」
> 不是步骤 → **换形状**。

---

## ⑪ 格子行 —— 「清单」的默认画法

**何时用**：内容是一串**同类字段 / 类别 / 段**（帧的九个字段、地址、位段、阶段）。这是最高频的形状，也是 §反例速查 里"清单别画成表格"的正解。

**关键**：每格**只用两行字**——上面名字（13.5px / 900），下面一个词的作用（12px / ink-2）；字节数 / 位数放在格子上方一行（mono 12px / muted）。**可选元素的格子用虚线**，一眼看得出它是补的。

```html
<svg viewBox="0 0 1040 194">
  <defs><linearGradient id="gg-brand" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="var(--brand)" stop-opacity="0.15"/>
    <stop offset="1" stop-color="var(--brand)" stop-opacity="0.05"/></linearGradient></defs>
  <path d="M 40 64 H 766" style="fill:none;stroke:var(--brand);stroke-width:1.6;stroke-dasharray:6 4"/>
  <text x="403" y="50" text-anchor="middle" style="font-size:13px;fill:var(--brand-ink);font-weight:900">首部 24 B</text>
  <text x="87" y="88" text-anchor="middle" style="font-family:var(--mono);font-size:12px;fill:var(--muted)">2 B</text>
  <rect x="40" y="100" width="94" height="64" rx="10" style="fill:url(#gg-brand);stroke:color-mix(in srgb, var(--brand) 42%, transparent);stroke-width:1.4"/>
  <text x="87" y="128" text-anchor="middle" style="font-size:13.5px;fill:var(--brand-ink);font-weight:900">帧控制</text>
  <text x="87" y="150" text-anchor="middle" style="font-size:12px;fill:var(--ink-2);font-weight:700">定帧型</text>
  <!-- 后续格子：x 依次 +宽，rx=10，描边 1.4 -->
</svg>
```

**别画成**：格子 + 下面的表格 + 再两条 tip（同一批字段说三遍）。

---

## ⑫ 位尺 —— 把「N 位里有几段」画出来

**何时用**：一个字段被切成若干位段（帧控制 16 位、IP 首部、页表项、指令格式）。

**关键**：格子宽度**按位数分配**（1 位就窄、4 位就宽）；位数写在格子里，**不要**另起一张表；6 个 1 位开关就画 6 个小格，让读者自己数。

```html
<rect x="40"  y="88" width="108" height="76" rx="10" .../>   <!-- 2 位 -->
<rect x="148" y="88" width="210" height="76" rx="10" .../>   <!-- 2 位 + 下方读数 -->
<rect x="358" y="88" width="138" height="76" rx="10" .../>   <!-- 4 位 -->
<rect x="496" y="88" width="62"  height="76" rx="10" .../>   <!-- 1 位 -->
<rect x="620" y="88" width="63"  height="76" rx="10" .../>   <!-- 六个 1 位：63 × 6 -->
```

**别画成**：表格「位段 / 位数 / 管什么」三列——那正是读者抱怨的"密密麻麻"。

---

## ⑬ 三面板 —— 并列三类

**何时用**：内容正好分三类（管理/控制/数据帧、三种调度、三种寻址）。

**关键**：每面板**四行**上限：序号（26px mono）/ 名字 16px / 举例 12.5px / 一句作用 12.5px（ink，加粗）。超过四行就说明这一类里塞了两个概念，拆卡。

```html
<rect x="40"  y="24" width="300" height="152" rx="14" style="fill:url(#gg-amber);..."/>
<text x="62"  y="66" style="font-family:var(--mono);font-size:26px;fill:var(--amber-ink);font-weight:900">00</text>
<text x="120" y="66" style="font-size:16px;fill:var(--amber-ink);font-weight:900">管理帧</text>
<text x="62" y="112" style="font-size:12.5px;fill:var(--ink-2);font-weight:700">信标 · 探测 · 认证 · 关联</text>
<text x="62" y="144" style="font-size:12.5px;fill:var(--ink);font-weight:800">入网：找谁、能不能进</text>
<!-- 面板间距 30，x = 40 / 370 / 700 -->
```

---

## ⑭ 双跳图 —— 「中转」的地址为什么变

**何时用**：同一个东西经过中转，两跳上"谁发谁收"不一样（802.11 地址、NAT、代理、路由转发）。
**关键**：**两跳画成两条箭头**，每条箭头下方写**这一跳的角色**（不是全局的角色）；中转节点用第三个色，底下一句说明"哪一项全程不变"。

```html
<rect x="20" y="20" width="1000" height="210" rx="16" style="fill:color-mix(in srgb, var(--surface) 94%, var(--brand));stroke:var(--line)"/>
<rect x="60"  y="50" width="210" height="76" rx="12" .../>   <!-- 手机 -->
<rect x="420" y="50" width="210" height="76" rx="12" .../>   <!-- AP -->
<rect x="770" y="50" width="210" height="76" rx="12" .../>   <!-- 服务器 -->
<path d="M 274 88 H 406" style="fill:none;stroke:var(--brand);stroke-width:2.4"/>
<polygon points="418,88 406,82 406,94" style="fill:var(--brand)"/>
<text x="340" y="68"  text-anchor="middle" ...>802.11 帧 · 无线</text>
<text x="340" y="152" text-anchor="middle" style="font-family:var(--mono)">A1 = AP　A2 = 手机　A3 = 服务器</text>
```

**别画成**：一个方块写四个地址（读者看不出哪一跳用哪组）。
