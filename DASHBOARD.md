# ⭐ Star 动态看板

> 生成时间：2026-11-06 12:38:35 UTC ｜ 共 211 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [laike9m/TheySay](https://github.com/laike9m/TheySay) `✅ 正式版` `v1.0.3`

发布时间：2026-11-06（6 小时前）｜ [查看 Release](https://github.com/laike9m/TheySay/releases/tag/v1.0.3)

### 他们说 v1.0.3

多列桌面仪表板，用于实时并排监控 Twitter / X 帐户、Threads 配置文件和 Discord 频道。

#### 功能和改进

- **将帖子栏固定在卡头下方**：
  - 将鼠标悬停在 Twitter / X、Threads 或 Discord 上的任何帖子气泡上，即可在外部链接按钮 (`↗`) 旁边显示 Pin 按钮 (`)。
  - 将一个或多个帖子固定到卡片标题正下方的紧凑、可折叠的 Telegram 式摘要栏中；固定的帖子将从下面的时间顺序中删除，并在取消固定时恢复到原始时间线位置。
  - 单击任何固定行即可打开其完整帖子详细信息弹出模式，一键折叠/展开多个固定帖子，并自动继承自定义聊天气泡主题颜色。
  - 固定帖子和折叠状态在重新加载、帐户切换和配置文件导出/导入过程中持续存在。
- **引用的推文卡点击导航**：
  - 单击嵌入的 X/Twitter 帖子模式中引用的推文卡现在可以在外部浏览器中打开引用的原始帖子，同时保持主帖子文本可选择，而不会出现不必要的重定向。
- **CI**：添加了 macOS (`macos-latest`) Electron 端到端集成测试作业以及 Windows 和 Linux。

#### 下载

- **macOS（Apple Silicon `arm64` 和 Intel `x64`，已签名并经过公证）**：` TheySay-1.0.3-arm64.dmg`、` TheySay-1.0.3-x64.dmg`
- **Windows（`x64` 安装程序和便携式）**：` TheySay-Setup-1.0.3.exe`、` TheySay-Portable-1.0.3.exe`
- **Linux（`x64` AppImage 和 Debian/Ubuntu）**：` TheySay-1.0.3.AppImage`、`eysay_1.0.3_amd64.deb`

<details><summary>查看原文</summary>

### TheySay v1.0.3

Multi-column desktop dashboard for monitoring Twitter / X accounts, Threads profiles, and Discord channels side by side in real time.

#### Features & Improvements

- **Pin Post Bar Below Card Header**:
  - Hover over any post bubble across Twitter / X, Threads, or Discord to reveal a Pin button (``) alongside the external link button (`↗`).
  - Pin one or multiple posts into a compact, collapsible Telegram-style summary bar directly below the card header; pinned posts are removed from the chronological timeline below and restored to their original timeline position when unpinned.
  - Click any pinned row to open its full post detail popup modal, collapse/expand multiple pinned posts with one click, and automatically inherit custom chat bubble theme colors.
  - Pinned posts and collapse states persist across reloads, account switches, and Profile export/import.
- **Quoted Tweet Card Click Navigation**:
  - Clicking a quoted tweet card inside an embedded X / Twitter post modal now opens the quoted original post in the external browser while keeping main post text selectable without unwanted redirects.
- **CI**: Added macOS (`macos-latest`) Electron end-to-end integration test job alongside Windows and Linux.

#### Downloads

- **macOS (Apple Silicon `arm64` & Intel `x64`, signed & notarized)**: `TheySay-1.0.3-arm64.dmg`, `TheySay-1.0.3-x64.dmg`
- **Windows (`x64` Installer & Portable)**: `TheySay-Setup-1.0.3.exe`, `TheySay-Portable-1.0.3.exe`
- **Linux (`x64` AppImage & Debian/Ubuntu)**: `TheySay-1.0.3.AppImage`, `theysay_1.0.3_amd64.deb`

</details>

---

### [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) `✅ 正式版` `540-5.4.0`

发布时间：2026-11-06（40 分钟前）｜ [查看 Release](https://github.com/sunilxsk/lockperm/releases/tag/540-5.4.0)

# 5.4.0

中文 | English

<a id="cn"></a>
## 中文

###  修复
1. 修复 JS 编辑器闪退问题
2. 修复刷新后脚本丢失问题
3. 修复应用切换 Activity 时悬浮窗消失问题
4. 修复悬浮窗频繁刷新问题

###  新增与优化
1. 新增模块自身崩溃捕获与崩溃测试
2. 新增命令记录广播凭证
3. 新增备份/导入配置校验
4. 新增本地 JS 文件注入
5. 命令记录每个应用的上限从 300 条放宽到 1000 条，并在弹窗顶部增加搜索框
6. 完善文件拦截，优化文件重定向
7. 优化检查更新弹窗
8. 检查更新新增应用内下载安装和下载源切换
9. 完善翻译
10. 优化连续点击 5 次重建悬浮窗的逻辑，并修复部分页面无法识别点击的问题
11. 将悬浮窗音量键监听由轮询改为广播

###  版本
`5.3.0` → `5.4.0`

---

<a id="en"></a>

<details><summary>查看原文</summary>

## English

###  Fixes
1. Fixed JS editor crashes
2. Fixed scripts being lost after refresh
3. Fixed the floating window disappearing when the app switches activities
4. Fixed frequent refreshes of the floating window

###  New Features & Improvements
1. Added module self-crash capture and crash testing
2. Added broadcast credentials for command logs
3. Added validation for backup/import configurations
4. Added local JS file injection
5. Increased the command log limit per app from 300 to 1,000 entries, and added a search box at the top of the dialog
6. Completed file interception support and optimized file redirection
7. Improved the check-for-updates dialog
8. Added in-app download/install and download source switching to check-for-updates
9. Completed translations
10. Optimized the logic for rebuilding the floating window after five consecutive clicks, and fixed an issue where clicks were not recognized on some pages
11. Changed floating window volume-key monitoring from polling to broadcast

###  Version
`5.3.0` → `5.4.0`

</details>

---

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `📝 提交` `f5d5f69`

发布时间：2026-11-06（3 小时前）｜ [查看提交](https://github.com/yt1988/who-are-you/commit/f5d5f6924f08c2d2a783d9e880040c73864829e7)

*（原文，翻译暂不可用）*

README: Network Diagnosis joins the list of 1ms.dog tools

---

### [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) `✅ 正式版` `4-1.1.2`

发布时间：2026-11-06（2 小时前）｜ [查看 Release](https://github.com/pgntgz/ClipBait/releases/tag/4-1.1.2)

1. 安全性修复：智能模式改为零信任正样本粘贴验证，封堵前台无粘贴偷读、借用复制长按回读、非粘贴类 PopupWindow 伪装与剪贴板变动监听器被动嗅探，并彻底掐断被拦截时的 AOSP 剪贴板系统提示
2. 修复一些性能问题：优化应用列表与光荣榜长距离快速滑动流畅度
3. 更好的提示功能：设置中新增四档可选抓现行提醒（不提醒 / 弹 Toast / 发状态栏通知 / 弹原生系统样式提示框）及效果预览

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.12.8`

发布时间：2026-11-06（3 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.12.8)

**简体中文** · English

Windows 安装版和免安装版支持免费的项目更新签名：验证通过后可在「设置 → 关于与更新」选择「立即更新」。保留下载完整性校验、未保存编辑确认、安装器准备就绪交接及失败恢复。

**0.12.7 及更早版本请先从本仓库发布页手动下载安装一次。** 旧程序没有新的内置信任公钥，不能自行信任首次迁移；此后可验证后续签名更新。新版缺少匹配签名或安装包时，仍提供发布页手动下载。

项目更新签名用于确认安装包来自项目，不是 Windows 公开信任的代码签名证书。“未知发布者”和 SmartScreen 提示仍可能出现，不需要关闭系统安全检查。

---

<details><summary>查看原文</summary>

## English

Windows installed and portable builds support free project update signatures. After verification, choose “Update now” in Settings → About and updates. Download integrity checks, unsaved-edit confirmation, installer readiness handoff and failure recovery remain in place.

**Versions 0.12.7 and earlier need one manual installer upgrade from this repository’s release page.** Older clients do not contain the new trust key and cannot authenticate the first migration; the upgraded client can authenticate later signed updates. A release without a matching signature or compatible installer remains available through the manual release-page download.

Project signatures authenticate project update packages; they are not publicly trusted Windows code-signing certificates. Unknown Publisher and SmartScreen warnings may remain. No system security checks need to be disabled.

* docs: correct Issue #34 README instructions
* fix: authenticate Windows in-app updates with project signatures

</details>

---

### [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) `📝 提交` `93ac637`

发布时间：2026-11-06（1 小时前）｜ [查看提交](https://github.com/bilibili/Index-Translate/commit/93ac63774d1c6939aec05e6f0f191bf90f225365)

*（原文，翻译暂不可用）*

Publish the Omni training summary

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `633f54c`

发布时间：2026-11-06（3 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/633f54ce0696bbc761c1e286551aa6d5d72cce7f)

*（原文，翻译暂不可用）*

refactor: Emby 规则集改用 bett-rules，移除 emos 与进程规则

---

### [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) `📝 提交` `0671449`

发布时间：2026-06-25（4 个月前）｜ [查看提交](https://github.com/woijfwefw/ZsxqCrawler/commit/0671449c2c9610bfefd747ec74e519b48aab0afc)

feat: 增加 MCP 接入、断层补全和移动端下载优化

---

### [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) `📝 提交` `84a09f6`

发布时间：2026-11-06（5 小时前）｜ [查看提交](https://github.com/tingaicompass/AI-Compass/commit/84a09f626ea21f4308037bfc18faa0de01746c59)

*（原文，翻译暂不可用）*

docs: integrate GitHub issue resource submissions

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `hermes-0.23.0-runtime`

发布时间：2026-11-06（3 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/hermes-0.23.0-runtime)

*（原文，翻译暂不可用）*

使用兼容修复后的打包脚本重新构建的 Hermes Agent 0.23.0 runtime。

- Hermes 源版本：v0.23.0，提交 `2bd378ed1b8d6bf2192cb26e0a55ff3091e6bd19`。
- 打包脚本提交：`7b2c706877f77975c83db0bbf4bfe5fd7640bf45`（PR #3712）。
- 内置 Python 3.14.7、Node.js 26.13.0；保留上游 Git checkout 与可搬移的 Python 环境。
- macOS arm64/x64、Windows x64、Linux x64 使用 Hermes PM 固定版本 Chromium 及相对路径 payload manifest，打包时检查搬移后的浏览器路径。
- Windows ARM64、Linux ARM64 按现有平台策略不附带 Hermes Chromium；Studio 内置 MCP 浏览器由应用提供。
- 每个平台提供 tar.gz、SHA256 文件和 JSON manifest。

构建与原生打包验收

---

### [microsoft/PowerToys](https://github.com/microsoft/PowerToys) `✅ 正式版` `v0.102.3101`

发布时间：2026-11-06（2 小时前）｜ [查看 Release](https://github.com/microsoft/PowerToys/releases/tag/v0.102.3101)

*（原文，翻译暂不可用）*

# Release v0.102.3101.0

This hotfix release improves File Explorer thumbnail generation, fixes Mouse Without Borders pairing failures, and restores optional diagnostic event reporting. See the v0.102.2933.0 release notes for the full list of changes in PowerToys v0.102.

## Highlights

This patch addresses three areas since the previous stable release.

### File Explorer

- Improved handling of stalled thumbnail renderers, isolated concurrent SVG requests, and preserved supported SVG formatting and UTF-8 STL names, in #49950.

### General

- Updated telemetry to version 2.0.5 and restored optional diagnostic event reporting from native and managed components, without changing diagnostic-data preferences, in #51896 and #51940.

### Mouse Without Borders

- Fixed Mouse Without Borders pairing failures that could show an untrusted-signature error in signed PowerToys builds, in #51789 by @mvanhorn.

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `9b0dba0`

发布时间：2026-11-06（2 小时前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/9b0dba0756d8001ebdf42adcf57406494419ff70)

修改日月社工库

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `0875f6a`

发布时间：2026-11-06（17 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/0875f6ade293c02d223b350bf359508db0ad09bf)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `ddb9f97`

发布时间：2026-11-06（33 分钟前）｜ [查看提交](https://github.com/adysec/tracker/commit/ddb9f97d497a169d21db794fbab9643a39c38fce)

*（原文，翻译暂不可用）*

20261106

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.06-8596.4be79cd`

发布时间：2026-11-06（5 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.06-8596.4be79cd)

*（原文，翻译暂不可用）*

Source commit: 4be79cd40cae69ce68b7837f927b63cdab7be719

---

### [gkd-kit/gkd](https://github.com/gkd-kit/gkd) `✅ 正式版` `v1.13.0`

发布时间：2026-11-06（6 小时前）｜ [查看 Release](https://github.com/gkd-kit/gkd/releases/tag/v1.13.0)

# 更新内容

- 重做特权服务，不强依赖 Shizuku，支持 Root、ADB 和手动启动，提供授权管理与断线恢复
- 新增「触摸优化」，支持通过特权服务执行点击和滑动，减少部分设备上的触摸卡顿
- 自动化模式新增「伴生无障碍」及按应用暂停功能，移除「局部无障碍」和「局部自动化」
- 重写选择器引擎，优化匹配调度与窗口识别，支持中断失效规则正在执行的滑动
- 新增匹配运行诊断，支持采集与分享诊断记录，完善崩溃记录管理和日志导出
- 新增持久化触发统计，支持按应用筛选触发记录及查看规则组最近触发时间
- 新增应用规则分类标签、显示方式切换与本地规则组拖动排序，完善全局规则应用范围设置和状态说明
- 调整全局订阅字段：`matchAnyApp`、`matchSystemApp`、`matchLauncher` 和 `apps[].enable` 仅在规则组层级生效；子规则 `apps` 改为按应用覆盖页面与版本限制，不再控制应用启用范围
- 重做快照浏览、设置与分享流程，支持分组浏览和批量操作，截图改用 WebP 压缩以减少存储占用
- 支持通过特权服务安装更新并自动重启，提供安装前备份入口
- 新增外部调用设置页与 HTTP 规则管理接口，支持快照命令及本地、内存订阅的规则读写
- 优化服务控制与保活引导，新增透明悬浮窗保活开关、通知栏快捷方式引导和事件悬浮窗紧凑模式
- 新增 Windows 预览版，仅供电脑体验界面
- 适配 Android 17 网络权限，修复部分 Android 16 系统的截图兼容问题
- 修复订阅备份数据不一致、追加规则组时 `scopeKeys` 引用错误及「最近使用」漏记等问题

## 更新方式

- GKD - 设置 - 关于 - 检测更新
- 下列方式之一

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-06 | 17 分钟前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-06 | 33 分钟前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 40 分钟前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-06 | 1 小时前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `4-1.1.2` | 正式版 | 2026-11-06 | 2 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-06 | 2 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3101` | 正式版 | 2026-11-06 | 2 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | — | 提交 | 2026-11-06 | 3 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 3 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `hermes-0.23.0-runtime` | 正式版 | 2026-11-06 | 3 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-06 | 3 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.06-8596.4be79cd` | 正式版 | 2026-11-06 | 5 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 5 小时前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0` | 正式版 | 2026-11-06 | 6 小时前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 6 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-06 | 8 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.1` | 测试版 | 2026-11-06 | 9 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-06 | 9 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-06 | 10 小时前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.2.0` | 测试版 | 2026-11-06 | 10 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-11-06 | 12 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-06 | 12 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-05 | 13 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611052234` | 正式版 | 2026-11-05 | 14 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-05_22-33` | 正式版 | 2026-11-05 | 14 小时前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.8` | 正式版 | 2026-11-05 | 19 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `14-1.14` | 正式版 | 2026-11-05 | 21 小时前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5` | 正式版 | 2026-11-05 | 23 小时前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.74.0` | 正式版 | 2026-11-05 | 1 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 1 天前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-05 | 1 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.5` | 正式版 | 2026-11-05 | 1 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v40` | 正式版 | 2026-11-05 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.1` | 测试版 | 2026-11-05 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.2` | 正式版 | 2026-11-05 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-05 | 1 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-04 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta05` | 测试版 | 2026-11-04 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.3` | 正式版 | 2026-11-04 | 1 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 1 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 1 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.7-released` | 正式版 | 2026-11-04 | 2 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 2 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.1.1-beta15` | 测试版 | 2026-11-03 | 2 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 2 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 2 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-03 | 2 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.3-1` | 正式版 | 2026-11-03 | 2 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-03 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `73-12.40.0-prod.01` | 正式版 | 2026-11-03 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-03 | 3 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 3 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 3 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 3 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.324` | 正式版 | 2026-11-03 | 3 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.1` | 正式版 | 2026-11-03 | 3 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 测试版 | 2026-11-03 | 3 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-03 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.22.0` | 正式版 | 2026-11-02 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.0` | 正式版 | 2026-11-02 | 3 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 3 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.5` | 正式版 | 2026-11-02 | 4 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 4 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 4 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.1` | 正式版 | 2026-11-01 | 4 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 4 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 4 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `119-1.1.9` | 正式版 | 2026-11-01 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.4` | 测试版 | 2026-11-01 | 4 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 4 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 4 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 5 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 5 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 5 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 5 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 6 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 6 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 6 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 6 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.3` | 正式版 | 2026-10-30 | 6 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 6 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 7 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 7 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.5.0` | 正式版 | 2026-10-28 | 9 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 9 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `23-0.0.22` | 正式版 | 2026-10-28 | 9 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 10 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 10 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 10 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 10 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.8.0` | 正式版 | 2026-10-26 | 10 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 10 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 11 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 11 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 11 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 11 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 12 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 12 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 13 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 13 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 15 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.7` | 正式版 | 2026-10-22 | 15 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 15 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 17 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 19 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 21 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 21 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 22 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 22 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 23 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 24 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `android` | 正式版 | 2026-10-10 | 26 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 27 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 28 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 29 天前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.9.30.1` | 正式版 | 2026-09-30 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.8-release` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `V1.8.0` | 正式版 | 2026-09-19 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 1 个月前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20260914-1520` | 正式版 | 2026-09-14 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-09-14 | 1 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 1 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 1 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 2 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 2 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 2 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 2 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-08-03 | 3 个月前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 3 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 3 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 4 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 4 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [PlexPt/awesome-chatgpt-prompts-zh](https://github.com/PlexPt/awesome-chatgpt-prompts-zh) | — | 提交 | 2026-04-28 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 6 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 7 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 7 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 8 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 9 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 10 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 11 个月前 |
| [likeflyme/cloudbak](https://github.com/likeflyme/cloudbak) | — | 提交 | 2025-10-24 | 1 年前 |
| [xaoyaoo/PyWxDump](https://github.com/xaoyaoo/PyWxDump) | — | 提交 | 2025-10-20 | 1 年前 |
| [TonyJiangWJ/Ant-Forest](https://github.com/TonyJiangWJ/Ant-Forest) | `v1.5.5.4` | 正式版 | 2025-08-31 | 1 年前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.1` | 正式版 | 2025-08-03 | 1 年前 |
| [ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat) | `v2.16.1` | 正式版 | 2025-07-29 | 1 年前 |
| [Xposed-Modules-Repo/com.skyhand.sinahelper](https://github.com/Xposed-Modules-Repo/com.skyhand.sinahelper) | `331-2.5.1` | 正式版 | 2025-06-23 | 1 年前 |
| [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku) | `v13.6.0` | 正式版 | 2025-05-25 | 1 年前 |
| [Momo707577045/m3u8-downloader](https://github.com/Momo707577045/m3u8-downloader) | — | 提交 | 2025-04-22 | 1 年前 |
| [TonyJiangWJ/Unify-Sign](https://github.com/TonyJiangWJ/Unify-Sign) | `v2.4.2.2` | 正式版 | 2025-04-18 | 1 年前 |
| [cooderl/wewe-rss](https://github.com/cooderl/wewe-rss) | `release-20241215130232` | 正式版 | 2024-12-15 | 1 年前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v1.11.0` | 正式版 | 2024-09-30 | 2 年前 |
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