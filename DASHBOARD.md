# ⭐ Star 动态看板

> 生成时间：2026-11-03 15:40:32 UTC ｜ 共 199 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（21）

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `📝 提交` `1af2d41`

发布时间：2026-11-03（2 小时前）｜ [查看提交](https://github.com/yt1988/who-are-you/commit/1af2d41ed13fc110b50125396a48f930185c8469)

*（原文，翻译暂不可用）*

In-app browsers named above the portrait, run time counted, desktop layout shift fixed

---

### [DimensionDev/Flare](https://github.com/DimensionDev/Flare) `✅ 正式版` `1.8.0`

发布时间：2026-11-03（3 分钟前）｜ [查看 Release](https://github.com/DimensionDev/Flare/releases/tag/1.8.0)

*（无更新说明）*

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `8dcd7f7`

发布时间：2026-11-03（14 分钟前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/8dcd7f7a4e12bafb7b93b0255faaad83e45f3241)

*（原文，翻译暂不可用）*

docs: retain full sanitized Windows deployment case as S10

---

### [yagay/ListCleaner](https://github.com/yagay/ListCleaner) `✅ 正式版` `v1.6.47`

发布时间：2026-11-03（8 小时前）｜ [查看 Release](https://github.com/yagay/ListCleaner/releases/tag/v1.6.47)

# 列表清理 / List Cleaner 1.6.47

版本码 / Version code: 72
Xposed Hook compatibility: 72
上一正式版 / Previous stable release: v1.6.46 (2026-10-25)
版本范围 / Changes since: v1.6.46...main

## 中文

- **新的控制与清理导航**：底部统一为 **控制 / 清理 / 设置**；清理页内部切换 **Entry / Component**。移除同一功能的重复独立页面，统一分类选择、应用列表、图标、过滤、长按菜单、确认修改与返回逻辑。Quick access 中的 Entry 与 Component 现在与真实目标一致。
- **控制主页与分类开关**：将模块状态入口放到控制主页，点击进入兼容性详情；清理管理集中展示入口和组件两组清理分类。支持搜索、启用/禁用筛选、全部启用/全部禁用与确认保存。“禁用清理”不会自动删除规则，也**不等于**真正禁用或恢复 Android 组件。
- **默认与独立清理方式**：默认清理方式移到“控制 → 清理管理 → 入口清理”顶部；各 Entry 分类可继承默认方式或单独设置“隐藏已选 / 只显示已选 / 全部显示”。清理方式与分类启用/禁用分别管理，多空间配置保持独立。
- **Entry 与 Component 混合常用分类**：控制主页可自由添加、移除和交错排序两类分类；添加弹窗与 Cleanup 共用分类图标及选中样式。默认显示四项，可展开全部；点击直接打开相应分类。置顶顺序属于本地界面设置，不纳入规则备份。
- **系统入口清理结构重整**：统一 Open、Share、Multi Share 等类型敏感入口的管理与 MIME/文件类型入口；整合打开文档、保存文档、内容选择、存储提供器及存储位置等相关列表，并将 Settings Apps 与 Notification Channels 纳入 Entry 一侧的共同分类管理。按分类清理只处理支持的系统候选或展示结果，不卸载应用或删除文件。
- **分享与快捷方式**：改善 Direct Share 的只读探测、MIME 类型处理、已观察与历史候选区分，以及 Launcher 长按快捷方式的发现和刷新；仅在对应系统返回路径中应用支持的过滤，不把推测候选当作实际菜单，也不保存联系人或会话正文。
- **系统预览与真实页面跳转**：改进眼睛预览、原生 Android Intent/Role/Settings 页面跳转与错误页回退；将 API 候选、运行时 Hook 返回、已启用服务和历史观察分开标识。支持基于选择情景验证，并区分已确认与估计结果；不保证厂商界面的最终显示与框架返回完全相同。
- **组件及通知管理**：完善 Launcher、磁贴、小部件、快捷方式创建入口、设备控制和账户认证器等 Root 组件的发现、操作保护、系统状态回读与持久策略校正；通知应用/频道规则统一进入应用列表与明细，保留独立规则、锁定和刷新。隐藏通知显示**不会**改变频道重要性或取消系统已投递通知。
- **稳定性与性能**：为易失败的 AOSP Hook 适配增加进程级熔断及安全回退，改进扫描、缓存、批量读取、页面切换和权限/多空间处理，降低异常 Hook 引发的重复崩溃和无效扫描风险。
- **界面、文档与测试**：统一扁平 Material 3 列表、分类图标和操作状态；更新 App 内中英文说明、README、LSPosed 文档、AOSP 与预览契约，并扩展分类、导航、混合常用项、系统预览和 Hook 回归测试。

### 升级说明

- 本版 Hook 兼容号由 **70 升为 72**。安装升级后如模块提示旧 Hook 仍在运行，请按 LSPosed/Root 管理器要求重启相关进程或设备并检查“控制 → 模块状态”。
- LSPosed 过滤与 Root 组件禁用是两种机制。**卸载 App 或清除数据不会自动重新启用已通过 Root 禁用的系统组件**；操作前建议备份并核对组件状态。
- 系统选择器、厂商定制菜单、服务权限与 Android 多空间可能影响实际结果；CI 编译通过不代表所有设备的系统菜单均已完成实机验证。
- 正式版使用固定发布签名；不同签名的 Debug APK 可能无法覆盖安装。新版本发布前请备份规则。

本次汇总自 **v1.6.46** 以来的 **1230** 个开发提交（其中 1229 个非合并提交）。完整逐条记录 · GitHub 全部提交对比。

---

<details><summary>查看原文</summary>

## English

- **Controls/Cleanup navigation:** Bottom navigation is now **Controls / Cleanup / Settings**, with **Entry / Component** editors inside Cleanup. Consolidated duplicate screens and shared category pickers, app rows, icons, filters, long-press actions, draft confirmation and navigation behavior. Quick access labels now match their actual destinations.
- **Controls and cleanup switches:** Module status moved to the Controls home and opens compatibility details. Cleanup management groups Entry and Component categories with search, enabled/disabled filters, Enable all / Disable all and explicit confirmation. Disabling a cleanup category **does not** delete rules or directly disable/restore an Android component.
- **Default and per-category methods:** The default cleanup method appears at the top of Controls → Cleanup management → Entry cleanup. Each Entry kind may inherit or override Hide selected / Show selected only / Show all, independently from its cleanup enable/disable switch and other user spaces.
- **Mixed Entry/Component favorites:** Add, remove and interleave either category type on Controls. Favorite pickers reuse Cleanup icons and selection rows; long-press reorders or removes; the compact four-item preview can expand. Items open their precise category. UI pin ordering is not included in rule backups.
- **Entry cleanup consolidation:** Reworked Open, Share and Multi Share type-sensitive flows and MIME/file-type entry points. Consolidated document open/save/content selection, storage providers/roots and related lists. Settings Apps and Notification Channels now appear on the Entry side through unified category management. These cleanup rules do not uninstall apps or delete files.
- **Direct Share and launcher shortcuts:** Improved read-only discovery, MIME-aware handling, runtime-versus-history provenance, refresh and shortcut observation. Only supported system return paths are filtered; discovered candidates are not guaranteed to be in the final

</details>

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `73-12.40.0-prod.01`

发布时间：2026-11-03（1 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/73-12.40.0-prod.01)

*（原文，翻译暂不可用）*

# XTQ 12.40.0-prod.01 (73)

- 适配 X 12.40.0-prod.01，更新浏览历史、自动翻译、原图与视频下载、最高画质、停止自动连播、广告过滤和自动刷新控制。<br>
  Supports X 12.40.0-prod.01 with updated browsing history, automatic translation, original-image and video downloads, highest-quality playback, stop-auto-advance, ad filtering and automatic refresh control.
- 修复新版原图识别、媒体浏览历史记录及详情页广告过滤。<br>
  Fixes original-image recognition, media browsing-history recording and ad filtering in post details for the new X version.
- 新增已完成译文复用，减少进入详情、查看图片或视频以及切页返回时的重复自动翻译；保留原文切换与目标语言选择。<br>
  Reuses completed translations to reduce repeated automatic translation when opening details, viewing images or videos, and returning from other pages; original-text and target-language choices remain available.
- 新增版本不匹配警示，在设置中标明适配版本与当前 X 版本，提醒匹配版本后再反馈。<br>
  Adds a version-mismatch warning in Settings showing the supported and installed X versions, with a reminder to match versions before reporting issues.

你的 Star 是我持续适配和更新 XTQ 的最大动力。每一颗 Star 都是对我的鼓励！<br>
Your Star is my biggest motivation to keep XTQ compatible and up to date. Every Star is meaningful encouragement!

项目 / Project: https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

交流群 / Group: https://t.me/XTQ_Offical
发布频道 / Release channel: https://t.me/zhongjitianqianguai3

---

### [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) `✅ 正式版` `v1.4.4`

发布时间：2026-11-03（4 小时前）｜ [查看 Release](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.4)

*（原文，翻译暂不可用）*

The biggest openGym yet: a fresh look, Modules to switch off what you don't use, every set against last time, and openGym is coming to Google Play (closed test, join below).

**Google Play testers wanted:** join https://groups.google.com/g/opengym-testers/about, then opt in at https://play.google.com/apps/testing/ch.duartesantos.opengym. Google lets us go public after 12 testers for 14 days.

**Which APK?** `openGym-1.4.4.apk` (Standard, 180 px animations), `openGym-Plus-1.4.4.apk` (240 px), `openGym-HD-1.4.4.apk` (360 px). Same app and key: each installs over another and keeps your data. Checksums in SHA256SUMS.

**Modules: as much app as you want.** Settings → Modules switches whole parts of openGym on and
off: Effort, Plates and warm-ups, Strength levels, Form videos, Watch, Gym check-in, Body, Health,
Motivation, the AI Coach, Integrations and Seasonal themes. Pick Just training, Training and body or
Everything, or flip them one by one. A module that's off is gone from Home, Stats, Settings and the
search, and stops its notifications; health sync, the watch, webhooks and Coach reviews pause until
it's back. Nothing is ever deleted, and everything stays on after the update. New profiles get the
choice on their first screen. The idea came from seals187 and Shadowbyte on Discord.

**Integrations, all in one place.** Settings → Integrations is a short list of what openGym can
talk to, each with whether it's on and the one thing to do next: Apple Health or Health Connect
(their switches moved here from Data & backup, which still has a way in), the Hevy and file imports,
the CSV export, the Coach and the MCP server. Nothing new talks to anything until you switch it on,
and a card only shows where it can do something. Garmin, COROS, Polar, Fitbit, Samsung Health, Oura,
Withings and Renpho get an honest "works with": they reach openGym through Apple Health or Health
Connect, no fake Connect button.

**Webhooks** (self-hosted, `INTEGRATIONS=webhook`). Tell Home Assistant

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.12.5`

发布时间：2026-11-03（4 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.12.5)

**简体中文** · English

本次更新集中在两件日常的事：复制出去的批注图是否清楚，以及在 macOS 上程序是否稳。界面同时加入繁體中文。

- **复制带批注的图片不再被压缩**：宽图按原始像素导出，左侧批注栏、字号、编号与间距随原图同比例放大，放大后仍与原图对齐（#42）。新生成的标注预览改用无损 PNG，此前保存的 JPEG 预览仍可正常打开。
- **JSON 附件按第一条批注命名**：导出的 JSON 与配套图片以第一条批注意见作为文件名，在文件夹里一眼就能找到对应的问题（#38）。
- **新增繁體中文界面**：界面语言在简体中文、English 之外增加繁體中文，感谢 #43 的贡献。选择「跟随系统」时，按系统使用的汉字字形自动选择简繁体。
- **修复 macOS 菜单栏相关的退出与误触**：点击菜单栏图标（包括键盘、触控板等非鼠标事件）不再退出；鼠标滑过菜单时不再误触截图；长截图过程中关闭窗口或切换页面导致的闪退也已修复（#11、#41、#44）。
- **手动长截图不再误报超时**：连续滚动时如果画面采集变慢（例如在较慢的机器或远程桌面上），不会再被误报「画面采集超时」而中断；回调确实丢失时仍会照常提示。
- **本地通信与程序内更新更严格**：桌面程序与命令行、连接器之间的本地通信增加每轮随机凭据与操作系统身份核验，其他程序无法冒充调用；程序内更新只接受可信发布者签名、且证书指纹匹配的安装包（#8）。当前版本尚未配置发布者证书，因此在程序内检查到新版本时会打开下载页，由你手动下载安装。
- **连接器更新到 0.2.1**：连接器与配套 Skills 的交付标识统一；补充在远程 SSH 环境中通过文件往返使用本地 EditHere 的步骤（#34）。

反馈格式 `feedback-minimal-4`、工程格式与 CLI、Skill 契约保持不变，安装与更新方式也不变。

提供 Windows 安装器与免安装 ZIP、macOS 通用 DMG、Linux AppImage，以及离线 Web 与 Web Agent 包。请完整安装或解压，保留随包运行库及插件。

---

<details><summary>查看原文</summary>

## English

This update is about two things you meet every day: whether the annotated image you copy stays sharp, and whether the app stays up on macOS. The interface also gains Traditional Chinese.

- **Annotated copies keep their pixels**: wide screenshots are exported at their original size, and the annotation sidebar, text, numbering and spacing scale with the image so they stay aligned (#42). New annotation previews are lossless PNG; JPEG previews saved earlier still open.
- **JSON attachments take the first comment as their name**: the exported JSON and its image are named after the first comment, so a folder of feedback points straight at the problem (#38).
- **Traditional Chinese interface**: the interface language list now offers 繁體中文 next to Simplified Chinese and English, thanks to the contribution in #43. With "Follow system", the script your system writes in decides between the two Chinese interfaces.
- **Fix macOS menu bar exits and stray captures**: clicking the menu bar icon no longer closes the app, including keyboard and trackpad events that are not mouse clicks; moving the pointer across the menu no longer starts a capture; and a scrolling capture no longer crashes when a window closes or a page changes while it runs (#11, #41, #44).
- **Manual scrolling capture no longer reports a false timeout**: when frames arrive slowly during continuous scrolling (a slow machine or a remote desktop, for example), the capture is no longer interrupted by a "capture timed out" notice; a genuinely missing frame callback still reports as before.
- **Stricter local communication and in-app updates**: the desktop app now checks a per-run credential and the operating-system identity of local callers from the CLI and the connector, so another program cannot impersonate them; in-app updates only accept an installer signed by a trusted publisher whose certificate fingerprint matches (#8). No publisher certificate is configured for this version, so checking for updates o

</details>

---

### [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) `📝 提交` `bce4882`

发布时间：2026-11-03（4 小时前）｜ [查看提交](https://github.com/JushiZen/Nimbus.Player/commit/bce4882339beab68b6c29e0f6ec314a4398d5275)

*（原文，翻译暂不可用）*

docs: auto-update contributor avatars

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `a65d318`

发布时间：2026-11-03（2 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/a65d318a6379d8286775ed2e9a3db0c92eae01e2)

*（原文，翻译暂不可用）*

refactor: QUIC 屏蔽改用 geolocation-!cn 并默认关闭，移除 cn_additional

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.1.6-released`

发布时间：2026-11-03（3 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.1.6-released)

*（原文，翻译暂不可用）*

MinerU 4.1.6 improves PDF footnote formulas and removes duplicate nested text regions.

- Preserve formulas and formula numbers inside footnotes so they reach formula recognition and native-text filling with the correct identity.
- Remove fully contained text boxes with the same category while retaining the outer region and reading order.
- Share layout postprocessing between the ONNX and Torch backends, including formula protection and text deduplication.
- Upgrade the DocVortex dependency to `>=0.6.12,<0.7`.
- Add project badges to the Chinese and English documentation homepages.

Upgrade with `pip install -U "mineru==4.1.6"`.

Full changes: https://github.com/opendatalab/MinerU/compare/mineru-4.1.5-released...mineru-4.1.6-released

---

### [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) `🧪 测试版` `4.3.0-beta04`

发布时间：2026-11-03（7 小时前）｜ [查看 Release](https://github.com/T8RIN/ImageToolbox/releases/tag/4.3.0-beta04)

*（原文，翻译暂不可用）*

* Added ability to search through media library in assistant if semantic search is enabled
* Added ability to enable opaque background in image viewer and improved image viewer layout by #3270
* Added ability to enable extended AMOLED theming by #3271
* Added Short and Long side anchors for flexible resize type by #3279
* Added ability to reorder favorite tools by #3285
* Added ability to retain zoom in image preview by #3282
* Added setting to remember last used image preview state
* Added ability to create full backup in settings by #3286
* Added favorites and recycle bin for media by #3278
* Fixed filename numbering and incorrect deleted count after batch processing by #3274
* Updated AVIF and JXL coders by #3273
* Improved eyedropper in draw tool by #3288
* Improved UI in scrolling lists with hideable elements by #3281
* Improved assistant flexibility and stability
* Fixed various possible issues

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.2-beta.8`

发布时间：2026-11-03（7 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.2-beta.8)

## 有所闻 NewsNook v1.9.2-beta.8

### 浏览器
- 划词搜索改用一次性 WebView 配置文件，避免污染主浏览会话。
- 加强无痕 / 私密浏览会话隔离（独立缓存与 Cookie）。
- 复用已绑定配置的 WebView，跳过空脚本初始化，降低切换开销。

### 其它
- 版本号 1.9.2-beta.8

---

### [xykt/IPQuality](https://github.com/xykt/IPQuality) `📝 提交` `e6f364d`

发布时间：2026-11-03（1 分钟前）｜ [查看提交](https://github.com/xykt/IPQuality/commit/e6f364db08bf83501342ecd752463bb3e7ba944c)

*（原文，翻译暂不可用）*

Add files via upload

---

### [xykt/NetQuality](https://github.com/xykt/NetQuality) `📝 提交` `be10a72`

发布时间：2026-11-03（0 分钟前）｜ [查看提交](https://github.com/xykt/NetQuality/commit/be10a72898cce6e8f0c2fae747c4fc7088cfa82e)

*（原文，翻译暂不可用）*

Add files via upload

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `2b5512d`

发布时间：2026-11-03（1 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/2b5512d42dd0519d04ea1ba84874805e13b233c7)

*（原文，翻译暂不可用）*

coderWenzi 剩余条目（Gemini Omni、GPT Image 2 AI）作者显示名统一改为 Wen（作者本人要求）

---

### [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) `✅ 正式版` `v2.5.10`

发布时间：2026-11-03（5 小时前）｜ [查看 Release](https://github.com/clash-verge-rev/clash-verge-rev/releases/tag/v2.5.10)

## v2.5.10

 修复问题 

- 修复全局模式缺少 `GLOBAL` 策略组，无法单独选择全局出口
- 修复服务模式下，SSH 节点的 `private-key` 使用私钥文件时内核无法启动
- 修复服务模式下，内核更新的 GEO 数据库不会同步回应用目录，导致使用新分类的规则无法通过校验
- 修复订阅的 DNS 配置变化后，「DNS 覆写」实际已关闭但开关仍显示开启且没有提示

** Windows**

- Windows：修复安装程序重新安装或覆盖时未提示退出运行中应用，导致卸载报错或覆盖失败

 新增功能 

 优化改进

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `6aa1e63`

发布时间：2026-11-03（13 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/6aa1e63eda1dcc93c50f166afdd6e58f4d2a3b80)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `44377cc`

发布时间：2026-11-03（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/44377ccac834f6b7ef4ff113d4a62a68eff7982b)

*（原文，翻译暂不可用）*

20261103

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.03-8561.71ec126`

发布时间：2026-11-03（56 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.03-8561.71ec126)

*（原文，翻译暂不可用）*

Source commit: 71ec126891f3098552e2e77d65f021948233f83d

---

### [gkd-kit/gkd](https://github.com/gkd-kit/gkd) `🧪 测试版` `v1.13.0-beta-6`

发布时间：2026-11-03（1 小时前）｜ [查看 Release](https://github.com/gkd-kit/gkd/releases/tag/v1.13.0-beta-6)

# 更新内容

- 新增「触摸优化」，可查看和关闭无障碍手势服务。连接特权服务后，GKD 可通过特权服务执行点击和滑动，减少部分设备上的触摸卡顿
- 自动化模式新增「伴生无障碍」，改善部分应用的兼容性和后台运行。可在「暂停伴生」中选择进入后需要暂停该服务的应用
- 移除「局部无障碍」和「局部自动化」
- 改进无障碍开启引导和服务切换，支持在特权服务意外断开后尝试恢复连接
- 优化更新提示，提供安装前备份入口
- 修复悬浮窗和快照在部分场景下使用不一致的前台应用信息的问题
- 统一远程订阅的错误处理，日志导出新增结构化诊断信息，并恢复导航日志中的路由参数

## 更新方式

- GKD - 设置 - 关于 - 检测更新
- 下列方式之一

---

### [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) `✅ 正式版` `26.11.3-1`

发布时间：2026-11-03（13 分钟前）｜ [查看 Release](https://github.com/Openwrt-Passwall/openwrt-passwall/releases/tag/26.11.3-1)

*（原文，翻译暂不可用）*

## :mega: 获取其他软件包 / How to Get Other Packages

### 方式 1：添加软件源 / Method 1: Add Software Source
 * 请按照 openwrt-passwall-build 仓库的说明，将其提供的软件源添加到设备中，然后直接使用包管理器安装。
  Follow the instructions in the openwrt-passwall-build repository to add the provided software source to your device, then install directly using the package manager.

---
## :rocket: 配套固件与工具 / Firmwares & Tools

### :fire: OpenWrtAction —— 集成 Passwall 的 CI 固件 / Ready-to-use firmware with Passwall
* 集成官方 OpenWrt 25.12、ImmortalWrt 25.12、Lean (Snapshot) 固件，支持 x86、R2S、R2C、R4S、R5S、R5C、H66K、H68K、H69K、R66S、R68S 等设备，刷入即用。
  Firmware built on official OpenWrt 25.12, ImmortalWrt 25.12 and Lean (Snapshot), supporting x86, R2S, R2C, R4S, R5S, R5C, H66K, H68K, H69K, R66S, R68S and more.
* 支持 GitHub 一键更新：直接从 GitHub Releases 在线升级固件，无需手动下载和刷写。
  Supports one-click GitHub update: upgrade the firmware online straight from GitHub Releases, no manual download or flashing needed.

### :package: Are-u-ok —— iStoreOS .run 更新包 / iStoreOS .run update packages
* 为 iStoreOS 提供 .run 格式更新包，无需重刷固件，上传执行即可安装/升级。
  Provides .run update packages for iStoreOS — no reflashing needed, just upload and run.

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 0 分钟前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-03 | 1 分钟前 |
| [DimensionDev/Flare](https://github.com/DimensionDev/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 3 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-03 | 13 分钟前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.3-1` | 正式版 | 2026-11-03 | 13 分钟前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-03 | 14 分钟前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-03 | 33 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.03-8561.71ec126` | 正式版 | 2026-11-03 | 56 分钟前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `73-12.40.0-prod.01` | 正式版 | 2026-11-03 | 1 小时前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0-beta-6` | 测试版 | 2026-11-03 | 1 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-03 | 1 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | — | 提交 | 2026-11-03 | 2 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-03 | 2 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.6-released` | 正式版 | 2026-11-03 | 3 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-03 | 3 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-03 | 4 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.5` | 正式版 | 2026-11-03 | 4 小时前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 4 小时前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 5 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta04` | 测试版 | 2026-11-03 | 7 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.2-beta.8` | 测试版 | 2026-11-03 | 7 小时前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 8 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-03 | 8 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-11-03 | 8 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.14` | 正式版 | 2026-11-03 | 10 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.324` | 正式版 | 2026-11-03 | 11 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.1` | 正式版 | 2026-11-03 | 12 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 测试版 | 2026-11-03 | 12 小时前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-03 | 13 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-03 | 15 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-02 | 16 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611022233` | 正式版 | 2026-11-02 | 17 小时前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-4771c55` | 测试版 | 2026-11-02 | 18 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.22.0` | 正式版 | 2026-11-02 | 18 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.0` | 正式版 | 2026-11-02 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3052` | 测试版 | 2026-11-02 | 1 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.1.0` | 测试版 | 2026-11-02 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.5` | 正式版 | 2026-11-02 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 1 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 1 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.1` | 正式版 | 2026-11-01 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-01 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-01_22-33` | 正式版 | 2026-11-01 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.4.0` | 正式版 | 2026-11-01 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.1` | 正式版 | 2026-11-01 | 1 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 1 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.4` | 测试版 | 2026-11-01 | 2 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 2 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 2 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.4` | 正式版 | 2026-11-01 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-01 | 2 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.73.0` | 正式版 | 2026-11-01 | 2 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 2 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.3.5` | 正式版 | 2026-11-01 | 2 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 2 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 2 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 3 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 3 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 3 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 3 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.1` | 正式版 | 2026-10-30 | 3 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 4 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-10-30 | 4 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 4 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-10-29 | 5 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-10-28 | 6 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.10.0` | 测试版 | 2026-10-27 | 6 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 7 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 7 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 7 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 7 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `3-1.1.1` | 正式版 | 2026-10-26 | 8 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 8 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 8 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-10-26 | 8 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 8 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 8 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 9 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 9 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 9 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 10 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.2` | 正式版 | 2026-10-24 | 10 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 10 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 12 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.7` | 正式版 | 2026-10-22 | 12 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.2` | 正式版 | 2026-10-22 | 12 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 12 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 14 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 16 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 18 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 18 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 19 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 19 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 20 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-10-14 | 20 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 24 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 25 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 26 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-10-07 | 26 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v1.43.1` | 正式版 | 2026-10-07 | 27 天前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 29 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 29 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.0` | 正式版 | 2026-10-04 | 29 天前 |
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
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 1 个月前 |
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
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 2 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 2 个月前 |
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
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.4` | 正式版 | 2026-06-17 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 4 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [PlexPt/awesome-chatgpt-prompts-zh](https://github.com/PlexPt/awesome-chatgpt-prompts-zh) | — | 提交 | 2026-04-28 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 6 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 6 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 7 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 7 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 8 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 9 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 10 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 10 个月前 |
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