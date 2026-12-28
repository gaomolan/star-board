<div align="center">

# star-board

GitHub Star 项目动态双语看板与 Telegram 富消息推送

[在线看板](https://gaomolan.github.io/star-board/) · [功能说明](#功能说明) · [配置与推送](#配置与推送) · [本地维护](#本地维护)

</div>

---

用于跟踪个人 GitHub Star 项目的版本动态：每 3 小时自动抓取最新 Release，清洗噪音并规整排版，生成极简静态看板，同时将有价值的更新汇总推送到 Telegram。

- **极简看板**：按更新时间倒序与时间分组浏览，支持深浅双主题、新更新提示、多维检索与单项目链接直达
- **内容清洗与双语展示**：自动过滤下载表、校验哈希、贡献者名单与冗余标签，保留代码块、语义微标与对比表格排版；内置免配置的哔哩哔哩开源 `Index-Translate` 免费模型，默认翻译每个项目最近 3 个英文版本，保留「查看原文」折叠，异常时优雅回退清洗后的英文原文
- **自动分类**：老项目沿用人工核对词表，新 Star 自动识别一级与高频二级分类，无需手工打理
- **更新推送**：Telegram 仅做清爽的版本更新通知（倒序汇总、分类标签与一键直达看板/仓库），跳过高频自动构建并在夜间静音

---

## 功能说明

> [!TIP]
>
> 平时看更新可以直接在 Telegram 展开折叠框读完，也可以点「在看板查看」直达对应项目抽屉翻看历史版本；地址栏参数会自动同步，刷新或分享链接都不会丢失状态。

### 网页看板

在线地址：[https://gaomolan.github.io/star-board/](https://gaomolan.github.io/star-board/)

- **卡片与抽屉**：默认只展示有 Release 的项目，每个仓库保留最近 15 个版本；最新一版直接展开，更早版本按需懒加载。
- **搜索与筛选**：按 `/` 快速聚焦搜索框，可同时匹配项目名、中英文简介、编程语言、Topics 和分类词，也能搜到暂无 Release 的项目；顶部「分类」下拉框仅展开高频二级分组并显示数量。
- **阅读与提示**：浏览器本地记住上次访问时间，新更新的项目自动带轻微「新」标，点开详情即消标。

### 抓取、清洗与双语展示

- **低开销抓取**：通过 GitHub API 的 ETag 机制复用缓存，未更新的仓库不消耗配额；每轮自动清理已取消 Star 的仓库与孤立缓存，将 `state.json` 保持在紧凑体积。
- **免费模型翻译与双语拆分**：默认调用哔哩哔哩开源 `Index-Translate` 免费公网接口（`https://index-translate.bilibili.com/v1`，免 API Key），主力 `Index-Translate-9B`、长文 `Index-Nailong-9B`、备选 `Index-Translate-35B-A3B`；仅翻译每个项目最近 3 个英文版本，并温和补翻存量，保留「查看原文」折叠；翻译失败或校验不通过时不回退劣质机翻，直接展示清洗后的英文原文。作者自带中英双语的 Release 自动拆分出中文展示、原文折叠备用，新 Star 的一句话简介同样由该模型翻译。

### 分类机制

- 已核对的分类与一句话简介保存在 `scripts/project-categories.json` 与 `scripts/project-summaries.json`。
- 以后新 Star 的项目自动按名称、简介、Topics 与语言推断分类，并自动抓取翻译仓库简介；若有无法归入现有业务类的项目，会在 Actions 运行战报中列出提示。

---

## 配置与推送

> [!IMPORTANT]
>
> 仓库需设为 Public，并在 Settings → Pages 中选择 `Deploy from a branch`、分支 `gh-pages`、目录 `/ (root)`。每轮运行会把完整静态站单次原子覆盖推送到 `gh-pages`，不会积累历史垃圾提交。

### Actions Secrets

翻译默认免配置，无需填写任何翻译相关 Secret；以下均为可选，缺省时优雅降级：

| Secret / Variable | 说明 |
| :--- | :--- |
| `TRANSLATE_API_URL` | 自定义 OpenAI 兼容 SSE 翻译接口地址（留空或旧 `life-pulse.io` 自动改用默认 `https://index-translate.bilibili.com/v1`） |
| `TRANSLATE_API_KEY` | 自定义接口所需密钥（默认 B 站公网接口无需提供且自动忽略，仅自定义接口时附带 `Authorization` 请求头） |
| `TRANSLATE_MODEL` | 可选主翻译模型名（默认 `Index-Translate-9B`；长文优先 `Index-Nailong-9B`，备选 `Index-Translate-35B-A3B`） |
| `TELEGRAM_BOT_TOKEN` | Telegram Bot Token（不填则跳过推送） |
| `TELEGRAM_CHAT_ID` | 接收推送的 Chat ID（不填则跳过推送） |

### 推送与触发策略

- **定时与手动触发**：工作流每 3 小时自动执行一次，也可在 Actions → `star-board` 页点击 `Run workflow` 随时手动刷新，运行结束后会在该次任务页生成运行战报。
- **降噪与免打扰**：Telegram 推送正式版与测试版，自动跳过 `nightly` / `canary` / `-build.N` / 日期哈希自动构建与纯提交更新（网页看板照常收录）；北京时间 `23:00–08:00` 自动静音发送。
- **富消息兜底**：默认使用 Telegram 富消息（大标题 + 一句话简介 + 版本号 + 「详情」折叠快捷按钮「在看板查看 / GitHub Release」），不塞冗长正文，遇到不兼容环境自动逐级回退至标准 HTML 消息。

---

## 本地维护

> [!NOTE]
>
> 项目零生产依赖，需要 Node.js 22 及以上环境；`state.json` 为自动维护的紧凑运行缓存，请勿手动修改。

常用命令：

```bash
npm run preview      # 启动本地预览 http://127.0.0.1:4173/（读取本地 state.json）
npm test             # 运行核心逻辑、分类与 Telegram 单元测试
npm run test:browser # 运行 Playwright 五档视口浏览器回归测试（需先安装 playwright）
npm run prune        # 离线裁剪并压缩 state.json，同步规范化清洗历史正文与译文
```

本地预览时如需临时刷新缺失的项目简介，可运行 `node scripts/preview.mjs --refresh-summaries`（仅作用于本次预览，不改写本地状态文件）。
