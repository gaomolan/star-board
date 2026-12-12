# ⭐ Star 动态看板

> 生成时间：2026-12-12 04:54:43 UTC ｜ 共 228 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（22）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `🧪 测试版` `v0.13.0-rc.1`

发布时间：2026-12-12（3 小时前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.13.0-rc.1)

*（原文，翻译暂不可用）*

### Features

- Arke runs on Linux, as a preview in release candidates: X11 and Wayland, a tarball that installs per user with install.sh and updates itself, and .deb, .rpm and Arch packages
- Linux: the background service for whole-computer search (Settings › Search › Live updates) comes to Linux: it follows each local disk as a whole from boot on, btrfs subvolumes included, so changes made while Arke is closed are found as soon as it opens, without walking the disk again; each user hears only of folders they can open. On NixOS, the module of Arke's flake turns it on (programs.arke.searchService)

### Fixes

- A new or restored window no longer opens exactly on top of an open one: it steps down and to the right
- On a first run started on a folder, the welcome page opens in a tab beside the folder instead of replacing it
- Files without an extension are previewed by their content: pictures, PDFs, videos, sound, scripts and text
- Photo thumbnails appear sooner: they are made from the photo's built-in preview, and on hard disks large ones show that preview while the photo is read
- Building the search index on a hard disk is faster (about a third less time on a large folder tree)
- Deleting to a Recycle Bin that holds many items no longer stays on "Preparing..." while the bin is counted
- Linux: the Permissions column shows each item's permissions as `ls -l` writes them (rwxr-xr-x) and sorts by them; the packages tell software centers about Arke (AppStream), and an Arke installed with Nix leaves its updates to Nix
- Linux: Arke's .deb, .rpm and Arch packages get updates through their package manager from Arke's own signed repositories (`install.sh --package` sets one up), and Settings › Updates says how to add them where they're missing; Arke has an official Nix flake; a problem report says where Arke was installed from; links in Arke (release notes, source code, reporting a problem) open in the browser
- Linux: whole-computer search keeps following changes on disks

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.88.0`

发布时间：2026-12-12（31 分钟前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.88.0)

*（原文，翻译暂不可用）*

Win顺 0.88.0 支持在 Arke 文件列表中直接打字搜索，新增俄语界面。插件窗口可以收起到标题栏，也能把常用操作放到标题栏或绑定快捷键。

## 下载 · Downloads

- **WinShun-0.88.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.88.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.88.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror for mainland China.

本次更新 17 个官方可选插件，沿用原有权限。关闭自动更新时，可在设置 → 插件 → 插件库刷新后手动更新。

This release updates 17 optional plugins with no new permissions. If automatic updates are off, refresh the library in Settings → Plugins.

## 新功能 · What's new

- **在 Arke 里直接打字搜索**（#666）。到设置 → 系统整合 → 文件管理器打开此项，默认关闭。在文件列表输入字母或数字即可搜索当前分栏的文件夹。按 Ctrl+Enter 回到原窗口定位文件。重命名、侧栏和地址栏仍由 Arke 处理。已在 Arke 0.12.3 验证。

  **Type to search in Arke** (#666). Enable it under Settings → Integration → File managers. Start typing in a file list to search the active pane’s folder. Ctrl+Enter reveals the result in the original window. Renaming, the sidebar and the address bar stay with Arke.

- **新增俄语界面**（#659）。在设置 → 外观 → 语言选择 Русский，主界面立即切换。截图与录屏、鼠标手势编辑器、图片文字搜索、开发工具和模型预览也有俄语界面。缺少俄语的插件文案优先显示英文。

  **Russian interface** (#659). Choose Русский under Settings → Appearance → Language. Russian is also available in Screenshot and recording, the Mouse gestures editor, Image text search, Developer tools and Model preview. Plugin text falls back to English when Russian is unavailable.

- **插件窗口可折叠**（#653）。支持此功能的插件可以收起到标题栏，把常用操作放在标题栏上，也能提供键盘快捷键

---

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-12-11（11 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

*（原文，翻译暂不可用）*

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-f3e5eff0d65b
Commit: f3e5eff0d65bd51bed2f3d531ce0f7fddc437470

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.513`

发布时间：2026-12-12（2 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.513)

## 路由器更新

- 订阅刷新与多 WAN 测速稳定性改进：
  - 串行化单条订阅的手动、定时与保存后刷新，丢弃已过期的旧请求回写，避免并发刷新覆盖最新节点或流量信息；
  - 修改多 WAN 定时计划后即时重算下次执行时间，并发手动测速改为顺序排队并支持在右上角实时反馈排队、测速中、已跳过与已取消状态；
  - 主备故障切换与多 WAN 切网时自动失效旧延迟缓存，选定超过 30 秒未复测的备用节点组前强制现网复测，降低切换到已失效节点的概率。
- 更新随包 MetaCubeX Geo 快照至 `c23902cd`（2039 项 GeoSite / 260 项 GeoIP，同步三语分类说明），内置 `sing-box 1.14.4-openbox-69` 与 `mihomo v1.19.34-openbox.30` 双内核，附 `x64` / `arm64` Docker 离线镜像包。

## 客户端更新（0.1.513）

- 故障转移与选节点时序修复：切换至超过 30 秒未复测的备用节点组及主节点恢复前强制执行现网复测，在内核切换与订阅刷新期间隔离过期测速轮次，减少切向失效节点与反复回切。
- 内核与协议兼容性同步：同步 `sing-box 1.14.4-openbox-69` 客户端内核与 MetaCubeX Geo 快照 `c23902cd`，支持 `snell` / `mieru` 协议、动态 ECH 回退、关闭 IPv6 时节点域名解析回退 `prefer_ipv4` 与 SNI 尾部 `:端口` 自动清洗，提升订阅解析与节点兼容性。
- 更新与交互体验优化：应用内检查更新取消手动渠道选择，改为自动探测 GitHub 直连并按需回退加速镜像；支持同步路由器全局图标库并优化策略延迟测速范围。
- 随包提供客户端内核侧源码包 `open-box-client-0.1.513-kernel-side-source.tar.gz`。

### 客户端下载

- Android · 0.1.513
- Linux amd64 · 0.1.513
- macOS arm64 · 0.1.513
- Windows x64 · 0.1.513

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `768776b`

发布时间：2026-12-12（1 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/768776bb5f8971a2e38661ce9e01debd3198b2d6)

*（原文，翻译暂不可用）*

Keep the docs entries together in the README directory table

---

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.25`

发布时间：2026-12-11（10 小时前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.25)

# 0.4.25

2026-12-12

本次发布把插件套装升级到 DSH `0.3.0-alpha.1`，接入新的执行宿主与会话活动面板，并修复 SSH 元数据读取和会话自动归档的问题。四个卫星仓与本版同号发布。

> **升级前** 请先将 DSH 升级到 `0.3.0-alpha.1`。低于该版本的宿主会在插件自动更新时被拦截。工作区要求 Node `^24.22.3 || >=26.13.1` 与 Cordis `~4.2.0-alpha.4`。
>
> 从 `0.4.24` 升级不需要迁移数据。聚合行 id、设置 section id、接口路径、请求头和已有本地存储键保持不变，直接运行 `dsh web` 不会启动迁移器。
>
> **回退** 返回 `0.4.24` 时请同时使用该版本声明的 DSH 版本；本地数据无需清理，但 `0.3.0-alpha.1` 宿主不保证能加载旧版。

## 体验优化

- 任务看板、代理和 SSH 的活动会出现在 DSH 0.3 的会话活动面板，显示当前任务标题或连接别名，名称变化后同步刷新。
- 工具声明使用 DSH 0.3 的执行宿主，本机与远端操作会使用明确声明的宿主，宿主不可用时直接报错。

## 问题修复

- 未配置系统钥匙串的 Linux 主机仍可查看 SSH 主机、服务、密钥清单和集群目标；需要凭据的操作会明确提示需要可用的 Secret Service，配置文件不会被改写。
- 已固定并恢复的会话不会再被自动归档，固定状态会保留；无法读取固定集合时自动归档会暂停。

## 其他变更

- 四个卫星仓与主仓同版发布 `0.4.25`；皮肤中心、宠物、社区插件索引和预设中心同步适配 DSH 0.3。

<details><summary>查看原文</summary>

<details>
<summary>English</summary>

This release moves the plugin suite to DSH `0.3.0-alpha.1`, adopts the new execution hosts and session activity panel, and fixes SSH metadata reads and automatic session archiving. All four satellite repositories ship as `0.4.25`.

> **Before upgrading** Upgrade DSH to `0.3.0-alpha.1` first. Older hosts are blocked when the plugin updater runs. The workspace requires Node `^24.22.3 || >=26.13.1` and Cordis `~4.2.0-alpha.4`.
>
> Upgrading from `0.4.24` needs no data migration. Aggregate row IDs, settings section IDs, API paths, request headers and existing local storage keys stay unchanged, and running `dsh web` directly starts no migrator.
>
> **Rolling back** Return to `0.4.24` with the DSH version it declares. Local data needs no cleanup, but a `0.3.0-alpha.1` host is not guaranteed to load the older release.

## Improvements

- Task board, agent and SSH activity appears in the DSH 0.3 session activity panel with the current task title or connection alias, refreshing when the name changes.
- Tool declarations use DSH 0.3 execution hosts, so local and remote operations use the declared host and fail explicitly when that host is unavailable.

## Bug fixes

- Linux hosts without a system keychain can still list SSH hosts, services, managed keys and cluster targets. Credential operations explain that a working Secret Service is required, and the configuration file is not rewritten.
- Pinned sessions that were restored are no longer archived automatically, and the pin remains. Automatic archiving pauses when the pinned set cannot be read.

## Other changes

- All four satellite repositories ship `0.4.25` with the main repository; Skin Center, Pet, Community Plugins Index and Preset Center adopt DSH 0.3.

</details>

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `loop-v0.2.9`

发布时间：2026-12-12（1 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/loop-v0.2.9)

*（原文，翻译暂不可用）*

## What's new in Impeccable Loop 0.2.9

- **No more background Keychain prompts:** Loop no longer triggers repeated macOS Keychain prompts while checking agent status or refreshing switches in the background.
- **Crash fix and stability:** Fixed a file-descriptor leak that could crash Loop after a few hours, stopped attachment retries from hammering the network on missing images, and guarded pipe creation so Loop never crashes if resources run low.
- **Instant, honest startup:** Loop opens directly onto your last known shelf and updates it in place once the server answers, with no brief "All clear" flash, disappearance, or jump while starting up.
- **Faster wakes and honest agent status:** Mid-turn wakes now reach Claude Code and Codex sessions immediately; busy agents show accurately across your Macs with active dots in the Send bar; agent marks no longer default unknown tools to Claude; and waiting lines distinguish busy or unreached agents instead of showing typing dots.
- **Better rich cards, walkthroughs, and replies:** Wide split-canvas layout for tall rich cards, video-first walkthrough cards with chapters in a side pane and on the scrubber, unread reply notices on resting tiles and tucked pills, docked bottom chat row, inline option details, and full-screen external links that bring your browser to the front.

> **One-time macOS Keychain prompt after updating:** Until our Apple Developer ID is approved, expect one macOS Keychain prompt the first time Loop 0.2.9 opens after updating. Click **Always Allow** to keep Loop signed in.

**SHA-256 (`impeccable-loop-0.2.9.zip`):** `101467c2d0ab4d711a3f91f069a7834afcd2fca1e626cbbbdebba794cacebf40`

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `7ea6cb7`

发布时间：2026-12-12（2 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9)

同步引擎

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `✅ 正式版` `v1.7.1`

发布时间：2026-12-11（9 小时前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.7.1)

## 简体中文

AppOpsNext 1.7.1 主要改善应用权限管理与历史记录的浏览体验，并进一步提升应用的稳定性与安全性。

### 新增

- **相关权限筛选**：应用详情页支持在 “全部权限” 与 “相关权限” 之间切换，隐藏与当前应用无关的权限项目，并自动记住筛选偏好。
- **每日访问详情**：在权限历史热力图上长按滑动，即可查看每日访问次数。支持展开当天的完整访问记录，并快速跳转至对应应用。

### 改进

- 优化权限历史热力图布局，固定展示最近 21 周，无需横向滚动。
- 优化热力图颜色映射，使无访问记录与低频访问的日期更易区分。
- 完善权限历史热力图的无障碍支持，可通过 TalkBack 等无障碍服务逐日朗读并打开对应日期的访问详情。

### 修复

- 修复无法读取应用前台状态时，临时允许的权限可能无法及时撤回的问题。
- 修复 Root 模式首次连接未完成时，重试可能一直停留在 “正在连接” 的问题。
- 增强历史记录 CSV 导出的安全性，防止应用名称与归因标签被表格软件误识别为公式并执行。

---

<details><summary>查看原文</summary>

## English

AppOpsNext 1.7.1 improves permission management and access history browsing, while further enhancing stability and security.

### New

- **Relevant permissions filter**: Switch between All permissions and Relevant permissions on the app details page to hide unrelated permission entries. Your filter preference is automatically saved.
- **Daily access details**: Press and slide across the permission history heatmap to explore daily access counts. Expand the full access history for a selected day and quickly navigate to the corresponding app.

### Improvements

- Refined the permission history heatmap layout to display the past 21 weeks without horizontal scrolling.
- Improved heatmap color mapping to better distinguish days with no recorded access from those with low access frequency.
- Improved heatmap accessibility, allowing users to explore individual days and open their access details using TalkBack and other accessibility services.

### Fixes

- Fixed an issue where temporarily granted permissions might not be revoked promptly when the app's foreground state could not be determined.
- Fixed an issue where retrying a Root mode connection could remain stuck on "Connecting" if the initial connection did not complete.
- Improved CSV history export security by preventing app names and attribution tags from being interpreted and executed as spreadsheet formulas.

---

**SHA-256 (AppOpsNext-v1.7.1.apk):**

`14e00b4eec39432aa1a301378c275f855617dfb670e1febff483fce7f42868be`

</details>

---

### [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) `✅ 正式版` `v7.5.2.3`

发布时间：2026-12-11（9 小时前）｜ [查看 Release](https://github.com/Kindness-Net/AstraGram-Desktop/releases/tag/v7.5.2.3)

- 适配了官方 Telegram Desktop 7.5.2
- 修复了隐身模式下关闭已读上报后，资讯仍会上报已读和被动浏览活动的问题
- 修复了开启广告屏蔽后，资讯仍可能显示赞助帖的问题
- 修复了多选附件后使用「另存为」只保存一个文件的问题
- 修复了待发送消息未按发送顺序显示的问题
- 修复了机器人资料页与普通资料页的安全提醒不一致的问题
- 修复了设置中全宽页面被显示为浮层或徽标未对齐的问题
- 对质押对话框进行了改善，统一了关闭按钮
- 对测试版的更新流程进行了改善，现在可以直接更新到同版本号的正式版

<details><summary>查看原文</summary>

- Adapted to official Telegram Desktop 7.5.2
- Fixed an issue with News in ghost mode that previously reported reads and passive browsing activity even when read reporting was off
- Fixed an issue with News ad blocking that previously let sponsored posts appear while blocking was enabled
- Fixed an issue with Save As that previously saved only one file when multiple attachments were selected
- Fixed an issue with pending outgoing messages that previously displayed them out of send order
- Fixed an issue with bot profiles that previously showed a different security warning from regular profiles
- Fixed an issue with Settings that previously showed full-width pages as overlays or left badges misaligned
- Improved staking dialogs, which now use a consistent close button
- Improved beta updates, which now support installing the stable release with the same version number

</details>

---

### [crimera/piko](https://github.com/crimera/piko) `🧪 测试版` `v3.13.0-dev.1`

发布时间：2026-12-12（2 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.13.0-dev.1)

*（原文，翻译暂不可用）*

## 3.13.0-dev.1 (2026-12-12)

###  Bug Fixes

* **Twitter:** Harden NewX download, refresh, reply sorting, and post options patches for 12.49.0 (5abcf40)
* **Twitter:** Harden NewX timeline tabs and unlock downloads for 12.50.0-prod.01 (d0c16c9)
* **Twitter:** Hook NewX feature switch peek accessors (e30aec5)
* **Twitter:** Prefer $default repository seed over Relevance cache check in DefaultReplySortingPatch (1830e90)
* **Twitter:** Support 12.49.0 in RestoreTimelinePositionPatch without native TimelineResumePosition (e6c2260)

###  New Features

* **Twitter:** Add Hide profile Grok button patch for NewX (#2543) (b6977f4)
* **Twitter:** Add Native text selection menu patch for NewX (#2505) (664b3b9)

---

### [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) `📝 提交` `e14a150`

发布时间：2026-12-11（11 小时前）｜ [查看提交](https://github.com/tradingeconomics/tradingeconomics/commit/e14a15050214950c4944817125fb729158a894e5)

*（原文，翻译暂不可用）*

Add Agent Skill reference to README

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `cli/v2.5.0-build.7`

发布时间：2026-12-12（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/cli/v2.5.0-build.7)

*（原文，翻译暂不可用）*

Immutable CLI build. npm dist-tags own channel availability.

---

### [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) `📝 提交` `5919442`

发布时间：2026-12-11（14 小时前）｜ [查看提交](https://github.com/yijixiuxin/chanlun-pro/commit/59194428c06d7ee683e0c2950c76714dceef28ee)

自选列表的股票名称可以自定义

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `872b8d5`

发布时间：2026-12-12（51 分钟前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/872b8d5b020cd4951cb8e8fcfd6b715bfb091eb4)

*（原文，翻译暂不可用）*

收录 Muffin Aurora 到主版面（#2268）

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.42`

发布时间：2026-12-12（2 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.42)

- 在 Person 侧栏可以新建空项目、重命名或删除项目。请先结束项目中 Bot 的工作。删除项目时，Bot 会移至「未归属」，项目共享记忆会永久清除。 (#4005)
- 推理强度选项现在显示模型提供的原名。已有的全局 Codex 会话可以保存模型支持的 ultra 或 persistent，继续使用原对话。 (#4016)
- 工作流现在根据当前节点的任务自动选择技能，避免上游结果或已选技能说明中的关键词触发无关技能。 (#4008)
- 在配置页切换 Hermes 配置后，历史记录会随之切换，刷新后也会显示新配置的会话。 (#4014)
- 修复了 Windows 上已安装的 Hermes CLI 版本可能显示为空的问题。Studio 现在能正确区分 Python 解释器与同名目录。 (#4013)
- 手机 App 从外网直连 Studio 时，首次 UDP 连接失败后会继续重试。连接失败时的诊断日志会记录连接统计，不含原始 IP 地址。 (#4009)
- Studio 保存配置和凭证时会保留已有文件的访问权限。新建文件默认仅当前用户可读写。 (#4010)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `315182e`

发布时间：2026-12-12（46 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/315182ec1c976db96f80f25429502065140184b8)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `8bebc3e`

发布时间：2026-12-11（5 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/8bebc3e57800c52ca7fee28de57654d2b7ea2185)

*（原文，翻译暂不可用）*

Update 2026/12/12

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `4dd60de`

发布时间：2026-12-12（4 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/4dd60deda723b4c6fdbb88995ad5f0bf8ec2c7e9)

*（原文，翻译暂不可用）*

2026-12-12

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.11.3-release`

发布时间：2026-12-11（14 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.11.3-release)

*（原文，翻译暂不可用）*

### 更新内容

- feat: 优化资讯AI解读弹窗底部布局 (86cfff3)

**完整变更**: v2026.12.11.2-release...v2026.12.11.3-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.12-8839.gce13c83`

发布时间：2026-12-12（41 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.12-8839.gce13c83)

*（原文，翻译暂不可用）*

Source commit: ce13c833d1da1c86388536e322309579b5f3b9d6

Changes since v2026.12.11-8837.gfae3de2:
- ce13c83 fix: read the numeric result kind on x.com's logged-out pages (#24217)
- ebd7fce fix: discover feed action id from asset contents (#24201)

---

### [concord-net/FlClash](https://github.com/concord-net/FlClash) `🧪 测试版` `v0.9.6-pre.3+1`

发布时间：2026-12-11（11 小时前）｜ [查看 Release](https://github.com/concord-net/FlClash/releases/tag/v0.9.6-pre.3%2B1)

*（原文，翻译暂不可用）*

### Features
- **ui** On touch screens, the text selection menu now pops up again after Select or Select All, and lights up under a press, as on iOS
- **ui** The text selection menu on touch screens now swells springily when pressed, as on iOS
- **usage** On Android, while the VPN runs, traffic statistics are now saved about every minute with the screen on and about every quarter hour with it off, so only about that much is lost if the system ends the app; on every platform the statistics page refreshes once a minute
- **mitm** MITM rewrites and scripts handle responses up to 10 MiB on Android and desktop, and up to 4 scripts run at once
- **rules** Rule sets can mix domains and IP ranges, and a rule file can no longer name another rule set with RULE-SET
- **rules** Rule providers can leave out `behavior` and `format`
- **dashboard** The status card shows the exit's organization and quality rating, and keeps the purity score in the IP details
- **profiles** TLS proxies accept a client certificate and key, and an SSH private key can be pasted into the form
- **profiles** OpenVPN and NaiveProxy proxies can now be created by hand
- **dashboard** Config warnings that repeat across nodes are grouped into one row
- **profiles** Trust a subscription to keep the inbounds it declares
- **theme** With Liquid Glass on, the theme page's switchers turn into a clear glass lens while held
- **profiles** Proxies added by hand can set many more options, such as ECH, multiplexing and Reality X25519MLKEM768
- **requests** The Requests page remembers the tab, status filter, order and filter conditions you last used
- **dashboard** The status card shows the exit's country as a round flag
- **ui** Requests moves ahead of Proxies while HTTP capture is on, and after Profiles while it is off
- **ui** With traffic statistics off, Traffic usage moves from the desktop sidebar to Tools
- **dashboard** The status card has a new start button; the classic one can still be picked in its settings
-

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.88.0` | 正式版 | 2026-12-12 | 31 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.12-8839.gce13c83` | 正式版 | 2026-12-12 | 41 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-12 | 46 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-12 | 51 分钟前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.9` | 正式版 | 2026-12-12 | 1 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `cli/v2.5.0-build.7` | 测试版 | 2026-12-12 | 1 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-12 | 1 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.42` | 正式版 | 2026-12-12 | 2 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.513` | 正式版 | 2026-12-12 | 2 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-12 | 2 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.13.0-dev.1` | 测试版 | 2026-12-12 | 2 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.13.0-rc.1` | 测试版 | 2026-12-12 | 3 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-12 | 4 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-11 | 5 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.1` | 正式版 | 2026-12-11 | 9 小时前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.2.3` | 正式版 | 2026-12-11 | 9 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.25` | 正式版 | 2026-12-11 | 10 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-11 | 11 小时前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-12-11 | 11 小时前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.6-pre.3+1` | 测试版 | 2026-12-11 | 11 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.3` | 测试版 | 2026-12-11 | 11 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.11.3-release` | 正式版 | 2026-12-11 | 14 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-11 | 14 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.4-released` | 正式版 | 2026-12-11 | 17 小时前 |
| [M87shaonv/workdaddy-M87](https://github.com/M87shaonv/workdaddy-M87) | `v5.2.0.10` | 正式版 | 2026-12-11 | 18 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.26.0` | 正式版 | 2026-12-11 | 19 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3431` | 测试版 | 2026-12-11 | 21 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.3.1` | 正式版 | 2026-12-11 | 21 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.5-beta.3` | 测试版 | 2026-12-11 | 22 小时前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-12-11 | 1 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-12-11 | 1 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.18` | 测试版 | 2026-12-11 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v3.0.1` | 正式版 | 2026-12-11 | 1 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.1` | 正式版 | 2026-12-10 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.7` | 正式版 | 2026-12-10 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `127-1.2.7` | 正式版 | 2026-12-10 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1` | 正式版 | 2026-12-10 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-10 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `83-12.50.0-prod.01` | 正式版 | 2026-12-10 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0-nightly.20261210.48497353607.1.gc4412fce8bde` | 测试版 | 2026-12-10 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1152` | 测试版 | 2026-12-10 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.11` | 正式版 | 2026-12-10 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-10_04-51` | 正式版 | 2026-12-10 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.334` | 正式版 | 2026-12-10 | 2 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.1.0` | 正式版 | 2026-12-09 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.28.0` | 正式版 | 2026-12-09 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc06` | 测试版 | 2026-12-09 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.3` | 测试版 | 2026-12-09 | 2 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.4` | 正式版 | 2026-12-09 | 2 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4` | 正式版 | 2026-12-09 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-12-09 | 2 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `2500` | 正式版 | 2026-12-09 | 2 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.9` | 正式版 | 2026-12-09 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.9` | 正式版 | 2026-12-09 | 2 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-12-09 | 2 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.3` | 正式版 | 2026-12-09 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-09 | 2 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-09 | 2 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.136` | 正式版 | 2026-12-09 | 3 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 3 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 3 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 3 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 3 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 4 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 4 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 5 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 5 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 5 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 5 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 5 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 5 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 5 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 5 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 6 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 6 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 7 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 7 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 7 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 7 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 8 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 8 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 8 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 8 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 8 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 9 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 9 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 9 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 9 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 9 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 10 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 10 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 10 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 10 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 10 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 10 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 12 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 14 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 14 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 15 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 15 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 15 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 15 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 15 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 15 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 15 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 16 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 16 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 16 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 18 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 19 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 19 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 20 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 21 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 22 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 24 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 24 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 27 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 27 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 28 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 28 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 29 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 29 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 1 个月前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 1 个月前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 1 个月前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 1 个月前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 1 个月前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 1 个月前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 1 个月前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 1 个月前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 1 个月前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 个月前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 1 个月前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 个月前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 个月前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 个月前 |
| [qiye45/wechatDownload](https://github.com/qiye45/wechatDownload) | `5.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 1 个月前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 1 个月前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 2 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 3 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 3 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 3 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 4 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 4 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 4 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 4 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 5 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 5 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 5 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 5 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 6 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 6 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 6 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 8 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 9 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 10 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 11 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 11 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 1 年前 |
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