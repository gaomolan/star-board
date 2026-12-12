# ⭐ Star 动态看板

> 生成时间：2026-12-12 20:19:30 UTC ｜ 共 238 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（25）

### [M87shaonv/workdaddy-M87](https://github.com/M87shaonv/workdaddy-M87) `✅ 正式版` `v5.2.0.11`

发布时间：2026-12-12（5 小时前）｜ [查看 Release](https://github.com/M87shaonv/workdaddy-M87/releases/tag/v5.2.0.11)

*（原文，翻译暂不可用）*

Release 5.2.0.11

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.89.0`

发布时间：2026-12-12（5 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.89.0)

*（原文，翻译暂不可用）*

Win顺 0.89.0 的结果列表会跟着文件变化自己刷新，翻译插件带上了离线词典，Arke 里可以按空格预览。修复游戏里按截图键被吞、Windows 11 26H2 上任务栏搜索框消失等问题。

## 下载 · Downloads

- **WinShun-0.89.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.89.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.89.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror for mainland China.

本次同步更新插件库里的截图与录屏 1.1.80、翻译 2.10.0、鼠标手势 2.9.3、局域网传输 1.0.13、图片文字搜索 1.0.51、开发工具 1.0.26、模型预览 1.0.4、剪贴板同步 1.0.4 和本地模型 1.2.4，沿用原有权限。关闭自动更新时，可在设置 → 插件 → 插件库刷新后手动更新。

The library update includes Screenshot and recording 1.1.80, Translate 2.10.0, Mouse gestures 2.9.3, LAN transfer 1.0.13, Image text search 1.0.51, Developer tools 1.0.26, Model preview 1.0.4, Clipboard sync 1.0.4 and Local models 1.2.4, with no new permissions. If automatic updates are off, refresh the library in Settings → Plugins.

## 新功能 · What's new

- **结果列表自己刷新**。搜索窗口开着时，新建、改名、删除的文件会自动反映到列表里，不用重新打开。默认开启；不想要可以在设置 → 结果列表 → 显示与预览里关掉。

  **Results refresh on their own** while the search window is open: files you create, rename or delete show up without reopening it. On by default; turn it off under Settings → Result list → Display and preview.

- **翻译插件支持离线词典**（翻译 2.10.0，感谢 @ra9fael，#665）。输入 dict 加单词查本地英语或日语词库，首次使用时下载。还可以临时指定目标语言；智谱、DeepSeek、豆包等服务可以写“翻译风格”。

  **Offline dictionaries in Translate** (thanks @ra9fael, #665). Type dict and a word to look it up in a local English or Japan

---

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `✅ 正式版` `v1.5.0`

发布时间：2026-12-12（4 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/v1.5.0)

## 自 v1.4.9 以来的变化

### 特点
- 壮举：暴露 fake-ip-disable-mapping 并将 Snell 与官方监听器对齐 (3717371)
- 壮举：在密钥长度和质询服务器上遵循 acme.sh 3.1.8 (f3e5eff)
- 壮举：3x-ui-style 选项卡式添加/编辑对话框 (0f09287)
- feat: add OpenVPN server egress (9c3d013)

### 修复
- 修复：跨协议切换保留节点字段和 REALITY 种子 (2c9468e)
- 修复：停止 EOF 循环，引用 YAML，在 CA 上取消（a5deafd）
- 修复：保存代理字段，恢复前确认，取消下移（2710c06）
- 修复：在一个原子语句中增加拉计数器（d22483d）
- 修复：将 3x-ui 配额读取为字节，而不是 GiB (c5ff3c0)
- 修复：将 WARP 帐户 blob 视为敏感面板设置 (bb2c9b8)
- 修复：在每个月的配置日重置，并停止双重计费采用的连接（1f40119）
- 修复：独特的备份临时文件和恢复提取上限（3ce9911）
- 修复：从不导出端口范围或其他用户的凭据（809ec4b）
- 修复：编辑侦听器时保留服务器拥有的列 (4c53104)
- 修复：停止将会话 JWT 放入 OAuth 重定向 URL (e154aaa)
- 修复：为每个区域提供新概述使用的仪表板键（cc11a2f）
- 修复：对齐公制卡并将其字形与导航分开（40de3e6）
- 修复：停止使用部分 pacman 升级来添加依赖项（ac6d3f5）
- 修复：通过 PSS 而不是 RSS 分割进程内存 (d1a8cc9)
- 修复：不要为 VMess/VLESS 导出 ShadowTLS (0e3bff7)
- 修复：跳过批量证书应用中没有证书字段的协议（e48a8ad）

### 文档
- 文档：在安装说明中显示生成的 web_path (f456094)
- 文档：使 AI 安装提示首先检查且明确 (f038e5c)

### 家务/CI
- 测试：在生成的 YAML 中保留新的出站字段 (977ee82)
- 杂务：捆绑 Mihomo v1.19.35 并公开其新的出站字段 (5fecf1f)

---

为 amd64 和 arm64 提供了完整的 Linux 安装包。
每个捆绑包均包括面板、其固定的 Mihomo 核心和生命周期

<details><summary>查看原文</summary>

## Changes since v1.4.9

### Features
- feat: expose fake-ip-disable-mapping and align Snell with the official listener (3717371)
- feat: follow acme.sh 3.1.8 on key length and challenge server (f3e5eff)
- feat: 3x-ui-style tabbed add/edit dialog (0f09287)
- feat: add OpenVPN server egress (9c3d013)

### Fixes
- fix: keep node fields and REALITY seed across protocol switch (2c9468e)
- fix: stop EOF loop, quote YAML, cancel on CA back (a5deafd)
- fix: keep proxy fields on save, confirm before restoring, unstick move-down (2710c06)
- fix: increment the pull counter in one atomic statement (d22483d)
- fix: read 3x-ui quotas as bytes, not GiB (c5ff3c0)
- fix: treat the WARP account blob as a sensitive panel setting (bb2c9b8)
- fix: reset on the configured day in every month, and stop double-billing adopted connections (1f40119)
- fix: unique backup temp files and a cap on restore extraction (3ce9911)
- fix: never export port ranges or other users' credentials (809ec4b)
- fix: keep server-owned columns when a listener is edited (4c53104)
- fix: stop putting the session JWT in the OAuth redirect URL (e154aaa)
- fix: give every locale the dashboard keys used by the new overview (cc11a2f)
- fix: align metric cards and split their glyphs from navigation (40de3e6)
- fix: stop using a partial pacman upgrade to add dependencies (ac6d3f5)
- fix: split process memory by PSS instead of RSS (d1a8cc9)
- fix: do not export ShadowTLS for VMess/VLESS (0e3bff7)
- fix: skip protocols without certificate fields in batch cert apply (e48a8ad)

### Docs
- docs: show the generated web_path in install instructions (f456094)
- docs: make the AI install prompt check-first and unambiguous (f038e5c)

### Chore / CI
- test: keep the new outbound fields in the generated YAML (977ee82)
- chore: bundle Mihomo v1.19.35 and expose its new outbound fields (5fecf1f)

---

Complete Linux installation bundles are provided for amd64 and arm64.
Each bundle includes the panel, its pinned Mihomo core and lifecy

</details>

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.7.0-nightly.20261212.48947721407.1.g46ed8278a5bf`

发布时间：2026-12-12（11 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.7.0-nightly.20261212.48947721407.1.g46ed8278a5bf)

每晚构建身份（不稳定）。来源：46ed8278a5bfaaf09c818c95bcdfd01e856014b2
NIGHTLY.json SHA256：34b71c68a96c3c5423aeb1a96746ffb76ca5f7740f2aeef9d1e2450e9bdfbb78

<details><summary>查看原文</summary>

Nightly build identity (not stable). Source: 46ed8278a5bfaaf09c818c95bcdfd01e856014b2
NIGHTLY.json SHA256: 34b71c68a96c3c5423aeb1a96746ffb76ca5f7740f2aeef9d1e2450e9bdfbb78

</details>

---

### [laike9m/TheySay](https://github.com/laike9m/TheySay) `✅ 正式版` `v1.1.2`

发布时间：2026-12-12（14 小时前）｜ [查看 Release](https://github.com/laike9m/TheySay/releases/tag/v1.1.2)

### 他们说 v1.1.2

多列桌面仪表板，用于实时并排监控 Twitter / X 帐户、Threads 配置文件和 Discord 频道。

#### 功能和改进

- **将鼠标悬停在永久删除后 (`×`)，并带有平滑消失动画**：
  - 将鼠标悬停在 Twitter / X、Threads 和 Discord 上的任何时间线帖子气泡上，现在会在左上角显示一个圆形“×”按钮，而不会遮挡消息文本。
  - 单击“×”会播放平滑的淡入淡出、收缩和垂直折叠动画（也可以平滑折叠任何孤立的日期分隔符并尊重“首选减少运动”），同时立即从时间线中删除帖子（包括同一分钟合并的 Discord 气泡的所有组成消息）并更新未读徽章。
  - 在本地 SQLite 中永久记录已删除的帖子密钥（`target_keys.is_deleted = 1`，具有无缝 v1 → v2 架构迁移）和配置文件导出/导入（`deletedKeys`），因此删除的帖子在重新加载、帐户切换或未来的后台抓取时不会重新出现。

#### 下载

- **macOS（Apple Silicon `arm64` 和 Intel `x64`，已签名并经过公证）**：` TheySay-1.1.2-arm64.dmg`、` TheySay-1.1.2-x64.dmg`
- **Windows（`x64` 安装程序和便携式）**：` TheySay-Setup-1.1.2.exe`、` TheySay-Portable-1.1.2.exe`
- **Linux（`x64` AppImage 和 Debian/Ubuntu）**：` TheySay-1.1.2.AppImage`、`eysay_1.1.2_amd64.deb`

<details><summary>查看原文</summary>

### TheySay v1.1.2

Multi-column desktop dashboard for monitoring Twitter / X accounts, Threads profiles, and Discord channels side by side in real time.

#### Features & Improvements

- **Hover Permanent Post Deletion (`×`) with Smooth Disappear Animation**:
  - Hovering over any timeline post bubble across Twitter / X, Threads, and Discord now reveals a circular `×` button in the top-left corner without obscuring message text.
  - Clicking `×` plays a smooth fade, shrink, and vertical collapse animation (also smoothly collapsing any orphaned date divider and respecting `prefers-reduced-motion`) while immediately removing the post — including all constituent messages of a same-minute merged Discord bubble — from the timeline and updating unread badges.
  - Permanently records deleted post keys in local SQLite (`target_keys.is_deleted = 1` with seamless v1 → v2 schema migration) and Profile export/import (`deletedKeys`) so deleted posts never reappear across reloads, account switches, or future background scrapes.

#### Downloads

- **macOS (Apple Silicon `arm64` & Intel `x64`, signed & notarized)**: `TheySay-1.1.2-arm64.dmg`, `TheySay-1.1.2-x64.dmg`
- **Windows (`x64` Installer & Portable)**: `TheySay-Setup-1.1.2.exe`, `TheySay-Portable-1.1.2.exe`
- **Linux (`x64` AppImage & Debian/Ubuntu)**: `TheySay-1.1.2.AppImage`, `theysay_1.1.2_amd64.deb`

</details>

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.27.0`

发布时间：2026-12-12（3 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.27.0)

### 安全

- **自托管：** Node.js 在 2026 年 12 月安全版本中更新至 24.24.0，支持的最低版本提升至已修补的 24.x 和 26.x 版本。
- **自托管：** `CREDENTIAL_PROXY_BASE_URL` 必须是 HTTPS 或环回地址（本机），除非设置了 `CREDENTIAL_PROXY_ALLOW_INSECURE_HTTP=true`。请参阅凭证代理。
- 图表和产品卡内绘制的链接与普通 Markdown 链接一样通过相同的网址检查。
- 插件提交拒绝在查询字符串中携带凭据的 MCP 服务器 URL。
- `RAKAZO_NAV_LINKS` 路径拒绝百分比编码的双斜杠和反斜杠。
- 工作进程替换其心跳文件，而不是写入该路径上的任何内容。
- 人类可读的 CLI 输出剥离终端控制序列。
- 工具拒绝语句和秘密工具错误不会出现在工具完成日志中。

### 添加

- 使用设备代码从内联连接卡连接 GitHub，无需个人访问令牌。内置 GitHub 预设现在使用读/写端点。
- 新的远程 MCP 预设：DataForSEO 和 T3 代码。自托管部署也获得 Treg。机器人可以为您填写其 URL 的预设发布连接卡，例如 T3 代码。
- 当帐户提供 GPT-6.3 Astra 时，可以在 OpenAI API 密钥和 ChatGPT 登录连接上选择它。
- 打开**显示工具活动和思考**后，实时运行将每个推理步骤显示为折叠的**思考...**行，您可以展开。请参阅工具活动。
- 支持 MCP `2026-07-28` 的远程 MCP 服务器可以在聊天中询问其批准问题。
- CRM 直接打开到一个集合，标题中有一个切换器，可以删除列表和记录，并且可以在列之间拖动板卡。
- 空邮件、任务、CRM 和日历屏幕提供创建操作和 **询问机器人**。
- 差异和补丁附件显示为每个文件差异块。
- 在“设置”→“模型”中，每个模型行将其思维水平显示为徽章，您可以单击以更改它。
- 在消息中打开回复通知

<details><summary>查看原文</summary>

### Security

- **Self-host:** Node.js is updated to 24.24.0 for the December 2026 security release, and the supported minimum is raised to the patched 24.x and 26.x lines.
- **Self-host:** `CREDENTIAL_PROXY_BASE_URL` must be HTTPS or a loopback address (this machine) unless `CREDENTIAL_PROXY_ALLOW_INSECURE_HTTP=true` is set. See credential proxy.
- Links drawn inside charts and product cards pass the same web address check as ordinary Markdown links.
- Plugin submissions refuse MCP server URLs that carry credentials in the query string.
- `RAKAZO_NAV_LINKS` paths refuse percent-encoded double slashes and backslashes.
- The worker replaces its heartbeat file instead of writing through whatever sits at that path.
- Human-readable CLI output strips terminal control sequences.
- Tool refusal sentences and secret tool errors stay out of tool completion logs.

### Added

- Connect GitHub from an inline connect card with a device code, no personal access token needed. The built-in GitHub preset now uses the read/write endpoint.
- New remote MCP presets: DataForSEO and T3 Code. Self-hosted deployments also get Treg. Bots can post connect cards for presets whose URL you fill in, such as T3 Code.
- GPT-6.3 Astra can be selected on OpenAI API key and ChatGPT sign-in connections when the account offers it.
- With **Show tool activity and thinking** on, live runs show each reasoning step as a collapsed **Thinking…** row you can expand. See tool activity.
- Remote MCP servers that support MCP `2026-07-28` can ask their approval questions in chat.
- CRM opens straight into a collection with a switcher in the header, lists and records can be deleted, and board cards can be dragged between columns.
- Empty Mail, Tasks, CRM and Calendar screens offer a create action and **Ask a bot**.
- Diff and patch attachments show as per-file diff blocks.
- In Settings → Models, each model row shows its thinking level as a badge you can click to change it.
- Reply notifications open at the messa

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v3.0.2`

发布时间：2026-12-12（5 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v3.0.2)

## 特点

- **移除了六个世界：** `世界末日`、`大灾变`、`铁幕`、`文人`、`稀树草原`和`神话`。每张卡片都可以写有地点、前提或卡片的“背景故事”。 “wartime_spy”现在贯穿整个冷战时期，并涵盖了“iron_curtain”所做的事情。一张仍然命名已移除世界的卡片将其读取为未知密钥。 （#694）
- **四个世界成为前提：** `古代`、`自然`、`不可思议的力量`和`犯罪城市`。在一个地方旁边，一个前提没有带来生活事件清单。如果没有地点，列表就是“古代”，然后是“自然”，然后是“现代”。 “uncanny_powers”和“crime_city”在任何地方都可以“一起战斗”，除非“atlantis”也在她的世界中。 “crime_city”将中性或不存在的“risky”读取为“love”，并将“loves_stealing”读取为“true”，除非卡片上写的是“false”。 （#694）
- **`no_toilets`。** 一个带有“稀树草原”规则的新前提：没有厕所。剩下 80 个世界：56 个地点和 24 个场所。 （#694）
- **五个位置和八个前提。** 一个数组最多可保留五个位置和最多八个前提，单独计算。 （#694）
- **用户不在那里。** 当 26 种事件之一开始时，她的消息提示现在显示用户不在那里。对于其中 23 种，它还说她拿起电话告诉他们。当她与用户一起旅行时，提示保持不变。 （#693，#694）
- **人物卡1.7.2.** 与1.7.1仅在世界列表和上限上有所不同。 （#694）

## 文档

- 卡 1.7.2 文档、生活事件、API、BYOC、部署和模型配置文档以及迁移说明“v3-0-2-worlds-into-premises.md”。 （#695）

<details><summary>查看原文</summary>

## Features

- **Six worlds removed:** `doomsday_eve`, `cataclysm`, `iron_curtain`, `literati`, `savanna` and `mythology`. Each can be written with a place, a premise or the card's `backstory`. `wartime_spy` now runs through the Cold War and covers what `iron_curtain` did. A card that still names a removed world reads it as an unknown key. (#694)
- **Four worlds become premises:** `ancient`, `nature`, `uncanny_powers` and `crime_city`. Next to a place, a premise brings no life-event list. Without a place, the list is `ancient`'s, then `nature`'s, then `modern`'s. `uncanny_powers` and `crime_city` give `fighting_together` over any place, unless `atlantis` is also among her worlds. `crime_city` reads a neutral or absent `risky` as `love`, and reads `loves_stealing` as `true` unless the card writes `false`. (#694)
- **`no_toilets`.** A new premise that carries `savanna`'s rule: no toilets. 80 worlds remain: 56 places and 24 premises. (#694)
- **Five places and eight premises.** An array keeps up to five places and up to eight premises, counted separately. (#694)
- **The user was not there.** When one of 26 incident kinds starts, the cue for her message now says the user was not there. For 23 of those kinds it also says she picks up her phone to tell them. The cue is unchanged while she is travelling with the user. (#693, #694)
- **Character card 1.7.2.** It differs from 1.7.1 only in the world list and the caps. (#694)

## Docs

- The card 1.7.2 document, the worlds across the life-events, API, BYOC, deploying and model-config docs, and the migration note `v3-0-2-worlds-into-premises.md`. (#695)

</details>

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `84-12.51.0-prod.01`

发布时间：2026-12-12（9 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/84-12.51.0-prod.01)

*（原文，翻译暂不可用）*

- 适配 X 12.51.0-prod.01，保留 X 12.48 起的适配，移除更早版本的专用兼容逻辑。<br>
  Updated for X 12.51.0-prod.01. Version-specific support now starts at X 12.48.
- 扩展浏览历史、翻译、媒体下载和播放等功能的动态适配，减少 X 更新后因内部名称变化造成的失效。<br>
  Expanded automatic compatibility checks for browsing history, translation, media downloads and playback when X renames internal components.
- 修复译文下方原文多出附件短链接、同名图片同时保存时冲突，以及部分设备主题同步失败的问题。<br>
  Fixed extra media links below translations, filename conflicts during simultaneous image saves, and theme sync failures on some devices.
- 更新设置页和诊断分享。在 X 12.49 上新增平板首页换位、隐藏热点和保持话题暂停选项。<br>
  Updated settings and diagnostic sharing. On X 12.49, you can swap tablet Home columns, hide trends and keep topics paused.

你的 Star 是我持续适配和更新 XTQ 的最大动力。每一颗 Star 都是对我的鼓励！<br>
Your Star is my biggest motivation to keep XTQ compatible and up to date. Every Star is meaningful encouragement!
https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `ios/v3.6.0-build.244`

发布时间：2026-12-12（5 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/ios/v3.6.0-build.244)

*（原文，翻译暂不可用）*

## 3.6.0 — iOS build 244

### Fixes

- Show an update reminder when an older paired device reports without a sync version. (#3101)

<details>
<summary>中文变更日志</summary>

### 修复

- 当已配对的旧设备上报的信息缺少同步版本时，显示更新提示。（#3101）

</details>

Changelog files · English · 中文

Source commit `8550faaaac6e8e0c090706a4931c66413527fb86`

`UniClipboard.ipa` is signed for App Store Connect distribution.

IPA SHA-256 `8db4a00f31acd1a6f893304b558df01ca5c88f60e8aa21468d9457af1785fb62`

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `5149edf`

发布时间：2026-12-12（11 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/5149edf74c4efa45e241b5ac813657e585e6e7c6)

*（原文，翻译暂不可用）*

docs: 为 NETWORK,UDP,REJECT 规则补充说明注释

---

### [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) `✅ 正式版` `v1.6.2`

发布时间：2026-12-12（13 小时前）｜ [查看 Release](https://github.com/Panniantong/Agent-Reach/releases/tag/v1.6.2)

*（原文，翻译暂不可用）*

中文：

- 修好了几处安全问题：B站只打开真正的 B站短链接，不会再被借道去打开你电脑上的文件或内网地址；B站登录只用 Agent Reach 自己存的那一份，不会去读你自己浏览器里的登录。感谢一位私下报告问题的安全研究者。
- 11 月以来新装时专用浏览器装不上、只能退回用电脑上的 Chrome，这个问题修好了；之前没装上的，让 AI 重新装一次专用浏览器就行。
- B站扫码后其实没存下登录、领英中文页面查不到职位、雪球查不到北交所股票、YouTube 字幕内容缺失、V2EX 偶尔超时，这些都修好了。
- Windows 上不再弹出黑色窗口；中文 Windows 上输出不再乱码。

English:

- Several security issues are fixed: Bilibili opens only real Bilibili short links, so a crafted link can no longer make it open files on your computer or addresses on your local network; Bilibili login uses only Agent Reach's own saved login and never reads the logins in your own browser. Thanks to a security researcher who reported these privately.
- Since November, fresh installs of the dedicated browser failed and fell back to the Chrome on your computer. This is fixed; if yours didn't install, ask your AI to set up the dedicated browser again.
- Fixed: a Bilibili QR login that saved nothing, LinkedIn jobs on Chinese pages, Beijing exchange stocks on Xueqiu, missing YouTube subtitle text, and occasional V2EX timeouts.
- On Windows, no more black console windows popping up, and output no longer gets garbled on Chinese Windows.

中文（技术细节）：
- 安全（#1024）：B站 `b23.tv` 短链只解析 http(s) 且主机正好是 `b23.tv` 的链接，`file://`、本机和内网地址一律拒绝；bili-cli 运行时挡掉 browser-cookie3，只用 `~/.agent-reach/` 里存的登录（之前 Windows 上它能读到用户自己浏览器的 Cookie）；连接专用浏览器时只连我们自己的本机调试端口。
- 专用浏览器：CloakBrowser 安装时限定 `playwright<1.65`（cloakbrowser 0.6.3 用到的接口在 1.65 里删了）；已装坏的运行 `agent-reach browser setup --retry-cloak` 会自动修好（#1024）。安装超时时保留诊断信息（#899）。
- B站：扫码登录后上游存下的是空凭据时，从已连接的浏览器里复用 B站登录；复用不了时提示里点明上游问题 bili-cli#32（#914）。
- 领英、Instagram：测试并使用 OpenCLI 2.0.3，领英中文页面能查职位；Instagram 只在确实没登录时才要求登录（#934）。
- 雪球：920 开头的代码归到北交所（#924）；帖子先解码 HTML 实体再截断（#779）。
- YouTube：保留字幕原文、去掉字幕里的元数据（#864）；设置了 `SSL_CERT_FILE` 时 yt-dlp 也用它，公司代理后面能用（#849）。
- V2EX：urllib 超时后用系统 curl 重试一次（#902）。
- GitHub：仓库没有 README 时仍返回仓库信息（#908）。
- Windows：子进程窗口保持隐藏（#898）；输出编码不是 UTF-8 时 JSON 仍然正确（#911）；登录时的交互子进程强制 UTF-8（#925）。
- 说明书：会话里已经挂了 Agent Reach MCP 时直接用它（#1021）；新增

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.4.5-released`

发布时间：2026-12-12（11 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.4.5-released)

- 修复部分 Linux 和 macOS 环境下 `mineru server start` 启动失败的问题。若日志或锁文件先在 `umask 0002` 下创建了默认目录 `~/.mineru`，Doclib 现在会在保护或写入本机凭证前移除该目录的组写权限和其他用户写权限。
- 仅自动调整当前用户拥有的默认目录。显式指定 `MINERU_HOME` 或 `MINERU_CONFIG`、默认目录是符号链接，或仅通过环境变量提供凭证且没有配置文件时，保留原目录权限。凭证文件的权限检查保持不变。

<details><summary>查看原文</summary>

- Fixed a `mineru server start` failure on Linux and macOS when logs or locks created the default `~/.mineru` directory under `umask 0002`. Doclib now removes group and other write permissions from that directory before protecting or storing local credentials.
- Automatic permission changes apply only to the current user's default directory. Doclib leaves directory permissions unchanged for explicit `MINERU_HOME` or `MINERU_CONFIG` paths, a symlinked default directory, and environment-only credentials with no config file. Credential file checks remain in place.

#5874 · Full changelog

</details>

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.5-beta.5`

发布时间：2026-12-12（3 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.5-beta.5)

## 有所闻 NewsNook v1.9.5-beta.5

### 视频播放器
- 新增播放器操作面板与读数显示（时间线值统一走 useTimelineValue，读数与播放状态同步）
- 悬浮窗手势与会话宿主收敛：横滑 seek、双击、倍速、长按、逐帧与交接均有回归测试覆盖
- 播放器 chrome 与悬浮窗样式统一

### 其它
- 版本号 1.9.5-beta.5

---

### [z-mio/ParseHub](https://github.com/z-mio/ParseHub) `✅ 正式版` `v2.4.10`

发布时间：2026-12-12（2 小时前）｜ [查看 Release](https://github.com/z-mio/ParseHub/releases/tag/v2.4.10)

*（原文，翻译暂不可用）*

*  fix: 还原正文 t.co 链接

---

### [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) `✅ 正式版` `v2.2.10`

发布时间：2026-12-12（2 小时前）｜ [查看 Release](https://github.com/z-mio/parse_hub_bot/releases/tag/v2.2.10)

*（无更新说明）*

---

### [xykt/IPQuality](https://github.com/xykt/IPQuality) `📝 提交` `a859d1a`

发布时间：2026-12-12（7 小时前）｜ [查看提交](https://github.com/xykt/IPQuality/commit/a859d1aceac4142ddea5fa0b65574bc17af4c732)

*（原文，翻译暂不可用）*

Update ip.sh

---

### [xykt/NetQuality](https://github.com/xykt/NetQuality) `📝 提交` `1bcf87d`

发布时间：2026-12-12（7 小时前）｜ [查看提交](https://github.com/xykt/NetQuality/commit/1bcf87dbc8aeb62889d288a950d275eb2a8433b3)

*（原文，翻译暂不可用）*

Update license

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `72df686`

发布时间：2026-12-12（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/72df6861d28ae75115f55c239a5cf0e6ddc27ddc)

搬迁 2026-05 等 6 个区块到分册（README 减至 487,333 字节）

---

### [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) `🧪 测试版` `v2.6.0-rc`

发布时间：2026-12-12（6 小时前）｜ [查看 Release](https://github.com/clash-verge-rev/clash-verge-rev/releases/tag/v2.6.0-rc)

## v2.6.0

- **Mihomo 内核升级至 v1.19.35**

 修复问题 

- 修复「外部控制器」复制成功的提示一闪而过
- 修复订阅的规则、代理组、节点编辑器快速连续操作时条目可能重复或错位
- 修复订阅切换期间离开页面后，最后选择的订阅可能未生效
- 修复检测更新后又发布新版时，应用内更新失败
- 修复关闭「自动检查更新」后，手动检查更新时弹窗空白
- 修复订阅响应过大导致内存占用过高，限制单次下载为 4 MiB
- 修复服务端文件名无效时导入的订阅名称为空
- 修复全局模式默认停在 `DIRECT` 或 `REJECT` 导致流量未经代理，现自动切换到第一个策略组
- 修复订阅中未加引号的 REALITY `short-id`（如 `1234e123`）被误读为数字，导致订阅无法启用
- 修复订阅中唯一的代理组名为 `GLOBAL` 或没有代理组时，规则模式下代理页面显示「未获取到代理信息」
- 修复窗口较窄时，首页「当前节点」卡片中过长的节点名把延迟标签挤出卡片
- 修复断开链式代理时清空已选节点，导致再次连接需要重新选择
- 修复「连接」页表格排序时表头换行、标题位置跳动
- 修复「TUN 设置」未手动保存时，界面显示的默认 MTU 1500 未生效
- 修复连接详情较窄时操作按钮偏离右侧
- 修复「链式代理」节点列表按名称排序，未保持订阅中的节点顺序
- 修复规则模式下 Muse AI 解锁检测显示错误的出口地区
- 修复使用系统代理或本地代理认证时首页 IP 信息显示直连地址或报错
- 修复打开「链式代理」时自动对全部节点发起延迟测试

** Windows**

- 修复 Windows 普通用户因权限不足无法开启「开机自启」

** macOS**

- 修复 macOS TUN 模式下原有 DNS 被清除、关闭后 DNS 未恢复及联网后设置未生效
- 修复 macOS 断网时误报代理已回退直连，恢复联网后自动重试系统代理
- 修复 macOS 切换主题后标题栏保留原有深浅色

** Linux**

- 修复 Linux OpenRC 环境下服务安装失败
- 修复 Linux 左键点击托盘图标时无法唤回主窗口

 新增功能 

- 新增连接页面按网络协议（TCP/UDP）筛选连接
- 新增从连接详情设置域名、进程或源／目标 IP 规则，支持识别主域、匹配子域、自定义 IP 网段及修改已有规则
- 新增规则模式下在规则流量未经过的代理组选节点时，自动将首个包含该组的 `select` 代理组切换到该组，可在「杂项设置」关闭

 优化改进 

- 优化设置页打开时的开销：布局设置弹窗首次打开时才加载图标
- 优化连接、规则和日志筛选：切换页面后保留过滤条件
- 优化全局模式代理列表：仅显示 `GLOBAL` 节点，选中其中的策略组时才显示该组
- 优化设置页开关和选项所在行的鼠标悬停高亮，便于对应说明与控件
- 优化首页「当前节点」卡片：按规则指向的代理组逐级显示和切换实际生效的节点，选中后下拉菜单自动收起
- 优化延迟测试：节点超时后自动重测一次再显示结果，减少网络波动造成的误报

** Windows**

- 优化 Windows 升级安装时自动重装已安装的服务并保留启停设置，重装失败时提示

** macOS**

- 优化 macOS TUN 模式的系统 DNS，增加阿里和 Cloudflare 地址

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `de66f24`

发布时间：2026-12-12（39 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/de66f24e151d30080030faa18b2da4d471355f47)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [SagerNet/sing-box](https://github.com/SagerNet/sing-box) `🧪 测试版` `v1.15.0-beta.1`

发布时间：2026-12-12（12 小时前）｜ [查看 Release](https://github.com/SagerNet/sing-box/releases/tag/v1.15.0-beta.1)

*（原文，翻译暂不可用）*

## :memo: Release Notes

* Add IKEv2 client and server support **1**
* Improve MASQUE client interoperability **2**
* Fixes and improvements

**1**:

The new IKEv2 Client and IKEv2 Server endpoints provide IKEv2/IPsec VPN support. The new IKEv2 DNS server uses DNS settings provided by the VPN server.

**2**:

The MASQUE Client now supports static tunnel addresses and new protocol options for compatibility with more servers.

---

### [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) `✅ 正式版` `v1.19.35`

发布时间：2026-12-12（10 小时前）｜ [查看 Release](https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.35)

*（原文，翻译暂不可用）*

* 02415211 feat: allow disable redir-host mapping in fake-ip mode (#3496) by @i40e
* 72214858 feat: allow configuring XHTTP HTTP/2 stream receive window (#3331) by @塵
* c7af25ce feat: add WebSocket support to GOST relay (#3507) by @ztywyj
* d569d9eb feat: support optional userkey for Snell v6 outbound (#3460) by @CatMsg

## BUG & Fix
* 0976eb6a fix: PROCESS-NAME/PROCESS-PATH rules miss when any process exits during the /proc search on Linux by @SoulOriginal
* 100ff73a fix: correct msftncsi hostname typo in default fake-ip-filter (#3481) by @Livy Yao
* 12b81d46 fix: use correct format verb for subscription-userinfo parse errors (#3455) by @AaronChen0
* 184857ce fix: ss none packet write by @wwqgtxx
* 2be2f089 fix: skip expired entries when picking reusable connections for xhttp (#3479) by @Esko Mobius
* 4b229ff6 fix: converter keep IPv6 Hysteria2 links with port hopping (#3610) by @AresWei
* 4ffa6eea fix: validate websocket upgrade and Hijacker before writing 101 (#3538) by @Iaroslav
* 53f61d42 fix: avoid xhttp init panic when the system clock is wrong (#3521) by @Bukely_
* 5807ee08 fix: forget in-flight dns lookups on ResetConnection (#3533) by @Abhijeet Chugh
* 7e73a944 fix: ShadowTLS v2 not work with X25519MLKEM768 by @wwqgtxx
* 87e08489 fix: pass valid rAddrPort in Tailscale SystemPacketListener (#3535) by @Chenx Dust
* 88001617 fix: apply ech-opts in tuic outbound dial (#3564) by @Henglie
* 8fd76679 fix: decode Hysteria2 URI userinfo in converter (#3575) by @NIKOLYA PRODIGY
* af0c8cd6 fix: avoid DIRECT UDP self-loop on source port collision (#3616) by @ayanami-desu
* ba0cfd09 fix: reset hysteria defragger when FragCount does not match (#3537) by @Iaroslav
* cb807392 fix: keep snell inbound records in sync across read deadlines (#3597) by @Henglie
* dd74780d fix: close the outbound when smux options are invalid (#3517) by @lovitus
* faf5a5e0 fix: do not cache zero-byte closed connections in sniffer skipList (#3550) by @semanym
* fc3bd703 fix: always convert domai

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.12.1-release`

发布时间：2026-12-12（5 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.12.1-release)

*（原文，翻译暂不可用）*

### 更新内容

- feat: 资讯AI解读导出/分享按钮改为实体按钮样式 (4a8c057)
- feat: 追问输入区按钮右侧等高布局，统一弹窗按钮配色 (d3ad250)
- fix: 追问按钮等高改用 height:auto + flex stretch，覆盖 naive-ui 固定高度 (b79d582)

**完整变更**: v2026.12.11.3-release...v2026.12.12.1-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.12-8853.ge04551e`

发布时间：2026-12-12（6 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.12-8853.ge04551e)

*（原文，翻译暂不可用）*

Source commit: e04551e791ff2084b76a4d90e06b637c30e8c64b

Changes since v2026.12.12-8852.gee50293:
- e04551e feat: restore route (#24219)

---

### [fw876/helloworld](https://github.com/fw876/helloworld) `✅ 正式版` `v198.7`

发布时间：2026-12-12（4 小时前）｜ [查看 Release](https://github.com/fw876/helloworld/releases/tag/v198.7)

*（原文，翻译暂不可用）*

# helloworld v198.7

Changes since v198.6:

- luci-app-ssr-plus: bump version to v198.7 (`54a582f`)
- luci-app-ssr-plus: verify Google connectivity with HTTPS generate_204 (`4b5fbf0`)
- ipt2socks: defer TCP accept and use TLS SNI for SOCKS5 CONNECT (`7256289`)
- luci-app-ssr-plus: defer TCP accept for Xray SOCKS5 with IPv6 enabled (`5610316`)
- Merge pull request #2102 from angryyogurt/fix-concurrent-restart-and-chinaipset (`8285189`)
- ci: Upgrade Node.js from 20 to 24. (`95563ee`)
- luci-app-ssr-plus: fix: correct legacy mux placement and unify mux handling (`66d350b`)
- luci-app-ssr-plus: fix concurrent restart race and chinaipset reload (`ed07002`)
- luci-app-ssr-plus: fix: clean up leftover ipsets on stop (`a42a911`)
- luci-app-ssr-plus: feat: move multiplex to outbound settings for newer Xray (`9b489df`)
- luci-app-ssr-plus: feat: support flattened outbound format for vmess/vless (`f06a6b8`)
- luci-app-ssr-plus: add IPv6 proxy support for ip6tables (`b719f62`)

Packages:
- luci-app-ssr-plus
- xray-core
- mihomo
- luci-i18n-ssr-plus-zh-cn
- dns2tcp
- ipt2socks
- lua-neturl

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.12-8853.ge04551e` | 正式版 | 2026-12-12 | 6 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-12 | 39 分钟前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.10` | 正式版 | 2026-12-12 | 2 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.10` | 正式版 | 2026-12-12 | 2 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.5-beta.5` | 测试版 | 2026-12-12 | 3 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.27.0` | 正式版 | 2026-12-12 | 3 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.7` | 正式版 | 2026-12-12 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-12 | 4 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.5.0` | 正式版 | 2026-12-12 | 4 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.12.1-release` | 正式版 | 2026-12-12 | 5 小时前 |
| [M87shaonv/workdaddy-M87](https://github.com/M87shaonv/workdaddy-M87) | `v5.2.0.11` | 正式版 | 2026-12-12 | 5 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `ios/v3.6.0-build.244` | 测试版 | 2026-12-12 | 5 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.89.0` | 正式版 | 2026-12-12 | 5 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v3.0.2` | 正式版 | 2026-12-12 | 5 小时前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.6.0-rc` | 测试版 | 2026-12-12 | 6 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.4` | 测试版 | 2026-12-12 | 6 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-12-12 | 7 小时前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-12-12 | 7 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `84-12.51.0-prod.01` | 正式版 | 2026-12-12 | 9 小时前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.35` | 正式版 | 2026-12-12 | 10 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.5-released` | 正式版 | 2026-12-12 | 11 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-12 | 11 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0-nightly.20261212.48947721407.1.g46ed8278a5bf` | 测试版 | 2026-12-12 | 11 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-beta.1` | 测试版 | 2026-12-12 | 12 小时前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.2` | 正式版 | 2026-12-12 | 13 小时前 |
| [windmill-labs/windmill](https://github.com/windmill-labs/windmill) | `v1.908.1` | 正式版 | 2026-12-12 | 13 小时前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.2` | 正式版 | 2026-12-12 | 14 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.9` | 正式版 | 2026-12-12 | 16 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-12 | 17 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.42` | 正式版 | 2026-12-12 | 17 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.513` | 正式版 | 2026-12-12 | 17 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-12 | 18 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.13.0-dev.1` | 测试版 | 2026-12-12 | 18 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.13.0-rc.1` | 测试版 | 2026-12-12 | 19 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-12 | 20 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-11 | 21 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.1` | 正式版 | 2026-12-11 | 1 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.2.3` | 正式版 | 2026-12-11 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.25` | 正式版 | 2026-12-11 | 1 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-12-11 | 1 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.6-pre.3+1` | 测试版 | 2026-12-11 | 1 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-11 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3431` | 测试版 | 2026-12-11 | 1 天前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.3.1` | 正式版 | 2026-12-11 | 1 天前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-12-11 | 1 天前 |
| [gethomepage/homepage](https://github.com/gethomepage/homepage) | `v2.10.0` | 正式版 | 2026-12-11 | 1 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-12-11 | 1 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.1` | 正式版 | 2026-12-10 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.7` | 正式版 | 2026-12-10 | 2 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `127-1.2.7` | 正式版 | 2026-12-10 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1` | 正式版 | 2026-12-10 | 2 天前 |
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | `v2` | 正式版 | 2026-12-10 | 2 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1152` | 测试版 | 2026-12-10 | 2 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.11` | 正式版 | 2026-12-10 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-10_04-51` | 正式版 | 2026-12-10 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.334` | 正式版 | 2026-12-10 | 2 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.1.0` | 正式版 | 2026-12-09 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.28.0` | 正式版 | 2026-12-09 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc06` | 测试版 | 2026-12-09 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.3` | 测试版 | 2026-12-09 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.4` | 正式版 | 2026-12-09 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4` | 正式版 | 2026-12-09 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-12-09 | 3 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `2500` | 正式版 | 2026-12-09 | 3 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.3` | 正式版 | 2026-12-09 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-09 | 3 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-09 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.136` | 正式版 | 2026-12-09 | 3 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 4 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 4 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 4 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 4 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 5 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 5 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 5 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 5 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 5 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 6 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 6 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 6 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 6 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 6 天前 |
| [qd-today/qd](https://github.com/qd-today/qd) | `20261206` | 正式版 | 2026-12-06 | 6 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 7 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 7 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 8 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 8 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 8 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 8 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 9 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 9 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 9 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 9 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 10 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 10 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 10 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 10 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 10 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 10 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 11 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 11 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 11 天前 |
| [activepieces/activepieces](https://github.com/activepieces/activepieces) | `0.94.0-hotfix.1` | 正式版 | 2026-12-01 | 11 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 11 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 11 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 12 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 14 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 15 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 15 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 16 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 16 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 16 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 16 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 16 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 17 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 17 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 17 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 19 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 20 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 20 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 21 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 22 天前 |
| [HughRyu/SignMate](https://github.com/HughRyu/SignMate) | `v0.1.42` | 正式版 | 2026-11-20 | 22 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 24 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 25 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 27 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 28 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 29 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 29 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 1 个月前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 1 个月前 |
| [linkwarden/linkwarden](https://github.com/linkwarden/linkwarden) | `v2.17.0` | 正式版 | 2026-11-10 | 1 个月前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 1 个月前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 1 个月前 |
| [Yzz1994/sb-signin](https://github.com/Yzz1994/sb-signin) | `v1.0.9` | 正式版 | 2026-11-10 | 1 个月前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 1 个月前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 1 个月前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 1 个月前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 1 个月前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 1 个月前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 个月前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 个月前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 个月前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 个月前 |
| [qiye45/wechatDownload](https://github.com/qiye45/wechatDownload) | `5.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 1 个月前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 2 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 2 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [sissbruecker/linkding](https://github.com/sissbruecker/linkding) | `v1.47.0` | 正式版 | 2026-09-13 | 3 个月前 |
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
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 6 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 6 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 6 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 6 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 8 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 9 个月前 |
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
| [amazingcoderpro/rss-recomanded](https://github.com/amazingcoderpro/rss-recomanded) | — | 提交 | 2024-08-29 | 2 年前 |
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