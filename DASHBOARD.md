# ⭐ Star 动态看板

> 生成时间：2026-11-25 11:56:59 UTC ｜ 共 225 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（19）

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.487`

发布时间：2026-11-25（38 分钟前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.487)

## 路由器更新

- 修复 Mihomo 内核模式下的路由测试、穿透检测与网站测速分流归属识别，并补充残留 `inet mihomo` nftables 表清理逻辑（#996）。
- 去重订阅节点中相同的节点 DNS 解析器，避免刷新订阅未变更节点 DNS 时误触发重启提示，并在重启原因中细化节点解析器变更来源。
- 代理设置中的「节点评分」阈值滑块改用分数（`分`）显示，不再显示为百分比。
- 对齐总览页「节点评分」卡片中订阅汇总行与展开子节点行的指标列。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `324ef6b9`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `6cf0a36`

发布时间：2026-11-25（8 分钟前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/6cf0a369b92355a931e3f73b7ec31e40fcec7b9e)

*（原文，翻译暂不可用）*

Update BaiBianXiaoYing with golden stars below (B1)

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `7e701d8`

发布时间：2026-11-25（3 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/7e701d80416dfaedea03660d0891fcce7a043cba)

同步引擎

---

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `✅ 正式版` `server-fb622a8`

发布时间：2026-11-25（5 小时前）｜ [查看 Release](https://github.com/yt1988/who-are-you/releases/tag/server-fb622a8)

*（原文，翻译暂不可用）*

The probe (probe/) at fb622a88e4b04b584bbb6ccdb940b89307f79baa, linux/amd64. Needs the libpcap runtime library (Debian 13 / Ubuntu 24.04: libpcap0.8t64). Install: see AGENTS.md, "The probe, from nothing".

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `79-12.46.1-prod.01`

发布时间：2026-11-25（6 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/79-12.46.1-prod.01)

*（原文，翻译暂不可用）*

适配 X 12.46.1-prod.01。<br>
Supports X 12.46.1-prod.01.

修复部分帖子没有自动翻译，以及首页译文进入帖子详情后消失的问题。<br>
Fixed missing automatic translations on some posts and translations disappearing when opening a post from Home.

如果 XTQ 对你有帮助，欢迎在 GitHub 留下一颗 Star。你们的支持是我坚持更新 XTQ 的最大动力。<br>
If XTQ has been helpful, a Star on GitHub is always welcome. Your support is my biggest motivation to keep updating XTQ.

https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-25（4 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `✅ 正式版` `v1.6.8`

发布时间：2026-11-25（3 小时前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.8)

## 简体中文

1.6.8 新增临时允许和常用权限，设置守护新增恢复次数上限、恢复延迟和离开应用后再恢复，并支持 Android 13 和 14。可从 1.6.7 或 1.6.8 测试版直接覆盖安装升级。

### 新增

- 新增临时允许。将单项权限改为“允许”时，可在确认框勾选“临时允许”。离开应用或锁屏约 15 秒后，权限恢复为原模式。应用详情标出临时允许的权限，可选择“立即收回”。
- 新增常用权限（#28）。在“按权限”列表或应用详情中长按权限，可设为常用。常用权限排在最前，并包含在备份中。
- 设置守护新增“恢复次数上限”，每条规则还可设置恢复延迟和“离开应用后再恢复”（#32）。
- “按权限”和模板的权限选单列出 MIUI、澎湃 OS 的私有权限（#29）。
- 有新版本时，应用内通知列出新版本，可打开 GitHub 发布页或忽略。设置页“关于 AppOpsNext”的版本号旁显示黄点。
- 支持 Android 13 和 14（#34）。这两个版本的测试样本较少。

### 改进

- 设置守护页调整：“受守护的设置”移到最前，规则的选项集中在各自的设置面板中，“最近的改动”先显示结果。
- 权限页的应用行改为应用名加一行状态。在权限页点应用可打开应用详情。
- 设置页的“实验性功能”改名为“高级功能”。
- 全应用的下拉菜单统一样式。
- 改进了部分 UI 设计。

### 修复

- 修复在 AppOpsNext 中修改受守护的设置时，写入耗时较长可能被设置守护改回的问题。
- 修复切换应用语言后，应用列表仍显示旧语言应用名的问题。

<details><summary>查看原文</summary>

## English

1.6.8 adds temporary allowances and frequently used permissions. Setting guard gets a restore limit, a restore delay and restoring after you leave the app. Android 13 and 14 are now supported. You can install it over 1.6.7 or a 1.6.8 beta.

### New

- Added temporary allowances. When you change a single operation to Allow, select Allow temporarily in the confirmation. About 15 seconds after you leave the app or lock the screen, AppOpsNext restores the previous mode. App details show the temporary allowance, with Revoke now to end it early.
- Added frequently used permissions (#28). In By permission or in app details, long-press a permission to add it. Frequently used permissions come first, and backups include them.
- Setting guard has a Restore limit. Each rule can also have a restore delay and Restore after leaving the app (#32).
- By permission and the template permission picker list MIUI and HyperOS private permissions (#29).
- When a new version is available, the in-app notifications list it. You can open the GitHub release page or ignore it. A yellow dot shows next to the version in About AppOpsNext in Settings.
- Added support for Android 13 and 14 (#34). These versions have had less testing.

### Improved

- The Setting guard page shows Guarded settings first, and each rule keeps its options in its own panel. Recent changes shows the outcome first.
- On a permission page, each app row shows the app name and one status line. Tap an app to open its details.
- Experimental features in Settings is now Advanced features.
- All drop-down menus have one style.
- Improved parts of the UI design.

### Fixed

- Fixed Setting guard sometimes restoring a guarded setting that you had just changed in AppOpsNext. This happened when the write took a long time.
- Fixed the app list showing app names in the old language after you changed the app language.

SHA-256 (AppOpsNext-v1.6.8.apk): `038643841ac63695fa86e408bd9013bd93453a96a2b6af29ee1c969bc5eb5f71`

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-25（6 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.9`

发布时间：2026-11-25（2 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.9)

*（原文，翻译暂不可用）*

## 2.0.0 — Desktop build 9

Build 8 fixes copying files from macOS Finder so copied files, including multiple selections and long paths, appear in history and sync reliably. It also prevents file copies from reporting errors on external clipboard channels that do not support files. All paired devices must use v2.

**Source**: https://github.com/UniClipboard/UniClipboard/commit/58303fae954cf48e16d99099c4dd9b224c2b8c18

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## CLI Downloads

Standalone CLI: `cli/v2.0.0-build.8`. Desktop already includes its own private CLI and service.

These downloads are npm platform packages. Install through npm to use the launcher.

```sh
npm install -g @uniclipboard/cli@2.0.0-build.8
```

| Platform | Architecture | Download |
| --- | --- | --- |
| macOS | x86_64 | uniclipboard-cli-darwin-x64-2.0.0-build.8.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.8.tgz |
| Linux | x86_64 | uniclipboard-cli-linux-x64-2.0.0-build.8.tgz |
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2.0.0-build.8.tgz |
| Windows | x86_64 | uniclipboard-cli-win32-x64-2.0.0-build.8.tgz |
| Windows | ARM64 | uniclipboard-cli-win32-arm64-2.0.0-build.8.tgz |

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `58303fae954cf48e16d99099c4dd9b224c2b8c18`.
Locked CLI manifest SHA-256: `44db21a789b08b0a9cb43b374166a413b5f81a07b271f55bfbba6b005dd4f5e9`.

---

### [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) `✅ 正式版` `1.0.12`

发布时间：2026-11-25（7 分钟前）｜ [查看 Release](https://github.com/joeytoday/obsidian-canvas-enhance/releases/tag/1.0.12)

*（原文，翻译暂不可用）*

## English

- Added built-in gradients, card borders, and shadows in nested style menus, with appearance controls in settings and no CSS editing required.
- Added separate header and footer controls for text cards, with multiline text and global font sizes defaulting to 16px. The Markdown body stays unchanged, with support for copying, undo, auto-height, overview mode, and image export.
- Added **Keep zoom and position** for mind maps. Creating, editing, navigating to, or deleting nodes preserves the current view, shifting it only when a node would otherwise be off-screen.

## 简体中文

- 内置渐变、卡片边框和阴影，样式选项归入二级菜单；可直接在设置中调整外观，无需编写 CSS。
- 文本卡片新增独立的页眉、页脚入口，支持多行文字和全局字号设置，默认 16px；正文保持不变，兼容复制、撤销、自动高度、概览和图片导出。
- 新增「保持缩放和位置」选项，创建、编辑、导航或删除思维导图节点时保留当前视角，仅在节点超出可见区域时轻微平移。

---

### [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) `🧪 测试版` `v1.9.8-beta.1`

发布时间：2026-11-25（3 小时前）｜ [查看 Release](https://github.com/black-ant/Ant-Browser/releases/tag/v1.9.8-beta.1)

*（无更新说明）*

---

### [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) `✅ 正式版` `3.0.4`

发布时间：2026-11-25（5 小时前）｜ [查看 Release](https://github.com/Ajaxc/WeChatList/releases/tag/3.0.4)

"文章列表中标题列样式调整，让表格标题显示更协调",
"增加文章列表中标题列自定义隐藏列功能",
"增加公众号列表中标题列自定义隐藏列功能",
"增加下载文章图片时并行下载，提高下载速度",
"修复删除勾选文章时无法跨页删除的问题",
"公众号列表中的删除功能切换到右键菜单中",
"优化常见问题中问题描述的清晰度"

---

### [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) `✅ 正式版` `v1.20.1`

发布时间：2026-11-25（4 小时前）｜ [查看 Release](https://github.com/appshubcc/Bettbox/releases/tag/v1.20.1)

- 全面回退Flutter框架至3.47.9并锁定部分版本，以解决3.50.x版本的部分瑕疵与Linux稳定性退化问题
- 优化大体积配置文件的加载与检索性能，支持直接加载和基于快照的状态比对，增强Rust侧文本缓冲与搜索体验，减少大文件打开与查找时的内存占用和卡顿
- 优化覆写脚本与托管模式加载性能，配置解析改为直接在QuickJS内部完成，二次启动速度与效率提升数倍
- 优化站点图标解码，更改为基于Flutter自身引擎原生解码，降低耗时与内存峰值
- 完整梳理Geosite集合关系与自动规则匹配，相同IP/Site标签只显示一次
- 解耦内核日志推送，桌面端特殊高并发日志场景下也不再阻塞内核进程
- 增强局域网代理检查，Windows端开启局域网访问时引导添加仅限本地子网的防火墙放行规则，Android17主动提示本地网络权限
- 恢复Dart端订阅下载流程并清理无用直连下载逻辑
- 同步上游 Mihomo 内核最新提交（包含 Gost Relay/WebSocket、Shadowsocks 与 XHTTP 相关改进）
- 关于页面版本新增非标准内核裁剪特性的Tag提示
# Bettbox 正式版本发布

---

---
---

| **OS/ 系统** | **Requirements / 版本要求** | **Direct Links / 点击直链下载** |
|:---:|:---|:---|
| | macOS 12.0+ | |
| | Android 8.0+
*(Compatible with Android TV)* | 
|
| | Windows 8.1+
*(Compatible for Older CPU)* | 
|
| | Linux Kernel 5.4+
*(Compatible for Older CPU)* | 
|
---

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `187a027`

发布时间：2026-11-25（34 分钟前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/187a027688fcc2d888e2fb096b4177bc86f24f96)

*（原文，翻译暂不可用）*

收录 2 项：AI Img2Img（主版面）、TheoremOS（程序员版面）

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `a3431d6`

发布时间：2026-11-25（3 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/a3431d62b02c1ae05268da3312b5f2040c3d72ee)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) `✅ 正式版` `v1.0.1`

发布时间：2026-11-25（4 小时前）｜ [查看 Release](https://github.com/TauricResearch/TradingAgents/releases/tag/v1.0.1)

*（原文，翻译暂不可用）*

### Fixed

- Plan mode: the PDF report shows the question you asked, with what you added while planning, instead of "Carry out the plan".
- Reports: the report starts with the answer; progress notes written along the way are left out.
- Price history: a one-year window that spans February 29 is no longer refused.
- Correlation: returns over only three shared dates are refused instead of reported as a perfect +1 or -1; four dates are the minimum.
- API keys: saving a key confirms it by the provider's name ("Stored the Tauric API key").

### Added

- Price history: two-, three- and five-year windows in one request.

### Updated

- Runtime: Bun 1.4.5, with its security fixes.

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.25.1-release`

发布时间：2026-11-25（1 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.25.1-release)

*（无更新说明）*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.25-8756.gaadab7e`

发布时间：2026-11-25（22 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.25-8756.gaadab7e)

*（原文，翻译暂不可用）*

Source commit: aadab7e272e35a568ae5d31a689c971f9e266531

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `dae54c1`

发布时间：2026-11-25（4 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/dae54c1b2bcd3506c50a2e32f74dc3bac75197bb)

*（原文，翻译暂不可用）*

chore: update embyserver latest version

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.12` | 正式版 | 2026-11-25 | 7 分钟前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-25 | 8 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.25-8756.gaadab7e` | 正式版 | 2026-11-25 | 22 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-25 | 34 分钟前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.487` | 正式版 | 2026-11-25 | 38 分钟前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.25.1-release` | 正式版 | 2026-11-25 | 1 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.9` | 测试版 | 2026-11-25 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-25 | 3 小时前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 3 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 3 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-25 | 3 小时前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 4 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-25 | 4 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-25 | 4 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.1` | 正式版 | 2026-11-25 | 4 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 5 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.4` | 正式版 | 2026-11-25 | 5 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 6 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-25 | 6 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.2` | 正式版 | 2026-11-25 | 10 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.17` | 正式版 | 2026-11-25 | 10 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-25 | 11 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-25 | 11 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-24 | 12 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611242234` | 正式版 | 2026-11-24 | 13 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.11.0` | 正式版 | 2026-11-24 | 16 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.16.0` | 正式版 | 2026-11-24 | 19 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-24 | 21 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 22 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `23-1.23` | 正式版 | 2026-11-24 | 23 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v58` | 正式版 | 2026-11-24 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 1 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0` | 正式版 | 2026-11-24 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.6` | 正式版 | 2026-11-24 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-24 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.31` | 正式版 | 2026-11-24 | 1 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-23 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 1 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 2 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-rs.1` | 测试版 | 2026-11-23 | 2 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-23 | 2 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.1` | 测试版 | 2026-11-23 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-23_06-13` | 正式版 | 2026-11-23 | 2 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 2 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.0` | 正式版 | 2026-11-22 | 2 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 2 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 2 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 3 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 3 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 3 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 4 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 4 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 4 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 4 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 4 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 5 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 5 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 5 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 5 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 5 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 5 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 5 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 5 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 5 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 5 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 6 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 6 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 7 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 7 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 7 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 7 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 7 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 7 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 8 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 8 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 8 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 8 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 8 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 9 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 10 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 10 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 10 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 10 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 10 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 11 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 12 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 12 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 12 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 12 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 13 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 13 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 13 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 13 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 13 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 14 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 14 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 14 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 15 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 15 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 15 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 16 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 16 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 16 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 16 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 17 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 17 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 17 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 18 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 18 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 19 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 20 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 21 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 22 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 22 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 22 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 22 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 23 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 23 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 24 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 24 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 26 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 26 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 29 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 1 个月前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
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
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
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