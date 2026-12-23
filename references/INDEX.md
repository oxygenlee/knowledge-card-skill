# 参考素材库索引

来源：**markdown-viewer/skills · infocard**（MIT），2026-09 批量下载，共 65 个文件 / 284 KB，全部离线可用。

> 每个文件都是**可直接粘贴的完整 HTML/CSS 模板 + 具体 hex 色值**，不是泛泛而谈的说明。
> 它们是"配方库"：要做某种版式或风格时，先来这里找现成的，再套到 `assets/card.css` 的 token 上。

---

## styles/ —— 29 套风格（配色 + 字体，每套含具体 hex）

### 已转成可直接用的主题（`assets/themes/*.css`）

| 风格文件 | 已做成主题 | 气质 | 关键色 |
|---|---|---|---|
| `paper-minimal.md` | ✅ `paper-minimal` | 纯白纸面，冷静干净 | 底 `#ffffff` / 主 `#4a7cbe` |
| `swiss-grid.md` | ✅ `swiss-grid` | 严格网格，瑞士编辑风 | 底 `#fbfaf6` / 主 `#d63b2e` |
| `japanese-minimal.md` | ✅ `japanese-minimal` | 象牙纸 + 朱红，衬线标题 | 底 `#f7f2e8` / 主 `#b6492d` |
| `midcentury.md` | ✅ `midcentury` | 奶油底 + 锈红/青绿，海报感 | 底 `#f6efe1` / 主 `#b55233` / 辅 `#3f7c78` |

### 未转换的（需要时读文件抄色值）

| 文件 | 气质 | 备注 |
|---|---|---|
| `education-studio.md` | 教育工作室 | **最贴"知识点卡片"场景，优先看** |
| `slate-chalk.md` | 黑板粉笔 | 暗色，讲课/概念讲解，暖黄 `#f5d764` |
| `tech-blueprint.md` | 技术蓝图 | 暗底 `#0a1628` + 亮青 `#00d4ff`，工科味重 |
| `engineering-whiteprint.md` | 工程白图 | 浅色版工程图 |
| `academic-paper.md` | 学术论文 | 正式、克制 |
| `lab-journal.md` | 实验记录本 | |
| `policy-paper.md` / `navy-formal.md` | 政策/藏青正式 | 严肃公文风 |
| `soft-neutral.md` | 柔和中性 | 保险选择 |
| `editorial-warm.md` / `sunset-warm.md` | 暖调编辑 / 暖阳 | |
| `bold-contrast.md` | 强对比 | |
| `neo-brutalism.md` | 新粗野主义 | 黑边硬阴影，不适合学习卡片 |
| `glassmorphism.md` | 毛玻璃 | 需要背景图才好看，出图慎用 |
| `terminal-green.md` | 终端绿 | 暗底荧光绿 |
| `deep-night.md` | 深色夜 | 暗底电紫 `#8b5cf6` + 青 `#06b6d4` |
| `news-broadcast.md` | 新闻播报 | |
| `corporate-clean.md` | 商务简洁 | |
| `clinical-brief.md` / `healthcare-summary`（在 layouts） | 临床简报 | |
| `incident-desk.md` | 事故台 | |
| `pitch-deck-vc.md` | 路演 | |
| `sales-room.md` / `partner-channel.md` / `customer-spotlight.md` / `trust-center.md` | 商业场景 | 与学习无关，可忽略 |

**注意**：`deep-night` / `tech-blueprint` / `slate-chalk` / `terminal-green` 是**暗色风格**。当前 `card.css` 的组件假定浅色底，直接套暗色需要额外覆写约 10 条规则（表格头、axis 渐变、code 底色等），工作量不小 —— 除非用户明确要暗色卡，否则优先浅色主题。

---

## layouts/ —— 36 套版式（每套含完整可粘贴的 HTML/CSS）

### 与"知识点卡片"最相关的（优先看）

| 文件 | 版式 | 适合表达 |
|---|---|---|
| `comparison.md` | 对比 | 两个易混概念（如 RAID0 vs RAID1） |
| `matrix-table.md` | 矩阵表 | 多级别 × 多属性（如 RAID 速查表） |
| `quadrant-matrix.md` | 四象限 | 二维分类（如"可靠性 × 性能"） |
| `principle-grid.md` | 原则网格 | 并列的 N 条要点 / 易错点 |
| `staircase-progression.md` | 阶梯递进 | 层层加深的推导链 |
| `pros-cons.md` | 利弊 | 优缺点对照 |
| `bento-grid.md` | 便当格 | 一页塞多个不等大小模块 |
| `timeline-flow.md` | 时间线 | 算法执行过程 / 历史脉络 |
| `radial-hub.md` | 放射枢纽 | 一个中心概念发散 |
| `stacked-modules.md` | 堆叠模块 | 分层结构（如存储层次） |

### 其余（按需查）

architecture-map, badge-grid, board-memo, checklist-board, compliance-audit, customer-story,
education-module, financial-snapshot, funnel-stack, healthcare-summary, hero-card, incident-review,
layered-sidebar-map, metric-board, news-bulletin, org-update, partner-brief, policy-memo,
quote-card, research-abstract, risk-register, roadmap-board, sales-brief, split-panel,
station-workflow, terminal-window

---

## 怎么用这些素材

1. **要新风格** → 先看 `styles/` 里哪套气质对，读它的 Characteristics 表格拿到 hex，然后照着 `assets/themes/paper-minimal.css` 的格式写一个新主题文件（只覆写 `:root` token）。
2. **要新版式** → 读 `layouts/<名字>.md`，它给的是一套独立的内联样式模板。**不要直接整段粘**，而是把它的结构思想用 `card.css` 现有 class 重写，否则视觉会跟其他卡片割裂。
3. 新增主题后重跑 `render.mjs`，确认 `版式体检: 通过`。

---

## 其他调研到但未下载的

- `anthropics/skills` → `frontend-design`（审美方法论）、`canvas-design`（静态视觉作品）、`theme-factory`（10 套主题）
- `conardli/garden-skills` → `web-design-engineer`，25 套品牌级完整调色板（linear / muji / dieter-rams / tufte-dataink / apple-hig …）
- `beilunyang/visual-note-card-skills` → 中文视觉笔记卡片，自带 `template.html` + `html2png.py`
- `OneWave-AI/claude-skills` → `claude-design-critic`（"去 AI 味"审计清单）
- 排版规范：Tailwind Colors / Radix Colors 12 步色阶 / Material 3 type scale / shadcn theming 契约

需要用的时候再联网取即可。
