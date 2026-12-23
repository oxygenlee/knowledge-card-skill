# 流程与验证

> 从第 0 步到交付：写 HTML、渲染、自检、命名规范、常见坑。
>
> 本文件是 `SKILL.md` 的**展开层**，按需加载 —— 不是每次都要读。

## 目录

- 第 0 步：先明确两件事
- 第 2 步：写卡片 HTML
  - 风格 / 版式素材库
- 第 3 步：渲染成 PNG
- 第 4 步：自检（不能跳过）
- 第 5 步：交付
- 常见坑

---

## 第 0 步：先明确两件事

1. **卡片主题**（一个知识点 = 一张卡，不要塞两个知识点）
2. **要不要出图**。默认出图。若用户只要文字，跳过渲染步骤。

---

## 第 2 步：写卡片 HTML

**工作目录**：本技能根目录（含 `render.mjs` 的目录；先跑过 `npm install`）

```
knowledge-cards/
├── assets/card.css      ← 设计系统，所有卡片共用，不要改（改前先备份）
├── cards/<slug>.html    ← 在这里新建卡片
├── render.mjs           ← 渲染成 PNG
├── 渲染卡片图.cmd        ← 把 html 拖上去即可出图（Windows）
└── out/                 ← 输出的 PNG
```

新建卡片时：**底座卡复制 `cards/raid-core.html`**，详解卡复制 `cards/raid.html`。

**必须复用 `assets/card.css` 里的 class，不要自己写内联样式**：

底座卡用：`canvas core` / `head` `pill-row` `pill` `title` `subtitle` /
`flow` `flow-q` `flow-stem` `flow-fork` `flow-branches` `flow-node yes|no` `headline` `list` `cost` `stamp` /
`foot`

（底座卡的备用零件，主结构撑不起来时才用：`essence` 一句话本质、`strip` 一行账、`duo` `axis up|down` 双栏对照）

详解卡额外可用：`tbl-wrap` `table.raid` `chip no|mid|yes|best` /
`block` `block-title rose|teal|amber` `pit` `pit-item` `pit-num` / `judge` `j good|bad` `verdict`

⚠️ `<div class="canvas core">` 这个 `core` 不能漏，它负责把间距收窄到一屏。

配色 token 与排版规范见 `references/design-system.md`，需要新组件时先读它，保持视觉一致。

### 风格 / 版式素材库

`references/` 里存着 29 套风格 + 36 套版式的现成配方（来自 markdown-viewer/skills，全部离线可用，每个文件都有具体 hex 和可粘贴的 HTML/CSS）。**索引见 `references/INDEX.md`**。

什么时候读它：
- 用户说"换个风格 / 好看点 / 别每次都一个样" → 读 INDEX 的风格表，选一套或在 `assets/themes/` 里新增一个主题文件
- 需要新的一种**版面结构**（四象限、阶梯递进、时间线…） → 读 `references/layouts/<名字>.md`，但要用 `card.css` 的 class 重写，别整段粘内联样式
- 需要暗色卡 → 先读 INDEX 里"暗色风格"那段的警告，工作量比想象大

---

## 第 3 步：渲染成 PNG

在技能根目录执行：

```powershell
node render.mjs cards/<slug>.html "<你的图库>/<科目>/<章节>/<NN>_<主题>.png"
```

Windows 也可以直接把这个 HTML 拖到 `渲染卡片图.cmd` 上，输出到 `out/`。

**⚠️ 输出路径要遵守你自己的图片库分类规范**（见"第 5 步：交付"），不要直接丢在根目录。

**换风格**：加 `--theme <名字>` 即可，卡片 HTML 一个字都不用改。
现成主题：`paper-minimal`（纯白纸面+静蓝）、`swiss-grid`（米白+信号红）、`japanese-minimal`（象牙+朱红+衬线标题）、`midcentury`（奶油+锈红/青绿）。

```powershell
node "...\render.mjs" "...\cards\<slug>.html" "...\out\x.png" --theme japanese-minimal
```

默认 1180 CSS px 宽 × 2 倍图（约 2360px 宽，在笔记里清晰可读）。
要更小体积加 `--scale 1.5`；要更宽加 `--width 1400`。
默认主题（靛蓝紫）适合绝大多数 408 / 数学内容，**不要为了花哨而换主题**。

---

## 第 4 步：自检（**不能跳过**）

**先确认模型有没有视觉能力。** 判据：`read_image` 能不能读一张 PNG ——
能读（模型的 `inputModalities` 里有 `image`）就**先肉眼过一遍**；读不了，程序化检查就是唯一的"眼睛"。

> ⚠️ **两者都要，不是二选一。** 送到手上的图是**降采样**过的
> （2360px 通常缩到 ~1900px，约 80%），**数不清"4 条分隔线还是 3 条"、看不出 0.5px 的重影和错位**。
> 所以下面这三项是**硬闸门**，不会因为"我看过图了"而跳过。

1. **版式体检**：`render.mjs` 输出末尾会自动打印 `版式体检: 通过` 或具体溢出元素。
   看到 ⚠ 必须回去改 HTML 再渲染，**不要交付带警告的图**。
2. **结构自检（DOM 探针）** —— 只要改动了**结构性内容**（增删行、调换顺序、改列宽），
   就必须用 Playwright 直接读 DOM 几何，确认顺序、尺寸、是否换行都对。
   **不能只靠"我看代码是对的"。**

   > 实例：给 Cache 表补一行「第 63 行」时，代码看起来没问题，探针却读出
   > 顺序是 `第0行 → 第63行 → 第N行`（插到了选中行**前面**）。纯读代码发现不了。

   常用探针（写到临时 .mjs 里跑）：
   \`\`\`js
   const out = await page.evaluate(() => ({
     行顺序: [...document.querySelectorAll('.cachetbl .crow')]
              .map(e => e.querySelector('.rn')?.textContent.trim()),
     高度:   [...document.querySelectorAll('.cachetbl .crow')].map(e => Math.round(e.getBoundingClientRect().height)),
     标题行数: (() => { const h = document.querySelector('h1.title');
                return Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight)); })(),
     是否换行: (() => { const c = [...document.querySelectorAll('.chips i')];
                return c.length > 1 && Math.abs(c[0].getBoundingClientRect().top - c[1].getBoundingClientRect().top) > 3; })(),
   }));
   \`\`\`

3. **文字完整性自检**：用 OCR 把图读回来，确认所有段落都在、没有被裁掉。

   本技能不自带 OCR；用你环境里现成的 OCR 工具（如 `ocr-gpu` skill、tesseract、PaddleOCR 或任意 OCR）识别 `<png路径>`。
   看输出里关键的表格行、易错点、答案是否齐全。

---

## 第 5 步：交付

给用户三样东西：
1. **PNG 的完整路径**，遵守你自己的图库分类规范（建议）：

   ```
   <图库>/<科目>/<章节>/<NN>_<主题>.png
   ```

   - **两级目录**：科目 → 章节（按你的学科自己定）
   - **NN**：两位序号，按学习顺序排（01 是地基）
   - **主题**：用卡片标题的关键词，不要用"知识点1"这类无意义名字

   图库的目录结构由你自己定；先把章节文件夹建好，**不要**把新图丢在根目录。
2. **对话里的纯文本版要点**（方便直接粘进笔记，或手机上复习）
3. 一句话说明改哪里可以调风格

---

## 常见坑

- **⚠️ 生成 HTML 时不要把内容挤在一行** —— 本项目的 `read` 工具**会截断超过 2000 字符的行**
  （末尾追加 `(line truncated to 2000 chars)`）。用程序拼 HTML 时如果对整块结构用 `join("")`，
  一行就可能超限；**下次读这个文件时会拿到被截断的内容，一写回去卡片就坏了**。
  - 生成时**用 `\n` 连接各行**，不要 `join("")`
  - 生成后自查最长行：`Math.max(...lines.map(l => l.length))`，**超过 1800 就必须拆行**
  - 修改长行时**优先用 `edit`**，不要走"读→改→写"（`write` 是全量覆盖，截断会写进去）
- **CSS 类名要带组件前缀**，别用 `.who` `.item` 这类通用名（会串味，见上文专节）

- **⚠️ 字号自查不能只 grep 卡片 HTML，也要 grep `assets/card.css`。**
  2026 年清出两处漏网：`.figure .bd`（**12.5px**，被 7 张卡用着）和 `.figure .mcell-t`（**11px**，低于 12px 下限），
  已全部改成 `var(--fs-cap)`。本技能只有一份 `assets/card.css`，改完它就是唯一事实来源。
  自查命令：`grep "font-size:(1[01]|12\.5|13\.5|14\.5|16\.5)px" assets/card.css` → 期望 0 条。

- 图片太高（>2000 CSS px）在笔记/卡片列表里会被压得很小 —— 需要点开全屏看，这是正常的，提一句即可
- 表格列数超过 6 列时容易横向溢出，体检会报出来，优先合并列（如把"最少磁盘数"写进"怎么组织的"里）
- 中文标点在 HTML 里直接写即可，不要转义
- 渲染前确认 `assets/card.css` 相对路径写对（卡片在 `cards/`，所以是 `../assets/card.css`）
- Edge 由 `channel: 'msedge'` 调用系统已装的 Edge，**不要**去下载 chromium

