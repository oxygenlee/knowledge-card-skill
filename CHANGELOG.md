# Changelog

## 2.0.1 — 2026-12-23

- 替换 README 展示图为多张示例卡片的组合图（[preview.png](preview.png)）。
- 功能与工具链无变化。

## 2.0.0 — 2026-12-23

完整版发布，仓库从「便携最小集」升级为标准化的完整制卡工程。

### 新增
- 纳入完整的 275 张 HTML 卡片：3 张模板（`cards/`）+ 272 张示例（`examples/`）。
- 纳入 41 个生成脚本（`gen/`）：数据结构 34、计算机组成原理 3、计算机网络应用层 4 批。
- 纳入 `发布.mjs`（渲染 + 六项自检 + 复制 + 哈希校验）、`检查整理.mjs`（图库整理检查）、`SVG几何自检.mjs`、`箭头端点自检.py`。
- 新增 `assets/ds.css`、`assets/app-layer.css`，与 `card.css` 一起构成完整样式系统。
- 新增 `examples/README.md`（272 张示例索引）、`gen/README.md`、`npm run build:examples`。
- 新增 `npm run check`（检查 `cards/` 下的模板卡）。

### 改进
- 自检脚本统一支持传入卡片文件路径；以仓库根目录解析模板/示例位置。
- `lib/page.mjs`、`lib/appkit.mjs` 的 `save()` 统一按仓库根目录定位输出，生成脚本从任意目录执行都能工作。
- `发布.mjs` 改为统一发布流程，检查通过后才复制并校验哈希。
- 清理文档中的个人口吻与开发日记式措辞；统一为「实践反馈」。
- 清理脚本中的个人绝对路径；`SVG几何自检.mjs` 与 `render.mjs` 一样动态加载 `playwright-core`/`playwright`。

### 仓库清理
- 不提交生成的 PNG、调试图、旧版本输出、个人错题 JSON：`out/` 已加入 `.gitignore`。
- 仓库内保留 `preview.png` 作为 README 预览。

## 1.0.0 — 2026-12-23

首个可分享版本：便携渲染器、模板卡、样式系统、参考配方库与 6 个自检脚本。
