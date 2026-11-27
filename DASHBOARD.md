# ⭐ Star 动态看板

> 生成时间：2026-11-27 23:07:17 UTC ｜ 共 226 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（12）

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.497`

发布时间：2026-11-27（10 分钟前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.497)

## 路由器更新

- 修复未开启订阅带宽定期检查且无带宽评分分组时，后台同步状态未在提前返回路径清除导致 `openbox-panel` 持续空转和高 CPU 占用的问题（#1015、#1017）。
- 修复带宽任务入队与调度循环之间的并发自旋竞态，优化配置读取原文缓存与节点质量同步唤醒逻辑，降低面板常规运行时的 CPU 与内存分配开销。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-64` 与 `mihomo v1.19.34-openbox.26` 双内核，Geo 快照 `2f927fd1`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `91a1f49`

发布时间：2026-11-27（7 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/91a1f497f6f6f4581f77de2a95e7e5b99eb4a15e)

同步引擎

---

### [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) `✅ 正式版` `backup-2026-11-27_22-33`

发布时间：2026-11-27（33 分钟前）｜ [查看 Release](https://github.com/HenryChiao/MIHOMO_YAMLS/releases/tag/backup-2026-11-27_22-33)

*（原文，翻译暂不可用）*

##  Auto Backup
>  **Time:** 2026-11-27_22-33
>  **This release contains configs from:** THEYAMLS, THEINI, THEOPENCLASH

###  YAML 配置目录 (THEYAMLS)
| Path | Size |
| :--- | :--- |
| `Smart_Mode/echs-top/mihomo_smart.yaml` | 15.1 KB |
| `Smart_Mode/liandu2024/clash-all-fallback-smart.yaml` | 18.2 KB |
| `Smart_Mode/liandu2024/clash-all-smart.yaml` | 15.1 KB |
| `Smart_Mode/liandu2024/clash-fallback-smart-std.yaml` | 17.7 KB |
| `Smart_Mode/HenryChiao/MihomoSmartAIO.yaml` | 30.2 KB |
| `Smart_Mode/HenryChiao/MihomoSmartProMax.yaml` | 23.6 KB |
| `Smart_Mode/HenryChiao/MihomoSmartProPlus.yaml` | 24.1 KB |
| `Smart_Mode/HenryChiao/THESmart.yaml` | 37.3 KB |
| `Smart_Mode/edison/OneSmartProMCX.yaml` | 37.8 KB |
| `Smart_Mode/qichiyuhub/smart.yaml` | 13.7 KB |
| `Smart_Mode/666OS/OneSmart_Config.yaml` | 20.1 KB |
| `Smart_Mode/666OS/OneSmart_Lite_Config.yaml` | 12.4 KB |
| `Mobile_Modules/AkashaProxy/config.yaml` | 32.6 KB |
| `Mobile_Modules/ClashMix/config.yaml` | 5.6 KB |
| `Mobile_Modules/Surfing/config.yaml` | 18.9 KB |
| `Mobile_Modules/BoxProxy/config.yaml` | 4.2 KB |
| `Official_Examples/Metacubex/geox_config.yaml` | 5.1 KB |
| `Official_Examples/Metacubex/rule-set_config.yaml` | 7.7 KB |
| `General_Config/YiXuanZX/mihomo.yaml` | 6.2 KB |
| `General_Config/SHICHUNHUI88/Clash-Airport.yaml` | 17.5 KB |
| `General_Config/SHICHUNHUI88/us_la.yaml` | 18.5 KB |
| `General_Config/lvbibir/mihomo.yaml` | 15.7 KB |
| `General_Config/bgpeer/Clashmi-fx.yaml` | 19.6 KB |
| `General_Config/bgpeer/Clashmi.yaml` | 20.3 KB |
| `General_Config/echs-top/mihomo.yaml` | 14.6 KB |
| `General_Config/liandu2024/clash-all-fallback.yaml` | 17.2 KB |
| `General_Config/liandu2024/clash-fallback-all.yaml` | 18.6 KB |
| `General_Config/liandu2024/clash-fallback-dialer.yaml` | 16.3 KB |
| `General_Config/liandu2024/clash-fallback-std.yaml` | 17.3 KB |
| `General_Config/liandu2024/clash-fallback.yaml` | 15.9 KB |
| `General_Config/sfssup/mihomo.yaml` | 23.1 KB |
| `General_Config/HenryChiao/Mihomo

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `android`

发布时间：2026-10-10（1 个月前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/android)

*（原文，翻译暂不可用）*

Install rakazo.apk on your Android phone. It updates itself over the air.

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.9.0`

发布时间：2026-11-27（5 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.9.0)

*（原文，翻译暂不可用）*

## Features

- **Speech markup for chat messages** (#597)
  - `POST /comp/chat/{session_id}/messages/speech` turns up to eight of her stored chat messages into the same text with inline audio tags (`[whispers]`, `[sighs]`, …) for a client's text-to-speech model. Each message is judged from the persona, the tone it was written in, the relationship line and the four rows before it; one model call per message, run at once.
  - Her words are kept and only tags are added by default; `rewrite: true` lets the model rephrase for the ear.
  - JSON (`items` in request order, each `text` + `truncated` or its own `error`) or SSE (`delta`… `done` per item, `item_error`, one `final`). Nothing is stored but the generation rows.
  - Off unless `[tasks.chat_speech]` is set (a single fixed model id, as `chat_voice`). The tag list is shared with the voice channel's `tts_audio_tags`.
- **Dancing and massage together** (#599)
  - `dance_naked_together` places `naked_dancing_together` (1 hour), the naturism counterpart of `dance_together`.
  - `massage_together` (the user gives her a massage) places `massaging_together`, and `massage_naked_together` (they massage each other) places `naked_massaging_together`, 30 minutes each. `ask_massage` asks her for one and places nothing.
  - The two naked kinds behave as every naturism kind does; all three fit both worlds and come with her picture when accepted.
- **`ask_for_dance` is removed** (#599): `dance_together` is the invitation to dance together. A stored row with `ask_for_dance` reads back as `dance_together`.

## Docs

- `api-reference`, `model-config`, `life-events-needs`, `llm-audit`, `affinity-model`, `activities`, `world-system` and the example configs cover the above (#598, #600). Migrating guide:
  - dancing and massage together

## Upgrading

No migration. **Stop sending `ask_for_dance` before you upgrade**: it answers `422` on v2.9.0. Every other wire change is a new value (four action types, three event kinds, the `item_error` fr

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-27（4 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.4.6.4`

发布时间：2026-11-27（5 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.6.4)

- 调整了更新包格式，使用旧更新格式的版本升级时，**需要从 Releases 页面手动下载并安装本版本一次**，之后即可继续使用自动更新
- 修复了关于浅色主题悬停反馈的错误，该问题曾导致设置项短暂显示悬停颜色后变为白色

<details><summary>查看原文</summary>

- Changed the update package format; if you are upgrading from a version that uses the old format, **download and install this release manually once from the Releases page** to continue receiving automatic updates
- Fixed an issue with hover feedback in the light theme that previously caused settings rows to briefly show their hover color before turning white

</details>

---

### [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) `✅ 正式版` `v1.8.1`

发布时间：2026-11-27（6 小时前）｜ [查看 Release](https://github.com/ZGMFX01A/OrigRead/releases/tag/v1.8.1)

> [!NOTE]
> 本版本强化了网络与数据安全：所有 HTTPS 连接默认启用系统标准 TLS 证书与主机名校验（不再接受未受信任的自签名证书）；已关闭 Android 系统自动备份，敏感配置与凭据请使用应用内置加密配置备份或版间同步迁移；若在标准版与 OrigRead-X 之间使用「版间同步」，需将两个版本均更新至同签名的新版本。

## 体验优化

- **全面启用标准 TLS 证书校验与端点防护**：移除不安全的证书跳过逻辑，并对远端 AI、MCP 与联网搜索接口强化 HTTPS 及私网/环回地址防护（明确填写的本地服务地址按对应配置正常使用）。
- **阅读页 WebView 安全隔离与原生高亮渲染优化**：为 WebView 阅读页启用严格的内容安全策略（CSP）与 HTML 净化白名单，本地阅读字体改为通过安全虚拟路径加载；原生阅读器中的证据高亮改为绘制层呈现，减少长文排版抖动。
- **版间同步与本地存储安全性增强**：版间同步导入入口新增同签名权限与来源校验，并在跨版本传输凭据时启用加密保护；各类本地规则与设置写入改为原子保存，降低异常退出导致配置损坏的风险。
- **AI 上下文预算支持小数输入并提示范围**：在「设置 → AI 阅读 → 高级设置」中调整上下文长度时，现支持输入小数（例如 `12.5 K`），并在输入框下方直接展示允许范围。
- **MCP 服务编辑弹窗支持滚动**：在「设置 → AI 阅读 → MCP」编辑服务器配置时，弹窗内容支持垂直滚动，小屏设备或弹出键盘时也能顺畅操作底部选项。

## 问题修复

- **修复保存文章图片失败导致应用崩溃的问题**：在阅读页保存图片出错时不再闪退，改为弹出「图片保存失败」提示。
- **修复 AI 对话引用回跳可能卡住或错位的问题**：点击引用返回原文定位时，若期间切换文章、切换阅读渲染器或退出译文模式，等待状态能正确结束而不再停滞。
- **修复 AI 对话切换与删除会话时的串流覆盖及草稿丢失**：切换或删除正在生成的会话前会先停止旧生成任务，避免旧消息写回新会话；发送失败或存在待确认工具调用时保留输入框草稿。
- **修复语音朗读（TTS）在空文本或极短文本下的语言检测异常**：避免文本长度边界计算出错影响朗读启动。
- **修复外部链接在首选浏览器不可用时可能闪退的问题**：当指定浏览器打开失败或设备缺少匹配应用时，安全回退至系统默认处理而不再崩溃。
- **修复已读与星标差量同步的状态一致性问题**：完善账户会话切换、待同步队列持久化及失败重试逻辑，减少已读状态丢失或错乱。
- **修复 Fever 与 Google Reader 远程同步及操作异常**：修复 Fever 非数字分组一键已读可能导致的崩溃，并修复 Google Reader 星标操作失败被静默忽略的问题。
- **修复纯文本正文全文翻译预处理异常**：修复缺少标准段落标签的正文在触发翻译时可能出现内容丢失或索引越界的问题。
- **修复快捷指令保存失败误关闭编辑弹窗的问题**：保存校验未通过时会留在编辑弹窗内提示原因，避免已输入内容直接丢失。
- **修复 AI 设置页切换服务商时的状态错乱**：调整凭据异步加载与并发请求取消时机，避免快速切换 AI 服务商时模型列表或密钥状态互相覆盖。
- **修复「选词发送到 AI」开关更新阻塞界面与版间同步回滚顺序问题**：将系统选词入口状态更新移至后台串行执行，并修正版间同步失败回滚时的快照还原顺序。

<details><summary>查看原文</summary>

> [!NOTE]
> This release strengthens network and data security: all HTTPS connections now enforce standard system TLS certificate and hostname verification (untrusted self-signed certificates are no longer accepted). Android Auto Backup is disabled—please use built-in encrypted configuration backups or Edition Sync for migrating sensitive data. When using Edition Sync between OrigRead and OrigRead-X, both apps must be updated to matching signed builds.

## Experience Improvements

- **Standard TLS certificate verification and endpoint protection**: Removed insecure certificate bypass behavior and hardened HTTPS and private/loopback address checks for remote AI, MCP, and web search endpoints (explicitly configured local endpoints remain supported where applicable).
- **Stronger WebView isolation and smoother native evidence highlights**: Enabled strict Content Security Policy (CSP) and HTML sanitization for the WebView reader while serving custom fonts through a restricted virtual asset path; native reader evidence highlights now render on the draw layer to avoid unnecessary text relayout.
- **Hardened Edition Sync and atomic local storage**: Added signature-level permission, caller, and URI checks plus encrypted credential transfer for Edition Sync, and switched local rule and settings files to atomic writes to reduce corruption risk on abrupt exits.
- **Decimal input and range hint for AI context budget**: Under "Settings → AI Reading → Advanced", context length now accepts decimal values (such as `12.5 K`) and displays the valid range beneath the field.
- **Scrollable MCP server editor sheet**: The server editor sheet under "Settings → AI Reading → MCP" now scrolls vertically so lower fields remain reachable on smaller screens or when the keyboard is open.

## Bug Fixes

- **Fixed crashes when saving article images fails**: Failed image saves in the reader no longer crash the app and now display a "Failed to save image" message instead.
- **Fixed stalled or mismat

</details>

---

### [xykt/IPQuality](https://github.com/xykt/IPQuality) `📝 提交` `625a775`

发布时间：2026-11-27（6 小时前）｜ [查看提交](https://github.com/xykt/IPQuality/commit/625a7750e34ab10f5f70c9f806e654f6d066ad9a)

*（原文，翻译暂不可用）*

Update README_EN.md

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `b9a5ebf`

发布时间：2026-11-27（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/b9a5ebf83c13889635432dc04272c6d3b111e045)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202611272234`

发布时间：2026-11-27（32 分钟前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202611272234)

*（无更新说明）*

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.27.3-release`

发布时间：2026-11-27（7 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.27.3-release)

*（原文，翻译暂不可用）*

### 更新内容

- fix: 更新通知优先展示 Release 说明，CI 自动生成更新内容 (39aabe4)

**完整变更**: v2026.11.27.2-release...v2026.11.27.3-release

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.497` | 正式版 | 2026-11-27 | 10 分钟前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611272234` | 正式版 | 2026-11-27 | 32 分钟前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-27_22-33` | 正式版 | 2026-11-27 | 33 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-27 | 2 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-27 | 4 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.0` | 正式版 | 2026-11-27 | 5 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.6.4` | 正式版 | 2026-11-27 | 5 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 6 小时前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 6 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.27.3-release` | 正式版 | 2026-11-27 | 7 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-27 | 7 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-27 | 9 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-27 | 10 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 11 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.27-8770.gea99cee` | 正式版 | 2026-11-27 | 11 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.5` | 测试版 | 2026-11-27 | 11 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-27 | 12 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 12 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 12 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.8` | 正式版 | 2026-11-27 | 13 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 13 小时前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.1-pro` | 正式版 | 2026-11-27 | 14 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.8` | 正式版 | 2026-11-27 | 15 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-27 | 17 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-27 | 18 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.15` | 测试版 | 2026-11-27 | 20 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 22 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.14` | 测试版 | 2026-11-27 | 22 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-27 | 22 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-26 | 23 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.9` | 正式版 | 2026-11-26 | 1 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 1 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-26 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-26 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `124-1.2.4` | 正式版 | 2026-11-26 | 1 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.2` | 正式版 | 2026-11-26 | 1 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.9` | 正式版 | 2026-11-26 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.2` | 测试版 | 2026-11-26 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 1 天前 |
| [Vialibrex/FlClash](https://github.com/Vialibrex/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.75` | 正式版 | 2026-11-26 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.4` | 正式版 | 2026-11-26 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.32` | 正式版 | 2026-11-26 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.331` | 正式版 | 2026-11-26 | 1 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.13` | 正式版 | 2026-11-26 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.11.1` | 正式版 | 2026-11-26 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-25 | 2 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 2 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 2 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 2 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 2 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-25 | 2 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.4` | 正式版 | 2026-11-25 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 3 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 3 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 4 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 4 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 4 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 4 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 4 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 4 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 5 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 5 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 5 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 5 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 5 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 5 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 6 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 6 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 6 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 7 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 7 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 7 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 7 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 7 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 8 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 8 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 8 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 9 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 9 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 10 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 10 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 10 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 11 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 12 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 12 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 13 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 13 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 14 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 14 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 14 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 14 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 15 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 15 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 15 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 15 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 16 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 16 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 16 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 17 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 17 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 17 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 18 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 18 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 19 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 19 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 19 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 19 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 20 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 21 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 21 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 23 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 24 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 24 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 24 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 24 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 25 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 26 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 26 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 26 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 28 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 29 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `android` | 正式版 | 2026-10-10 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 5 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 5 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 5 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 6 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 6 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 9 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 10 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 11 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 11 个月前 |
| [likeflyme/cloudbak](https://github.com/likeflyme/cloudbak) | — | 提交 | 2025-10-24 | 1 年前 |
| [xaoyaoo/PyWxDump](https://github.com/xaoyaoo/PyWxDump) | — | 提交 | 2025-10-20 | 1 年前 |
| [TonyJiangWJ/Ant-Forest](https://github.com/TonyJiangWJ/Ant-Forest) | `v1.5.5.4` | 正式版 | 2025-08-31 | 1 年前 |
| [ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat) | `v2.16.1` | 正式版 | 2025-07-29 | 1 年前 |
| [Xposed-Modules-Repo/com.skyhand.sinahelper](https://github.com/Xposed-Modules-Repo/com.skyhand.sinahelper) | `331-2.5.1` | 正式版 | 2025-06-23 | 1 年前 |
| [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku) | `v13.6.0` | 正式版 | 2025-05-25 | 1 年前 |
| [Momo707577045/m3u8-downloader](https://github.com/Momo707577045/m3u8-downloader) | — | 提交 | 2025-04-22 | 1 年前 |
| [TonyJiangWJ/Unify-Sign](https://github.com/TonyJiangWJ/Unify-Sign) | `v2.4.2.2` | 正式版 | 2025-04-18 | 1 年前 |
| [cooderl/wewe-rss](https://github.com/cooderl/wewe-rss) | `release-20241215130232` | 正式版 | 2024-12-15 | 1 年前 |
| [ZLMediaKit/Github-AI-Assistant](https://github.com/ZLMediaKit/Github-AI-Assistant) | `0.0.3` | 正式版 | 2024-09-21 | 2 年前 |
| [Max-Tortoise/DouyinLiveRecorder](https://github.com/Max-Tortoise/DouyinLiveRecorder) | — | 提交 | 2024-07-13 | 2 年前 |
| [jm199504/Financial-Time-Series](https://github.com/jm199504/Financial-Time-Series) | — | 提交 | 2024-07-10 | 2 年前 |
| [zmqcherish/proxy-script](https://github.com/zmqcherish/proxy-script) | — | 提交 | 2024-05-15 | 2 年前 |
| [Hackl0us/GeoIP2-CN](https://github.com/Hackl0us/GeoIP2-CN) | — | 提交 | 2024-05-13 | 2 年前 |
| [hamibot/hamibot](https://github.com/hamibot/hamibot) | — | 提交 | 2023-11-01 | 3 年前 |
| [zzzgydi/clash-verge](https://github.com/zzzgydi/clash-verge) | `v1.3.8` | 正式版 | 2023-10-30 | 3 年前 |
| [create-codeless/spider2023](https://github.com/create-codeless/spider2023) | — | 提交 | 2023-08-16 | 3 年前 |
| [MustangYM/WeChatExtension-ForMac](https://github.com/MustangYM/WeChatExtension-ForMac) | `v3.8.2.1` | 正式版 | 2023-07-18 | 3 年前 |
| [NAStool/nas-tools](https://github.com/NAStool/nas-tools) | `v3.2.3` | 正式版 | 2023-05-15 | 3 年前 |
| [moyuweiqing/A-stock-prediction-algorithm-based-on-machine-learning](https://github.com/moyuweiqing/A-stock-prediction-algorithm-based-on-machine-learning) | — | 提交 | 2023-03-30 | 3 年前 |
| [clearw5/Auto.js](https://github.com/clearw5/Auto.js) | — | 提交 | 2023-02-11 | 3 年前 |
| [ZainCheung/helper-618](https://github.com/ZainCheung/helper-618) | — | 提交 | 2022-10-10 | 4 年前 |
| [shufflewzc/faker2](https://github.com/shufflewzc/faker2) | `publish` | 正式版 | 2022-08-31 | 4 年前 |
| [YaoZeyuan/stablog](https://github.com/YaoZeyuan/stablog) | `mac-3.3.7` | 正式版 | 2022-08-03 | 4 年前 |
| [Qv2ray/Qv2ray](https://github.com/Qv2ray/Qv2ray) | `v2.7.0` | 正式版 | 2021-08-17 | 5 年前 |
| [sunnyswag/StockRL](https://github.com/sunnyswag/StockRL) | `1.0` | 正式版 | 2021-05-18 | 5 年前 |
| [zarkin404/sweater](https://github.com/zarkin404/sweater) | — | 提交 | 2020-10-27 | 6 年前 |
| [ritz078/moose](https://github.com/ritz078/moose) | `v0.6.2` | 正式版 | 2020-06-24 | 6 年前 |
| [QuantFans/quantdigger](https://github.com/QuantFans/quantdigger) | — | 提交 | 2020-05-02 | 6 年前 |
| [privacy-protection-tools/anti-AD](https://github.com/privacy-protection-tools/anti-AD) | `v4.3` | 正式版 | 2020-02-04 | 6 年前 |
| [qinyuhang/ShadowsocksX-NG-R](https://github.com/qinyuhang/ShadowsocksX-NG-R) | `1.4.4-r8-resigning` | 测试版 | 2018-12-20 | 7 年前 |
| [imharryzhu/AndroidControl](https://github.com/imharryzhu/AndroidControl) | `1.0.1` | 正式版 | 2018-01-24 | 8 年前 |
| [shadowsocks/shadowsocks-iOS](https://github.com/shadowsocks/shadowsocks-iOS) | `2.6.3` | 正式版 | 2015-06-28 | 11 年前 |
| [waditu/tushare](https://github.com/waditu/tushare) | `0.2.0` | 正式版 | 2015-03-23 | 11 年前 |

---
*由 star-board 每 3 小时自动更新，也可在 Actions 页手动触发。*