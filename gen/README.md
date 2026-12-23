# 生成脚本（gen/）

每个脚本用 `lib/page.mjs` 或 `lib/appkit.mjs` 生成一张或多张卡片，输出到 `examples/`。
`save()` 会以仓库根目录为基准解析相对路径，所以从仓库根或任意目录执行都可以。

```powershell
# 生成单张
node gen/ds-01.mjs

# 批量重建全部示例
node gen/run-all.mjs
# 或
npm run build:examples
```

| 分组 | 脚本 | 内容 |
|---|---|---|
| 数据结构 | `ds-01.mjs` … `ds-33.mjs`、`ds-22-new.mjs` | 查找与排序（快速排序 v2 为单独变体） |
| 计算机组成原理 | `co-01.mjs` … `co-03.mjs` | 浮点数加减、进制反推、交叉编址 |
| 计算机网络 | `app-batch1.mjs` … `app-batch4.mjs` | 应用层 19 张卡片 |

> `examples/` 是历史生成结果，部分早期卡片可能不满足最新版严格自检阈值；新卡请放到 `cards/`，用模板起步。
