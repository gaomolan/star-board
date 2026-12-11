# ⭐ Star 动态看板

> 生成时间：2026-12-11 11:17:38 UTC ｜ 共 228 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（21）

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.85.0`

发布时间：2026-12-11（3 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.85.0)

*（原文，翻译暂不可用）*

Win顺 0.85.0：截图时浏览器、微信里的按钮和聊天气泡也能一下框住；新插件“模型预览”能打开 FBX 模型转着看；鼠标手势能运行命令、生成二维码、截图。修复 7-Zip 压缩时文件名被改掉的问题。截图与录屏更新到 1.1.75，鼠标手势更新到 2.8.0。

## 下载 · Downloads

- **WinShun-0.85.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.85.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.85.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror for mainland China.

插件库里的截图与录屏更新到 1.1.75，鼠标手势更新到 2.8.0，已装的会自动更新；模型预览是新插件，要用的话在 设置 → 插件 → 插件库 里安装。

The plugin library has Screenshot and recording 1.1.75 and Mouse gestures 2.8.0; installed copies update by themselves. Model preview is new: install it from the plugin library.

## 新功能 · What's new

- **截图能框住窗口里的元素了。** 在浏览器、VS Code、微信、QQ 里截图，鼠标指到按钮、输入框、图片、聊天气泡、卡片、表格单元格上就框住，滚轮往外扩大到整个窗口。以前在这些软件里只能框整个窗口。

  **Screenshots pick elements inside windows**, in browsers, VS Code and chat apps too: buttons, fields, pictures, message bubbles, table cells. The wheel widens to the whole window.

- **新插件：模型预览。** 打开 FBX 模型旋转、平移、缩放着看，几个模型各开一个标签页。搜索框输入“模型”就能打开，想在资源管理器里双击直接看，在窗口右上角打开开关。感谢 @csdjk 贡献。

  **New plugin: Model preview.** Turn, move and zoom an FBX model, one tab each; a switch in its window has a double-click open them. Thanks to @csdjk.

- **鼠标手势能做更多事。** 画一下就能运行命令、打开下载文件夹、截图、贴图、识别文字；选中文字画一下生成二维码，手机一扫就拿到。浏览器里选中的文字也能用手势复制、搜索、翻译了。

  **Gestures do more:** run a command, open the Downloads folder, take a screenshot, pin an image, read tex

---

### [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) `✅ 正式版` `v0.3.1`

发布时间：2026-12-11（3 小时前）｜ [查看 Release](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G/releases/tag/v0.3.1)

版本 v0.3.1：普通 MCP 服务器的紧凑索引修复（#13）、工具延迟可见性和 WebCodex 提示改进

<details><summary>查看原文</summary>

Release v0.3.1: Compact index fix for ordinary MCP servers (#13), Tools deferred visibility, and WebCodex prompt improvements

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.512`

发布时间：2026-12-11（14 分钟前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.512)

## 路由器更新

- 新增多 WAN 出口管理：
  - 支持按订阅与节点配置候选 WAN 出口、自动故障切换及策略路由归属隔离，避免清理时误删其他服务规则，并在系统路由安装失败时不误下发出口标记。
- 订阅代理出口与保存可靠性改进：
  - 支持在关闭官网直连或订阅直连时指定代理出口，订阅卡片新增「无出口」提示胶囊，优化弹窗页签顺序与预览复用；
  - 改为事务化保存订阅与节点，修复并发保存丢数据及写入失败仍报成功的问题。
- 面板设置与交互改进：
  - 修复空本地存储或重启断网期间设置与背景图丢失，以及断网后修改无法恢复同步的问题（#1083）；
  - 避免重复拉取一次性订阅并新增图标填名按钮（#1082）；
  - 路由对比页请求错误统一改为右上角通知提示。
- Docker 安装脚本修复首次安装健康检查失败时残留容器的问题。

本次仅更新 OpenWrt、Linux 和 Docker 路由器端（同步 MetaCubeX Geo 快照 `5a33a19c`，内置 `sing-box 1.14.4-openbox-69` 与 `mihomo v1.19.34-openbox.30` 双内核，附 `x64` / `arm64` Docker 离线镜像包）；客户端未更新，仍沿用 `0.1.457.1` 正式版。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.43`

发布时间：2026-12-11（9 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.43)

预构建的无可挑剔的引擎二进制文件（engine-v0.1.43）。启动器、npm shim 和完美安装会在第一次运行时下载它们。文档：https://impeccable.style

<details><summary>查看原文</summary>

Prebuilt impeccable engine binaries (engine-v0.1.43). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `29d2a6c`

发布时间：2026-12-11（3 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/29d2a6ccd630ab8a241665ba44f56cc8f3282c98)

同步引擎

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.26.0`

发布时间：2026-12-11（2 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.26.0)

### 添加

- 机器人所有者可以将机器人共享为带有一行摘要的模板。服务器管理员批准后，该服务器上的每个人都会在“在此服务器上共享”下的**机器人模板**中看到它。所有者可以随时停止共享。
- “+”创建菜单和 Web 命令面板有一个**新部分**操作，用于在侧边栏、Web、桌面和移动设备上对聊天进行分组。
- 机器人可以使用会议提供者在通话中看到的人员来判断谁参加了会议，包括从未发言的客人和迟到的与会者。
- 机器人可以显示内置应用程序（例如 GitHub、Linear、Notion 和 Slack）的内联连接卡，并在将基于令牌的应用程序视为已连接之前请求令牌。 GitHub 令牌链接预先填充了其所需的只读权限。
- **自托管：** `/admin` 上的 **更新服务器** 按钮可拉取运行“updater” sidecar 的 Compose 安装的最新官方版本。请参阅升级。
- **自托管：** `/admin/access` 列出了配置的信用代码兑换链接及其信用金额、索赔计数和复制按钮，而 `/admin/plugins` 选项卡显示状态计数。

### 已更改

- 首次模型设置显示最受欢迎的提供商及其图标，其余的位于**更多提供商**下。 AI数据共享通知将兼容OpenAI的服务器称为“自定义AI服务器”。
- 计划重置倒计时使用单个单位（例如“6 天内重置”），帐户屏幕上的 **移动：** 令牌计数紧凑显示（例如“2.3M”）。
- 新创建的机器人会询问首先要解决什么问题，而不是在您回复之前宣布工作。
- **移动：** 更快的冷启动和更流畅的流媒体。

### 已修复

- **Web：** 在回复流时，只有正在写入的消息才会重绘，从而恢复长时间聊天中的流速度。
- **Web：** 打开未读线程后立即存档线程不再被删除，并且“e”在保存存档时不再关闭线程。
- **桌面：** 升级不再使您从会话位于隔离分区中的服务器注销。
- **美孚

<details><summary>查看原文</summary>

### Added

- Bot owners can share a bot as a template with a one-line summary. Once a server admin approves it, everyone on that server sees it in **Bot templates** under "Shared on this server". The owner can stop sharing at any time.
- The `+` create menu and web command palette have a **New section** action for grouping chats in the sidebar, on web, desktop, and mobile.
- Bots can say who attended a meeting using the people the meeting provider saw in the call, including guests who never spoke and late joiners.
- Bots can show inline connect cards for built-in apps such as GitHub, Linear, Notion, and Slack, and ask for a token before treating a token-based app as connected. The GitHub token link pre-fills the read-only permissions it needs.
- **Self-host:** An **Update server** button on `/admin` pulls the newest official build for Compose installs running the `updater` sidecar. See Upgrading.
- **Self-host:** `/admin/access` lists configured credit code redeem links with their credit amount, claim count, and a copy button, and `/admin/plugins` tabs show status counts.

### Changed

- First-time model setup shows the most popular providers with their icons, with the rest under **More providers**. The AI data-sharing notice calls OpenAI-compatible servers "Custom AI server".
- Plan reset countdowns use a single unit (such as "Resets in 6 days"), and **Mobile:** token counts on the Account screen are shown compactly (such as `2.3M`).
- Newly created bots ask what to tackle first instead of announcing work before you reply.
- **Mobile:** Faster cold launch and smoother streaming.

### Fixed

- **Web:** While a reply streams, only the message being written redraws, restoring streaming speed in long chats.
- **Web:** Archiving a thread right after opening an unread one is no longer dropped, and `e` no longer closes the thread while an archive is saving.
- **Desktop:** Upgrading no longer signs you out of a server whose session lives in an isolated partition.
- **Mobil

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v3.0.1`

发布时间：2026-12-11（10 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v3.0.1)

## 特点

- **`ask_wear_accessory`。** 一个新动作要求她在所穿的衣服上戴上面具、项链、耳环或口红。她的衣服保持不变，配饰被添加到她的服装系列中（女仆装，外套项链）。后来的照片只要还带着那件衣服就一直保留着它。图片行记录了“inputs.accessory”。 （#689）
- **删除了四个世界：** `edo`、`great_leap`、`late_qing` 和 `war_torn`。还剩 85 个世界。一张仍然命名其中一个的卡片将其读取为未知密钥。 （#689）
- **人物卡1.7.1.** 与1.7仅世界列表不同。 （#689）

## 文档

- 卡 1.7.1 文档、跨 API 的操作、生活事件、审核和模型配置文档以及迁移说明“v3-0-1-accessory-and-four-worlds.md”。 （#690）

<details><summary>查看原文</summary>

## Features

- **`ask_wear_accessory`.** A new action asks her to put on a mask, a necklace, earrings or lipstick over what she is wearing. Her clothes stay the same and the accessory is added to her outfit line (女仆装，戴着项链). Later pictures keep it for as long as that outfit is carried. The picture row records `inputs.accessory`. (#689)
- **Four worlds removed:** `edo`, `great_leap`, `late_qing` and `war_torn`. 85 worlds remain. A card that still names one of them reads it as an unknown key. (#689)
- **Character card 1.7.1.** It differs from 1.7 only in the world list. (#689)

## Docs

- The card 1.7.1 document, the action across the API, the life events, audit and model-config docs, and the migration note `v3-0-1-accessory-and-four-worlds.md`. (#690)

</details>

---

### [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) `✅ 正式版` `v7.5.2`

发布时间：2026-12-11（41 分钟前）｜ [查看 Release](https://github.com/Kindness-Net/AstraGram-Desktop/releases/tag/v7.5.2)

- 适配了官方 Telegram Desktop 7.5.2
- 修复了隐身模式下关闭已读上报后，资讯仍可能上报已读和被动浏览活动的问题
- 修复了开启广告屏蔽后，资讯仍可能显示赞助帖的问题
- 修复了对多选附件执行「另存为」时只保存一个文件的问题
- 修复了待发送消息没有按发送顺序显示的问题
- 修复了机器人资料页的安全提醒与普通资料页不一致的问题
- 对质押对话框进行了改善，统一了关闭按钮
- 修复了设置中的全宽页面被打开为浮层或徽标对齐不正确的问题

<details><summary>查看原文</summary>

- Adapted to official Telegram Desktop 7.5.2
- Fixed an issue with ghost mode that previously reported News reads and passive activity with read reporting disabled
- Fixed an issue with ad blocking that previously let sponsored posts appear in News
- Fixed an issue with Save As that previously saved only one file from a multi-selection
- Fixed an issue with pending outgoing messages that previously displayed them out of send order
- Fixed an issue with bot profiles that previously showed an inconsistent security warning
- Improved staking dialogs, which now use a consistent close button
- Fixed an issue with Settings that previously opened full-width sections as overlays or misaligned badges

</details>

---

### [kenischu/ReSource](https://github.com/kenischu/ReSource) `✅ 正式版` `3.1.1`

发布时间：2026-12-10（11 小时前）｜ [查看 Release](https://github.com/kenischu/ReSource/releases/tag/3.1.1)

20261211 (v3.1.1):
3.1.1 修复 LINUX DO 和小众软件登录后显示「未能确认登录」的问题；Stage1st 等论坛的表情恢复显示，V2EX 可以浏览全部节点。

【各论坛修补】
- LINUX DO 和小众软件：论坛 12 月初改了通知的分页方式，之后登录会停在「未能确认登录」，3.1.0 也受影响。现在登录正常；通知超过一页时也能继续往下载入。
- V2EX：「浏览板块」新增「全部节点」，按 V2EX 的位面分组，每组默认折叠，点开就是这一组的全部节点。
- Stage1st：滑块验证通过后，能更可靠地认出已经过了验证。
- Stage1st、飞客和 T00ls：表情改从论坛自己读取，编辑器和帖子里的表情恢复显示。

【界面】
- 打开「打开即已读」时，帖子有新回复，标题仍保持已读的灰色。
- 修复多项显示与交互问题。

完整更新日志：https://lv1.io/resource/changelog

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.5.0-build.3`

发布时间：2026-12-11（8 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.5.0-build.3)

*（原文，翻译暂不可用）*

## 2.5.0 — Desktop build 3

### Features

- Unic plays a sound when incoming file sync finishes if system notifications are enabled. (#2993)

### Fixes

- Fixed an issue that could send recently received clipboard content back to paired devices. (#2997)
- Reduced memory use on macOS when reading sync activity history. (#2994)

<details>
<summary>中文变更日志</summary>

### 新功能

- 启用系统通知后，收到的文件同步完成时，Unic 会播放提示音。 (#2993)

### 修复

- 修复刚收到的剪贴板内容可能被自动发回已配对设备的问题。 (#2997)
- 降低 macOS 上读取同步活动历史时的内存用量。 (#2994)

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/1db2303dc025eb4adb53a39416cde5c0444e59e5

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.5.0-build.3` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `1db2303dc025eb4adb53a39416cde5c0444e59e5`.
Locked CLI manifest SHA-256: `03237e8c25e5024bbe2b1f2ab335d0aad37ce42b0efc9ed1219c953521c6d6a1`.

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.4.4-released`

发布时间：2026-12-11（13 分钟前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.4.4-released)

- 修复 Basic 和 OCR 解析 PDF 时部分代码块丢失缩进的问题，包括首行缩进。
- 改进 PDF 字体 Unicode 映射错误的修复。单个字符映射错误也可触发 OCR，支持旋转文本。Flash 文本模式仅对受影响的行按需识别，识别置信度不足时保留原文。
- 减少 pypdf 和 fontTools 处理可恢复问题时输出的警告。DocVortex 最低版本提升至 `0.8.7`。

<details><summary>查看原文</summary>

- Fixed lost indentation in some PDF code blocks, including the first line, in Basic and OCR parsing.
- Improved recovery from faulty PDF font mappings. A single mis-mapped character can trigger OCR, including in rotated text. Flash text mode runs OCR on affected lines on demand and keeps the original text when confidence is low.
- Reduced warning noise from pypdf and fontTools when handling recoverable issues. The minimum DocVortex version is now `0.8.7`.

</details>

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.5-beta.3`

发布时间：2026-12-11（5 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.5-beta.3)

## 有所闻 NewsNook v1.9.5-beta.3

### 阅读与手势
- 图片灯箱：捏合放大结束后剩单指即可立即竖滑（以当前变换重锚平移起点，抑制误触点击）
- 下拉刷新与知乎回答滑动：WebView 丢失终态事件或复用 identifier 时，孤儿手势不再吞掉新触点的首次滚动
- 阅读器字号捏合：模态内或启用前起的手指不再计入捏合距离；单指新起点为权威边界

### 其它
- 版本号 1.9.5-beta.3

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `ed49fcf`

发布时间：2026-12-11（1 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/ed49fcffb47889fc5a946973c6376eaad3a8486b)

整理 2026 年 12 月 11 号区块顺序（按提交时间最新在最上）

---

### [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) `📝 提交` `0f4a926`

发布时间：2026-12-11（8 小时前）｜ [查看提交](https://github.com/bozhouDev/codex-orange-book/commit/0f4a9268b42ed2173838606a33f29789380f50e5)

*（原文，翻译暂不可用）*

docs: add RunningHub API sponsor section to README

---

### [microsoft/PowerToys](https://github.com/microsoft/PowerToys) `🧪 测试版` `v0.103.3431`

发布时间：2026-12-11（3 小时前）｜ [查看 Release](https://github.com/microsoft/PowerToys/releases/tag/v0.103.3431)

# 开发预览版 v0.103.3431.0

与稳定版 v0.102.3290 相比，此开发预览版包括以下主分支改进。这是稳定版与开发版分支的比较，而不仅仅是自上次开发预览以来的更改。

## 亮点

- **常规**：仅在需要时加载禁用的实用程序 DLL，从而减少启动工作。
- **命令面板**：添加了可自定义的托盘快速操作、专用的扩展坞页面弹出窗口以及适用于扩展坞的单独的云母材料选择。
- **命令面板**：重新设计了 CPU、内存、GPU、磁盘、网络和电池的性能监视器卡，并结合了概述卡和本机图表。
- **命令面板**：兼容的后备提供程序可以直接在指定的主页部分中显示多个结果。
- **工作区**：使用 WinUI 3 刷新了编辑器和启动进度窗口，改进了编辑和重新捕获，并添加了列表和启动 CLI。
- **高级粘贴**：添加了质量可调的 JPEG 文件粘贴。
- **电源显示**：添加了每个显示器的刷新率选择和启动时的可选恢复。
- **鼠标跳转**：改进了多显示器预览渲染、加载占位符和启动期间取消。
- **唤醒**：添加了在 Windows 锁定时保持屏幕打开请求活动的控制； Windows 可能仍会关闭现代待机系统上的显示。
- **PowerRename**：无效的正则表达式现在显示内联错误并禁用“应用”直到更正。
- **Windows 11 集成**：减少了禁用实用程序和不相关文件类型的不必要的上下文菜单主机进程。
- **触觉**：在受支持的 Windows 系统和兼容输入设备上的 FancyZones 编辑器、鼠标跳转和文本提取器中添加了反馈。

## 高级粘贴

- 添加了粘贴为具有可调整 JPEG 质量的 JPG 文件，为复制图像提供了替代 PNG 的较小文件，@OrionFOTL 在 #50081 中。

## 永远在最前面

- 取消固定窗口时保留窗口自身的透明度并恢复暗淡

<details><summary>查看原文</summary>

# Dev preview v0.103.3431.0

Compared with stable v0.102.3290, this development preview includes the main-branch improvements below. This is a stable-to-development branch comparison, not just the changes since the last development preview.

## Highlights

- **General**: Reduced startup work by loading disabled utility DLLs only when needed.
- **Command Palette**: Added customizable tray quick actions, dedicated dock-page flyouts and separate Mica material choices for the dock.
- **Command Palette**: Redesigned Performance Monitor cards for CPU, memory, GPU, disk, network and battery, with a combined Overview card and native charts.
- **Command Palette**: Compatible fallback providers can show multiple results directly in named home-page sections.
- **Workspaces**: Refreshed the editor and launch-progress window with WinUI 3, improved editing and recapture, and added a list-and-launch CLI.
- **Advanced Paste**: Added JPEG file pasting with adjustable quality.
- **Power Display**: Added per-monitor refresh-rate selection and optional restoration at startup.
- **Mouse Jump**: Improved multi-monitor preview rendering, loading placeholders and cancellation during startup.
- **Awake**: Added control over keeping the screen-on request active while Windows is locked; Windows may still turn off the display on Modern Standby systems.
- **PowerRename**: Invalid regular expressions now show an inline error and disable Apply until corrected.
- **Windows 11 integrations**: Reduced unnecessary context-menu host processes for disabled utilities and unrelated file types.
- **Haptics**: Added feedback in FancyZones Editor, Mouse Jump and Text Extractor on supported Windows systems and compatible input devices.

## Advanced Paste

- Added Paste as JPG file with adjustable JPEG quality, providing a smaller-file alternative to PNG for copied images, in #50081 by @OrionFOTL.

## Always On Top

- Preserved a window's own transparency when unpinning it and restored dimmi

</details>

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `ea01c0b`

发布时间：2026-12-11（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/ea01c0b1358d79a46637ac0315d7598db55ff6c1)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [SagerNet/sing-box](https://github.com/SagerNet/sing-box) `🧪 测试版` `v1.15.0-alpha.18`

发布时间：2026-12-11（10 小时前）｜ [查看 Release](https://github.com/SagerNet/sing-box/releases/tag/v1.15.0-alpha.18)

## :memo: 发行说明

* 添加对 Tailscale 端点的重新身份验证支持 **1**
* 修复和改进

**1**：

现在，您可以重新验证 Tailscale 端点，而无需通过图形客户端、仪表板或“sing-box api tailscale reauthenticate”注销。

<details><summary>查看原文</summary>

## :memo: Release Notes

* Add reauthentication support for Tailscale endpoint **1**
* Fixes and improvements

**1**:

You can now reauthenticate a Tailscale endpoint without logging out through the graphical clients, the Dashboard, or `sing-box api tailscale reauthenticate`.

</details>

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `c8e28f1`

发布时间：2026-12-10（12 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/c8e28f131e9361e93423908bc80272d2a47c10f6)

*（原文，翻译暂不可用）*

Update 2026/12/11

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `968853c`

发布时间：2026-12-11（11 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/968853c70facab7c04feda74f93c4acf8c8b0763)

*（原文，翻译暂不可用）*

2026-12-11

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.11-8834.ga137766`

发布时间：2026-12-11（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.11-8834.ga137766)

源提交：a137766a92a05755f03b21e0c73e891e74d45bee

自 v2026.12.10-8833.gd9fed43 以来的更改：
- a137766 杂务：将 1 个目录中的 hono 组中的 hono 从 4.13.23 提升到 5.0.0 (#24203)
- ae158ff 杂务：通过 6 个更新将 oxc 组跨越 1 个目录 (#24205)
- c28d155 杂务：通过 4 个更新将 cloudflare 组跨到 1 个目录 (#24202)
- 6b476b0 杂务：将依赖项哈希更新为 sha256-jrgM11HsoiRid7YueUX2aMUzwIUv4f0IoEyMHF4bxbE=
- b57702c 杂务：将 devenv 从 nix 组中的 `6987ab2` 提升到 `3dbbf33` (#24209)
- d79b8cb 琐事：将 @​sentry/node 从 11.23.0 提升到 11.24.0 (#24207)
- 8011fa3 杂务：将 @vercel/nft 从 1.11.20 提升到 1.11.22 (#24208)
- 559b899 杂务：将 @j178/prek 从 0.6.0 提升到 0.6.1 (#24206)
- 285b74e 杂务：将 msw 组中的 msw 从 3.0.9 提升到 3.0.10 (#24204)
- ef014bf 杂务：凹凸刀从 6.52.0 到 6.53.0 (#24199)
- db0fb7c 杂务：将 @​stylistic/eslint-plugin 从 6.0.1 提升到 6.1.0 (#24198)
- ed1ac2a 杂务：将 tldts 从 7.6.5 提升到 7.6.6 (#24200)
- f869a57 风格：自动格式

<details><summary>查看原文</summary>

Source commit: a137766a92a05755f03b21e0c73e891e74d45bee

Changes since v2026.12.10-8833.gd9fed43:
- a137766 chore: bump hono from 4.13.23 to 5.0.0 in the hono group across 1 directory (#24203)
- ae158ff chore: bump the oxc group across 1 directory with 6 updates (#24205)
- c28d155 chore: bump the cloudflare group across 1 directory with 4 updates (#24202)
- 6b476b0 chore: update dependencies hash to sha256-jrgM11HsoiRid7YueUX2aMUzwIUv4f0IoEyMHF4bxbE=
- b57702c chore: bump devenv from `6987ab2` to `3dbbf33` in the nix group (#24209)
- d79b8cb chore: bump @​sentry/node from 11.23.0 to 11.24.0 (#24207)
- 8011fa3 chore: bump @​vercel/nft from 1.11.20 to 1.11.22 (#24208)
- 559b899 chore: bump @​j178/prek from 0.6.0 to 0.6.1 (#24206)
- 285b74e chore: bump msw from 3.0.9 to 3.0.10 in the msw group (#24204)
- ef014bf chore: bump knip from 6.52.0 to 6.53.0 (#24199)
- db0fb7c chore: bump @​stylistic/eslint-plugin from 6.0.1 to 6.1.0 (#24198)
- ed1ac2a chore: bump tldts from 7.6.5 to 7.6.6 (#24200)
- f869a57 style: auto format

</details>

---

### [dongyubin/IPTV](https://github.com/dongyubin/IPTV) `📝 提交` `6bb175c`

发布时间：2026-12-11（9 小时前）｜ [查看提交](https://github.com/dongyubin/IPTV/commit/6bb175c5ed7f835f7ab0c7ee51a6eef9c0c7bc4d)

2026年12月11日：修复失效链接并更新日期

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.4-released` | 正式版 | 2026-12-11 | 13 分钟前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.512` | 正式版 | 2026-12-11 | 14 分钟前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.2` | 正式版 | 2026-12-11 | 41 分钟前 |
| [M87shaonv/workdaddy-M87](https://github.com/M87shaonv/workdaddy-M87) | `v5.2.0.10` | 正式版 | 2026-12-11 | 1 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-11 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.11-8834.ga137766` | 正式版 | 2026-12-11 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-11 | 2 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.26.0` | 正式版 | 2026-12-11 | 2 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-11 | 3 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.85.0` | 正式版 | 2026-12-11 | 3 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3431` | 测试版 | 2026-12-11 | 3 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.3.1` | 正式版 | 2026-12-11 | 3 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.5-beta.3` | 测试版 | 2026-12-11 | 5 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.5.0-build.3` | 测试版 | 2026-12-11 | 8 小时前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-12-11 | 8 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.43` | 正式版 | 2026-12-11 | 9 小时前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-12-11 | 9 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.18` | 测试版 | 2026-12-11 | 10 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v3.0.1` | 正式版 | 2026-12-11 | 10 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-11 | 11 小时前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.1` | 正式版 | 2026-12-10 | 11 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-10 | 12 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.10.5-release` | 正式版 | 2026-12-10 | 19 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.7` | 正式版 | 2026-12-10 | 20 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `127-1.2.7` | 正式版 | 2026-12-10 | 23 小时前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1` | 正式版 | 2026-12-10 | 23 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-10 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `83-12.50.0-prod.01` | 正式版 | 2026-12-10 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0-nightly.20261210.48497353607.1.gc4412fce8bde` | 测试版 | 2026-12-10 | 1 天前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.3` | 正式版 | 2026-12-10 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1152` | 测试版 | 2026-12-10 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.11` | 正式版 | 2026-12-10 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-10_04-51` | 正式版 | 2026-12-10 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-10 | 1 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.6-pre.2` | 测试版 | 2026-12-10 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.334` | 正式版 | 2026-12-10 | 1 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.1.0` | 正式版 | 2026-12-09 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.28.0` | 正式版 | 2026-12-09 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc06` | 测试版 | 2026-12-09 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.3` | 测试版 | 2026-12-09 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.4` | 正式版 | 2026-12-09 | 1 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-12-09 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4` | 正式版 | 2026-12-09 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-12-09 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `2500` | 正式版 | 2026-12-09 | 2 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.9` | 正式版 | 2026-12-09 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.9` | 正式版 | 2026-12-09 | 2 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-12-09 | 2 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.3` | 正式版 | 2026-12-09 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-09 | 2 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-09 | 2 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.136` | 正式版 | 2026-12-09 | 2 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.40` | 正式版 | 2026-12-09 | 2 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 2 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.24` | 正式版 | 2026-12-08 | 2 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 3 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 3 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-08 | 3 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 3 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.2` | 测试版 | 2026-12-07 | 3 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.0` | 正式版 | 2026-12-07 | 4 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 4 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 4 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 4 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 4 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 4 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 4 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 5 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 5 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 5 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 5 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 5 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 6 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 6 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 6 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 7 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 7 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 7 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 8 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 8 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 8 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 8 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 8 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 9 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 9 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 9 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 9 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 9 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 9 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 9 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 9 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 10 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 11 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 13 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 14 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 14 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 14 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 14 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 14 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 14 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 15 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 15 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 15 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 16 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 16 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 17 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 18 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 19 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 19 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 20 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 21 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 23 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 23 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 26 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 26 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 27 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 28 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 28 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 29 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 29 天前 |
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