# knowledge-card（知识点卡片 skill）

把零散的知识点压成一张「核心知识点卡片」，输出 **HTML + 高清 PNG**（默认 2360px 宽）。
这是一个可安装到 **DeepSeek Harness / Claude Code** 的 Agent Skill，同时也是完整的制卡工程：渲染器、模板、示例库、生成脚本、自检工具和参考配方都在仓库里。

![知识点卡片生成器展示图](preview.png)

<sub>展示图由仓库内示例卡 `store-units`、`net-osi`、`polar-arc` 排列合成。</sub>

## 完整版包含什么

| 内容 | 数量 | 位置 |
|---|---|---|
| 模板卡片 | 3 | `cards/`（`raid-core.html`、`raid.html`、`_libdemo.html`） |
| 示例卡片 | 272 | `examples/`，索引见 [examples/README.md](examples/README.md) |
| 生成脚本 | 41 | `gen/`，说明见 [gen/README.md](gen/README.md) |
| 自检 / 发布 / 整理工具 | 10 | 仓库根目录 |
| 主题 | 4 | `assets/themes/` |
| 样式表 | 3 | `assets/card.css`、`assets/ds.css`、`assets/app-layer.css` |
| 风格 / 版式参考配方 | 29 + 36 | `references/styles/`、`references/layouts/` |
| 规则展开文档 | 8 | `references/` |

> **生成的 PNG 不入库。** 渲染结果写到 `out/`（被 `.gitignore` 忽略），发布时再复制到你的图库；仓库保持为可复现的源文件。原工程里的调试图、旧版本输出和含个人备注的 JSON 已清理。

## 环境要求

- Windows 10/11（macOS / Linux 也能用，见下方「浏览器」）
- **Node.js 20.11+**（推荐 22/24）
- 系统装了 **Microsoft Edge**（默认用它，不需要下载 Chromium）；没有会自动尝试 Chrome
- 支持 skill 的 Agent：**DeepSeek Harness** 或 **Claude Code**
- 首次 `npm install` 需要联网；渲染本身可以离线

## 安装

### 1. 放到 skill 目录

**从 GitHub clone（推荐，方便 `git pull` 更新）**

```powershell
git clone https://github.com/oxygenlee/knowledge-card-skill.git "$HOME\.dsh\skills\knowledge-card"
```

Claude Code 把目标路径换成 `$HOME\.claude\skills\knowledge-card`。

**手动解压/复制**

- DeepSeek Harness：把 `knowledge-card` 文件夹放到 `C:\Users\<你的用户名>\.dsh\skills\`（或 `~/.dsh/skills/`）
- Claude Code：放到 `~/.claude/skills/`（或项目的 `.claude/skills/`）
- 项目级（DSH）：放到项目的 `.dsh/skills/` 或 `.agents/skills/`

放好后必须直接是 `SKILL.md`：

```text
~/.dsh/skills/knowledge-card/SKILL.md
```

### 2. 安装依赖

```powershell
cd "$HOME\.dsh\skills\knowledge-card"
npm install
```

国内网络慢可换镜像：

```powershell
npm install --registry=https://registry.npmmirror.com
```

### 3. 自检

```powershell
node render.mjs cards/raid-core.html out/raid-core.png
```

看到 `版式体检: 通过（无溢出/无破版）` 就成功了。也可以用 `npm run selfcheck` / `npm run check`。

## 在 Agent 里使用

新开一个会话，直接说：

> 总结一个知识点：TCP 拥塞控制

或：

> 把这段内容做成一张知识点卡片：（粘贴内容）

Agent 会读取 `SKILL.md`，按流程写 HTML、渲染 PNG、自检后交付。

新卡写在 `cards/`（复制 `cards/raid-core.html` 或 `cards/raid.html` 起步）；`examples/` 里的 272 张卡片用于参考写法、版式和风格。`examples/` 中部分是早期产物，不保证通过最新版严格阈值；`npm run check` 默认只检查 `cards/` 下的模板卡。

## 工具链

```powershell
# 渲染任意一张卡
node render.mjs examples/ds-01-asl.html out/ds-01-asl.png

# 换主题
node render.mjs examples/ds-01-asl.html out/ds-01-asl.png --theme japanese-minimal

# 批量重建示例（运行 gen/ 里的全部生成脚本）
npm run build:examples

# 单张发布：渲染 → 六项自检 → 复制到图库 → 哈希校验
node 发布.mjs cards/raid-core.html "D:\你的图库\计算机组成原理\存储系统\01_RAID核心知识点.png"

# 图库整理检查（两级目录、命名、索引）
node 检查整理.mjs "D:\你的图库"

# 浏览器级几何深检（需先 npm install）
node SVG几何自检.mjs cards/raid-core.html

# 箭头端点深检（需要 Python 3）
python 箭头端点自检.py cards/raid-core.html
```

自检工具一览：

| 脚本 | 检查内容 |
|---|---|
| `结构自检.mjs` | div 配平、`.figure` 嵌套、`.sec` 位置 |
| `箭头自检.mjs` | 箭头方向、共线、头长/头宽 |
| `边距自检.mjs` | SVG 元素超出 viewBox / 贴边 |
| `贴边自检.mjs` | SVG 文字距容器框边 |
| `遮挡自检.mjs` | 文字被后画的实心矩形盖住 |
| `边缘自检.mjs` | 贴画布边 / 贴框边 / 字贴格边 |
| `SVG几何自检.mjs` | 浏览器内真实渲染几何（重叠/压框/越界） |
| `箭头端点自检.py` | 箭头端点是否悬空 |

六个结构/版式自检脚本支持传入卡片文件路径；不传参数时扫描 `cards/`。`SVG几何自检.mjs` 需要显式传入卡片，`检查整理.mjs` 需要传入图库根目录。

## 目录

```text
knowledge-card/
├── SKILL.md                 # Agent 入口规则
├── cards/                   # 新卡工作区 + 3 张模板
├── examples/                # 272 张示例卡 + 索引 README
├── gen/                     # 41 个生成脚本 + 批量运行器
├── assets/                  # card.css / ds.css / app-layer.css + 4 套主题
├── references/              # 规则展开 + 29 风格 + 36 版式
├── lib/                     # page() / svg() / appkit() 脚手架
├── render.mjs               # HTML → PNG，自带版式体检
├── 发布.mjs                 # 渲染 + 自检 + 复制 + 哈希
├── 检查整理.mjs             # 图库整理检查
├── *自检.mjs                # 六项结构/版式自检
├── 渲染卡片图.cmd           # Windows：拖 HTML 上出图
├── preview.png              # README 预览
├── package.json
├── CHANGELOG.md
├── LICENSE                  # MIT（本仓库原创部分）
└── NOTICE.md                # 第三方参考配方来源与许可
```

## 浏览器

- 默认使用系统 Edge（`channel: 'msedge'`）
- 想指定别的浏览器：设置环境变量 `CARD_BROWSER=chrome`（或 `msedge`）
- 没装 Edge/Chrome：执行 `npx playwright install chromium`，渲染器会自动退回 Playwright 自带 Chromium

## 可自定义

- **换视觉风格**：渲染时加 `--theme japanese-minimal`（或 `paper-minimal` / `swiss-grid` / `midcentury`）
- **改配色/排版**：编辑 `assets/card.css` 顶部的 CSS 变量
- **改规则**：`SKILL.md` 是模型每次读的入口；`references/` 是按需加载的展开层
- **换输出目录**：`render.mjs` 接受任意输出路径；建议按 `<科目>/<章节>/<NN>_<主题>.png` 组织图库

## 常见问题

- **找不到 playwright-core**：没有在技能目录运行 `npm install`
- **没有可用浏览器**：安装 Edge/Chrome，或执行 `npx playwright install chromium`
- **Agent 看不到 skill**：确认目录里直接是 `SKILL.md` 且 frontmatter 的 `name` 是 `knowledge-card`；DSH 可重开会话
- **`npm run check` 报错**：先看是不是把新卡写到了 `examples/` 或 `cards/` 之外；默认只检查 `cards/` 的模板卡
- **`build:examples` 后示例有差异**：生成脚本是历史完整版的一部分，重建会按脚本当前内容覆盖 `examples/`；提交前请先看 `git diff`
- **中文乱码**：用 UTF-8 打开/保存 HTML；本仓库脚本按 UTF-8 处理
- **`npm install` 慢**：使用上面的 npmmirror 镜像

## 来源与许可

- `references/styles/` 与 `references/layouts/` 的配方内容来自 **markdown-viewer/skills · infocard**：<https://github.com/markdown-viewer/skills>。
  上游仓库当前 LICENSE 为 **CC BY 4.0**（技能里的 INDEX 记的是 MIT，存在不一致）；公开分发时请保留出处链接与署名，并以源仓库当前许可为准：<https://creativecommons.org/licenses/by/4.0/>。
- 本仓库原创部分（`SKILL.md`、`assets/`、`render.mjs`、`lib/`、`cards/`、`examples/`、`gen/`、工具脚本等）采用 **MIT License**，见 [LICENSE](LICENSE)。
- `references/styles/` 与 `references/layouts/` 来自上游的部分不适用 MIT License，详见 [NOTICE.md](NOTICE.md)。

## 版本

当前版本 **2.0.1**，完整变更见 [CHANGELOG.md](CHANGELOG.md)。
