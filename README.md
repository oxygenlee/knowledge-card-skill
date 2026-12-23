# knowledge-card（知识点卡片 skill）

把零散的知识点压成一张能看图记住的「核心知识点卡片」，输出 HTML + 高清 PNG（默认 2360px 宽）。
这份包既是一个 **Agent Skill**（DSH / Claude Code 都能装），也自带完整可跑的渲染工程：不依赖原作者的电脑路径。

![示例卡片](preview.png)

## 要求

- Windows 10/11（macOS/Linux 也能用，见下方「浏览器」）
- **Node.js 20.11+**（推荐 22/24；部分自检脚本用到 `import.meta.dirname`）
- 系统装了 **Microsoft Edge**（默认用它渲染，不需要下载 Chromium）；没 Edge 会自动尝试 Chrome
- 一个支持 skill 的 Agent：**DeepSeek Harness** 或 **Claude Code**
- 不需要联网也能跑渲染；只有第一次 `npm install` 需要网络（装 `playwright-core`）

## 安装

### 1. 放到 skill 目录

**方式 A：从 GitHub clone（推荐，方便 `git pull` 更新）**

```powershell
git clone https://github.com/oxygenlee/knowledge-card-skill.git "$HOME\.dsh\skills\knowledge-card"
```

Claude Code 把目标路径换成 `$HOME\.claude\skills\knowledge-card` 即可。

**方式 B：手动解压/复制**

- DeepSeek Harness：把整个 `knowledge-card` 文件夹放进 `C:\Users\<你的用户名>\.dsh\skills\`（或 `~/.dsh/skills/`）
- Claude Code：放进 `~/.claude/skills/`（或项目里的 `.claude/skills/`）
- 通用/项目级（DSH）：放进项目的 `.dsh/skills/` 或 `.agents/skills/`

放好后的路径必须长这样（**直接是 `SKILL.md`**，不是 `knowledge-card/knowledge-card/SKILL.md`）：

```
~/.dsh/skills/knowledge-card/SKILL.md
```

### 2. 安装渲染依赖

打开终端，进入技能目录，运行一次：

```powershell
cd "C:\Users\<你的用户名>\.dsh\skills\knowledge-card"
npm install
```

国内网络慢可以换镜像：

```powershell
npm install --registry=https://registry.npmmirror.com
```

### 3. 自检

```powershell
node render.mjs cards/raid-core.html out/raid-core.png
```

看到 `版式体检: 通过（无溢出/无破版）` 和 `OK ...` 就成功了。也可以用 `npm run selfcheck` 跑脚手架自检。

### 4. 在 Agent 里使用

新开一个会话（DSH 会监视 skill 目录，通常下一条消息即可），直接说：

> 总结一个知识点：TCP 拥塞控制

或

> 把这段内容做成一张知识点卡片：（粘贴内容）

Agent 会读取 `SKILL.md`，按它的流程写 HTML、渲染 PNG、自检后交付。

## 浏览器

- 默认使用系统 Edge（`channel: 'msedge'`）
- 想指定别的浏览器：设置环境变量 `CARD_BROWSER=chrome`（或 `msedge`）再运行
- 没装 Edge/Chrome：`npx playwright install chromium`，渲染器会自动退回 Playwright 自带 Chromium

## 可自定义

- **换视觉风格**：渲染时加 `--theme japanese-minimal`（或 `paper-minimal` / `swiss-grid` / `midcentury`）
- **改配色/排版**：编辑 `assets/card.css` 顶部的 CSS 变量（改完记得全库重渲染并跑体检）
- **改规则**：`SKILL.md` 是模型每次读的规则；`references/` 是写卡时才按需加载的展开层。想让模型更贴合你的学科，优先改 `SKILL.md` 的检查清单和 `references/` 里的例子
- **换输出目录**：`render.mjs` 支持任意输出路径；建议按 `<科目>/<章节>/<NN>_<主题>.png` 组织你的图库

## 目录

| 文件 | 作用 |
|---|---|
| `SKILL.md` | 技能入口规则（Agent 读这个） |
| `render.mjs` | HTML → PNG 渲染器，自带版式体检 |
| `lib/` | `page()` / `svg()` 制卡脚手架 |
| `cards/` | 空白模板：`raid-core.html`（底座卡）、`raid.html`（详解卡）、`_libdemo.html` |
| `assets/card.css` + `assets/themes/` | 设计系统与 4 套主题 |
| `references/` | 规则展开层 + 29 套风格 / 36 套版式配方 |
| `*自检.mjs` | 边缘 / 边距 / 箭头 / 结构 / 贴边 / 遮挡自检（扫描 `cards/`） |
| `渲染卡片图.cmd` | Windows：把 HTML 拖上去出图到 `out/` |

## 常见问题

- **提示找不到 playwright-core**：忘了在技能目录执行 `npm install`，或装到别的目录了
- **提示没有可用浏览器**：装 Edge/Chrome，或 `npx playwright install chromium`
- **Agent 看不到 skill**：确认目录里直接是 `SKILL.md`、frontmatter 的 `name` 是 `knowledge-card`；DSH 可等一下或重开一个会话
- **中文乱码**：用 UTF-8 打开/保存 HTML；本包脚本按 UTF-8 处理
- **`npm install` 慢**：用上面的 npmmirror 镜像

## 来源与许可

- `references/styles/` 与 `references/layouts/` 的配方内容来自 **markdown-viewer/skills · infocard**：<https://github.com/markdown-viewer/skills>。
  上游仓库当前 LICENSE 为 **CC BY 4.0**（技能里的 INDEX 记的是 MIT，存在不一致）；公开分发时请保留出处链接与署名，并以源仓库当前许可为准：<https://creativecommons.org/licenses/by/4.0/>。
- 本包的 `SKILL.md`、`assets/card.css`、`render.mjs`、`lib/` 等为原作者定制版本，采用 **MIT License**，见 [LICENSE](LICENSE)。
- `references/styles/` 与 `references/layouts/` 来自上游的部分不适用 MIT License，详见 [NOTICE.md](NOTICE.md)。
