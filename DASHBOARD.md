# ⭐ Star 动态看板

> 生成时间：2026-12-06 14:58:27 UTC ｜ 共 230 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) `✅ 正式版` `v1.7.0`

发布时间：2026-12-06（35 分钟前）｜ [查看 Release](https://github.com/Mahmud0808/TeleDrive/releases/tag/v1.7.0)

## 新消息

**安卓电视**
TeleDrive 在 Android TV 和 Google TV 上运行，具有远程导航、可视焦点和遥控器按键上的播放器控制功能 (#158)。

**桌面应用程序**
- **自动备份：** 在后台备份，位于系统托盘中，可以从您的计算机启动。
- **鼠标选择：**单击、按住 Ctrl/Shift 键单击、拖动以选择并右键单击菜单。双击即可打开相册，并有一个文件夹菜单。
- **查看器：**放大图像，使用键盘快捷键并双击全屏。单击即可隐藏工具栏。

**在另一个应用程序中打开**
视频和音乐可以在另一个应用程序中播放，如果未下载，则可以从驱动器流式传输。

**快速滚动**
文件和图库有一个带有日期气泡的滚动条，并在重新加载时保持在原位（#45、#95）。

**驾驶图片**
从预设或您自己的图像中设置驱动器的图片。

**暂停备份文件夹**
自定义备份文件夹可以暂停而不删除它们（#78）。

## 改进

- 图库按照片和视频的拍摄时间进行标注和排序 (#133)
- .ts 和其他媒体文件作为视频或音频播放 (#164)
- 释放空间并在后台持续运行并发出通知（#166）
- 超出解码器报告限制的视频可以播放，并且播放器使用更少的内存
- 验证加密和分割上传，如果上传损坏，则保留本地文件
- 从该设备上传的文件在本地副本消失后仍然可以进行流式传输
- 当本地副本在应用程序外部删除时，预览版提供下载（#151）
- 在 Telegram 中重命名的驱动器仍然可以找到
- 当 Telegram 结束会话时，系统会要求您重新登录，而不是停留在连接状态
- 相册保留导航栏，设置页面保留宽屏幕上的栏杆

## 已修复

- 在 Android 上启动之前超过 2 GB 的下载失败，并且传输卡住可能会停止整个队列 (#165)
- 在删除数千个文件后，应用程序在同步过程中崩溃，并且在执行非常大的选择时崩溃

<details><summary>查看原文</summary>

## What's new

**Android TV**
TeleDrive runs on Android TV and Google TV, with remote navigation, visible focus and player controls on the remote's keys (#158).

**Desktop app**
- **Auto backup:** backs up in the background, sits in the system tray and can start with your computer.
- **Mouse selection:** click, Ctrl/Shift-click, drag to select and right-click menus. Albums open on double-click and have a folder menu.
- **Viewer:** zoom in images, use keyboard shortcuts and double-click for fullscreen. A click hides the toolbar.

**Open in another app**
Videos and music can be played in another app, streamed from the drive if they aren't downloaded.

**Fast scrolling**
Files and the Gallery have a scroller with a date bubble, and stay in place when they reload (#45, #95).

**Drive pictures**
Set a drive's picture from presets or your own image.

**Pause backup folders**
Custom backup folders can be paused without removing them (#78).

## Improved

- The Gallery is dated and sorted by when photos and videos were taken (#133)
- .ts and other media files play as video or audio (#164)
- Free up space keeps running in the background with a notification (#166)
- Videos above the decoder's reported limits play, and the player uses less memory
- Encrypted and split uploads are verified, and the local file is kept if an upload comes out damaged
- Files uploaded from this device can still stream after their local copy is gone
- The preview offers a download when the local copy was deleted outside the app (#151)
- Drives renamed in Telegram are still found
- You're asked to sign in again when Telegram ends the session, instead of staying on Connecting
- Albums keep the nav bar, and settings pages keep the rail on wide screens

## Fixed

- Downloads above 2 GB failed before starting on Android, and a stuck transfer could stop the whole queue (#165)
- The app crashed during sync after thousands of files were deleted, and on actions over very large sele

</details>

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `065971d`

发布时间：2026-12-06（1 分钟前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/065971d2004bfc7ed73c1a705ca65bf6e029f726)

*（原文，翻译暂不可用）*

Align South Korea square flag corner bars to 45-degree diagonals

---

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.23`

发布时间：2026-12-06（4 小时前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.23)

*（原文，翻译暂不可用）*

本版将全仓 SDK 基线推进至 `@deepseek-ai/dsh@0.2.3-alpha.4`（依次完成 `0.2.3-alpha.2`、`0.2.3-alpha.3` 与 `0.2.3-alpha.4` 的队列适配），采纳官方 `DocumentStyles` 客户端样式生命周期、React 19 与动态 `/client` 导出、`ToolRegistry` 根架构、`models/catalog` 命名空间、`ToolDefinition.environment` 远端执行声明与 `dsh-win-bash` 远端 POSIX 转发、官方 `sessionActivities` 会话岛胶囊、`directory.browser.dialog` 与 `conversation.chat.user-actions` 等扩展槽位，并正式下线独立包 `dsh-remote-web-ui`、将 Format 1 官方插件市场索引扩展至覆盖家族图标与版本化社区插件。四个卫星仓（皮肤中心、宠物、社区插件索引、预设中心）与主仓统一发布 `0.4.23`。

> **卫星仓与主仓同版本发布**：`@linxin666/dsh-client-ui-skin-center`、`@linxin666/dsh-pet`、`@linxin666/dsh-client-ui-community-plugins` 与 `@linxin666/dsh-client-ui-preset-center` 均已发布 `0.4.23`，聚合包对它们的依赖范围同步更新至 `^0.4.23`。其中皮肤中心新增静态资源弱 ETag 协商缓存（`dsh-skins#112`）、冷启动持久化皮肤重采（#2085）、`list-item-roots` 包装根适配与 `maid-atelier` 插件页阅读表面修复（`dsh-skins#113`）；社区插件索引为已发布条目补全精确 SemVer 版本以接入官方市场索引，并经多轮收录从 151 条扩展至 291 条；预设中心更新 `local-lite` 的 `ctx.tools.getAll()` 与 `applyPatch: false` 工具预算并补充远端环境说明；宠物插件完成 `0.2.3-alpha.2` 至 `0.2.3-alpha.4` 的路由、鉴权与客户端导入适配。

> **兼容性与升级前提**：本版将全部工作区包的 `dsh.engines.dsh` 与 `@deepseek-ai/dsh` peer 下限由 `>=0.2.3-alpha.2` 抬升至 `>=0.2.3-alpha.4`（Node 下限 `^24.22.3 || >=26.13.1`，浏览器依赖 React `^19.3.1`，Cordis 升至 `~4.2.0-alpha.3`）。`dsh-plugin-manager` 会在自动更新前执行与官方启动门禁一致的 semver 校验，低于 `0.2.3-alpha.4` 的宿主将被拦截（`host-too-low`），请先升级 `@deepseek-ai/dsh` 宿主版本再更新插件。已处于 `0.2.3-alpha.4` 的用户从 `0.4.22` 升级无需数据迁移：聚合行 id（`web-ui-*`）、设置 section id、`/api/*` 路径、请求头与既有本地持久化键全部保持不变。独立包 `@linxin666/dsh-remote-web-ui` 已从本仓移除，浏览器配对与审批改由官方 `@deepseek-ai/dsh-client-remote-connection` 承接，公网与局域网隧道中继及 iOS 通道由 `@linxin666/dsh-remote-bridge` 承接；`@linxin666/dsh-web-all` 仍保留 `remote-web-ui` tombstone 子路径与 `retiredPlugins` 静默 no-op 登记以保护老 profile。直接执行 `dsh web` 不运行任何迁移器（旧名 `@linxin666/dsh-web-ui-all` 到 `@linxin666/dsh-web-all` 的迁移只在 `plugin-manager` 更新任务中执行；若旧 profile 绕过更新任务，请手动把 profile 中 `@linxin666/dsh-web-ui-all` 替换为 `@linxin666/dsh-web-all` 或重装 `@linxin666/dsh-web-all`）。

> **退回旧版时的注意事项**：停留在 `0.2.3-alpha.2`（或 `0.2.2-rc.x`）宿主的环境中请保持或回退至兼

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `8fdfcd7`

发布时间：2026-12-06（5 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/8fdfcd7f73acf0984f17790c4b06957631c442d1)

同步引擎

---

### [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) `✅ 正式版` `v3.1.1`

发布时间：2026-12-06（5 小时前）｜ [查看 Release](https://github.com/soranerai/vpnhide_next/releases/tag/v3.1.1)

### 已修复
- 修复 ConnectivityService 包含不可用平台类型的设备上的网络回调处理。
- 防止过时的 VPN 路径规则在 SUSFS LKM Guard 中累积，并避免启动重复的 VPNHide 守护进程。

<details><summary>查看原文</summary>

### Fixed
- Fix network callback handling on devices whose ConnectivityService contains unavailable platform types.
- Prevent stale VPN path rules from accumulating in SUSFS LKM Guard and avoid starting duplicate VPNHide daemons.

</details>

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `82-12.49.0-prod.01`

发布时间：2026-12-06（5 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/82-12.49.0-prod.01)

*（原文，翻译暂不可用）*

- 适配 X 12.49.0-prod.01。<br>
  Supports X 12.49.0-prod.01.
- 修复首次从浏览历史打开帖子时，侧栏仍遮住详情的问题。<br>
  Fixed the sidebar covering post details on the first open from Browsing History.
- 恢复全屏播放器中由 XTQ 接管的「下载视频」入口。<br>
  Restored the XTQ Download Video action in the full-screen player.

你的 Star 是我持续适配和更新 XTQ 的最大动力。每一颗 Star 都是对我的鼓励！<br>
Your Star is my biggest motivation to keep XTQ compatible and up to date. Every Star is meaningful encouragement!

https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.3.0-build.7`

发布时间：2026-12-06（6 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.3.0-build.7)

*（原文，翻译暂不可用）*

## 2.3.0 — Desktop build 7

### Features

- Quick Panel search suggestions now appear in a separate flyout, keeping your history list clear while making it easier to choose filters with the keyboard; suggestions stay current as matching tags and devices change. (#2729)

<details>
<summary>中文变更日志</summary>

### 新功能

- 快捷面板的搜索建议现在会显示在独立浮窗中，不再挤占历史记录列表；你可以使用键盘快速选择筛选条件，匹配的标签和设备变化后建议也会及时更新。（#2729）

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/7767747a4ea989081cc0a2cd1675dec5d6e82a49

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.3.0-build.6` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `7767747a4ea989081cc0a2cd1675dec5d6e82a49`.
Locked CLI manifest SHA-256: `c39a032f83ed72f0c3e67b93000d385d2f89aa40e0bf6fbb4f4bd22463f998f7`.

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `6cb6085`

发布时间：2026-12-06（8 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/6cb6085bb59a76b1c415c5b769956369071f921b)

perf: 移除某些过滤词

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `9d5119d`

发布时间：2026-12-06（3 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/9d5119d03a0a86d167cddc80c68f4f277b455af8)

收录 TangGee 的 XYUtil 在线工具箱与 AI Agent 图解指南

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `1beabce`

发布时间：2026-12-06（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/1beabce7326c6c3ed0d09307432b4e122249c20a)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [SagerNet/sing-box](https://github.com/SagerNet/sing-box) `🧪 测试版` `v1.15.0-alpha.17`

发布时间：2026-12-06（9 小时前）｜ [查看 Release](https://github.com/SagerNet/sing-box/releases/tag/v1.15.0-alpha.17)

*（原文，翻译暂不可用）*

## :memo: Release Notes

* Update tailscale to v1.106.3
* Fixes and improvements

---

### [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) `📝 提交` `b53e5fb`

发布时间：2026-12-06（7 小时前）｜ [查看提交](https://github.com/bbstom/TelegramGroup/commit/b53e5fbf123e48659ebf5764f2441414f1628c5d)

*（原文，翻译暂不可用）*

Update README.md

---

### [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) `🧪 测试版` `draft`

发布时间：2026-12-06（4 小时前）｜ [查看 Release](https://github.com/hiddify/hiddify-app/releases/tag/draft)

*（原文，翻译暂不可用）*

## Downloads

**Download based on your OS:**

**بر اساس سیستم عامل خود دانلود کنید:**

OS
Download
Downloads
VirusTotal

Windows

Android

Linux & macOS
auto installer

```
bash <(curl -fsSL https://github.com/hiddify/hiddify-app/releases/download/draft/install.sh)
```

macOS (v12+)

iOS

-

Linux x64

Linux ARM64

**List of all changes:** ChangeLog

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `96f1da8`

发布时间：2026-12-06（1 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/96f1da8a376ab12a114175aafa93307e335ed118)

*（原文，翻译暂不可用）*

20261206

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.06.2-release`

发布时间：2026-12-06（8 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.06.2-release)

*（原文，翻译暂不可用）*

### 更新内容

- feat: 为更新通知与下载弹窗添加 Markdown 渲染支持 (822b08d)
- docs: v2026.12.06.2-release 更新日志与变更说明 (53fc690)

**完整变更**: v2026.12.06.1-release...v2026.12.06.2-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.6-8825.ga9947d0`

发布时间：2026-12-06（2 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.6-8825.ga9947d0)

*（原文，翻译暂不可用）*

Source commit: a9947d07c83ab82515a466383c25fcf844d4bca2

Changes since v2026.12.6-8824.g1f038fe:
- a9947d0 fix: read galleries from the public API (#24150)

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-06 | 1 分钟前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.0` | 正式版 | 2026-12-06 | 35 分钟前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-06 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.6-8825.ga9947d0` | 正式版 | 2026-12-06 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-06 | 2 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.1` | 测试版 | 2026-12-06 | 3 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-06 | 3 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 4 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.23` | 正式版 | 2026-12-06 | 4 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 5 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-06 | 5 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 5 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.3.0-build.7` | 测试版 | 2026-12-06 | 6 小时前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 7 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.06.2-release` | 正式版 | 2026-12-06 | 8 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-06 | 8 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 9 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 10 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-06 | 11 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.70.1` | 正式版 | 2026-12-06 | 11 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.9` | 测试版 | 2026-12-06 | 12 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-06 | 14 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.10.2` | 正式版 | 2026-12-05 | 15 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-05 | 15 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612052234` | 正式版 | 2026-12-05 | 16 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-05_22-33` | 正式版 | 2026-12-05 | 16 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.5` | 正式版 | 2026-12-05 | 16 小时前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.6` | 正式版 | 2026-12-05 | 19 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-05 | 21 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-05 | 22 小时前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 23 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.39` | 正式版 | 2026-12-05 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.14` | 正式版 | 2026-12-05 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261205.47494664280.1.gbb3209f684b1` | 测试版 | 2026-12-05 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 1 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 1 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.4.6.10` | 正式版 | 2026-12-05 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 1 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 1 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 1 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 1 天前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.11.2` | 正式版 | 2026-12-04 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 2 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2002` | 测试版 | 2026-12-04 | 2 天前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.7` | 正式版 | 2026-12-04 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 2 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-04 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 2 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 2 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 3 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 3 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 3 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 3 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 3 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 4 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 4 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 4 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 4 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 4 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 4 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 4 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 4 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 4 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 4 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 5 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 5 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 5 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 5 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 5 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 5 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 6 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 6 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 6 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 6 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 6 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 8 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 8 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 9 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 9 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 9 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 9 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 9 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 9 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 10 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 10 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 10 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 10 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 10 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 10 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 11 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 11 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 11 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 11 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 12 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 12 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 13 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 13 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 14 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 15 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 15 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 15 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 17 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 18 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 18 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 21 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 21 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 22 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 23 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 24 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 24 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 24 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 25 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 26 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 26 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 27 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 27 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 27 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 27 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 28 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 28 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 29 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 1 个月前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 1 个月前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 个月前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 1 个月前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 个月前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 个月前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 个月前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 1 个月前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 1 个月前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 1 个月前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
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
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 3 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 4 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 4 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 5 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 5 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 5 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 6 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 6 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 10 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 10 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 11 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 12 个月前 |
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