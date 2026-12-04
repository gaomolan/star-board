# ⭐ Star 动态看板

> 生成时间：2026-12-04 17:36:49 UTC ｜ 共 229 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（19）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `✅ 正式版` `v0.11.2`

发布时间：2026-12-04（3 小时前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.11.2)

(2026-12-04)

### 修复

- 在“属性”窗口中，Tab 和 Shift+Tab 在控件之间移动，空格键切换只读和隐藏复选框，屏幕阅读器将它们读取为复选框及其状态，包括“某些”(#795)

  当键盘位于文件列表中时文件操作失败（例如删除正在使用的文件）时，键盘会移动到错误消息的“重试”或“关闭”按钮，屏幕阅读器会读取该消息； Esc 返回列表，F6 到达显示的错误消息 (#795)
- 主页、侧边栏和选项卡的菜单现在具有访问键，与文件列表的菜单一样带有下划线，并告诉屏幕阅读器，按字母即可运行其项目。 Quick Look 的“打开方式”按钮也有一个键，Ctrl+Shift+Enter，按钮告诉它们它们的键。视图选项面板中的选项卡从最后一个选项循环到第一个选项 (#795)
- 屏幕阅读器可以读取每个上下文菜单项的快捷键（例如 Alt+Enter）和访问键，如文件资源管理器的菜单中一样 (#795)
- 主页、选项卡、侧边栏行以及后退和前进历史记录上的卡片菜单在打开时使用键盘：箭头键、Home、End、Enter 和 Esc 在其中工作，屏幕阅读器读取每个项目，键盘返回到菜单关闭时的位置 (#795)
- 屏幕阅读器现在在打开时读取快速查看（包含项目的类型和大小），并在属性窗口打开时立即读取，而不是保持沉默（#795）
- 屏幕阅读器和键盘：在回收站中的项目上输入可打开其菜单（恢复、打开原始位置、永久删除）；无法打开文件夹时显示的页面上有“重试”或“登录”键盘，其按钮之间有 Tab 和箭头；登录不再通过登录对话框再次读出消息；回收站中失败的恢复或永久删除会将键盘放在其消息上 (#795)
- NVDA 的“读取状态栏”命令 (NVDA+End) 现在读取项目计数和当前选择

<details><summary>查看原文</summary>

(2026-12-04)

### Fixes

- In the Properties window, Tab and Shift+Tab move between the controls, Space toggles the Read-only and Hidden check boxes, and screen readers read them as check boxes with their state, "some" included (#795)

  When a file operation fails while the keyboard is in the file list, such as deleting a file that is in use, the keyboard moves to the error message's Retry or Close button and screen readers read the message; Esc goes back to the list, and F6 reaches an error message that is shown (#795)
- The menus of Home, the sidebar and the tabs now have access keys, underlined as in the file list's menu and told to screen readers, and pressing a letter runs its item. Quick Look's Open with button has a key too, Ctrl+Shift+Enter, and the buttons tell their keys. Tab in the View options panel goes round from the last choice to the first (#795)
- Screen readers can read the shortcut key (such as Alt+Enter) and the access key of each context menu item, as in File Explorer's menus (#795)
- The menus of the cards on Home, tabs, sidebar rows and the Back and Forward history take the keyboard when they open: the arrow keys, Home, End, Enter and Esc work in them, screen readers read each item, and the keyboard goes back to where it was when the menu closes (#795)
- Screen readers now read Quick Look (with the item's type and size) while it is open, and the Properties window as soon as it opens, instead of staying silent (#795)
- Screen readers and the keyboard: Enter on an item in the Recycle Bin opens its menu (Restore, Open original location, Delete permanently); the page shown when a folder can't be opened has the keyboard on Retry or Sign in, with Tab and the arrows between its buttons; Sign in no longer reads the message out again over the sign-in dialog; a restore or permanent delete that fails in the Recycle Bin puts the keyboard on its message (#795)
- NVDA's "read status bar" command (NVDA+End) now reads the item count and selection of the curr

</details>

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.67.0`

发布时间：2026-12-04（6 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.67.0)

*（原文，翻译暂不可用）*

Win顺 0.67.0 在诊断日志里记下“空闲时占着处理器”的原因：哪几个线程在忙、在做什么、哪个窗口一直在重画。有用户反馈 Win顺 在没装显卡驱动的电脑上空闲时也占了近一半处理器、风扇一直转，原有的日志说不出是哪一部分在忙；更新到这一版后再遇到，导出诊断日志发给开发者就能直接定位。

## 下载 · Downloads

- **WinShun-0.67.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.67.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.67.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror

插件库里的截图与录屏更新到 1.1.57（同一套卡顿记录换了写法，用法不变），权限不变；资源管理器标签页 1.2.1 在 0.66.0 之后已单独发布。其他官方插件这一版没有变化。

The plugin library has Screenshot and recording 1.1.57 (the same stall records, written another way; nothing changes in use), permissions unchanged; Explorer tabs 1.2.1 was published on its own after 0.66.0. The other official plugins are unchanged.

## 改进与修复 · Improvements and fixes

- **诊断日志记下空闲时是什么在占处理器。** Win顺 连续半分钟占着半个处理器以上时，诊断日志里写下：占了多少、最忙的几个线程叫什么、各占多少、正在执行程序的哪个模块和位置，以及这段时间里每个窗口画了多少帧（一直在涨的那个就是在不停重画）；不忙了再记一共持续多久。只记这些数字和模块名，不记窗口标题、文件路径或任何内容。诊断包的 `summary.json` 里也多了启动以来各窗口画过的帧数。

  **The diagnostics log says what keeps the processor busy at rest.** When WinShun uses half a processor or more for half a minute, the diagnostics log records how much, the busiest threads by name with their shares and where in the program each one is, and how many frames each window drew meanwhile (one that keeps counting up keeps redrawing); when it is over, how long it lasted. Only these numbers and module names: no window titles, paths or con

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `35c070a`

发布时间：2026-12-04（2 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/35c070a79c822af28982852356d108e0da592eb6)

*（原文，翻译暂不可用）*

Update CDN Hosts

---

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-12-04（2 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：d14a9575229c 之前
提交：d14a9575229c8eeb0acda95553db2442129f9289

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-d14a9575229c
Commit: d14a9575229c8eeb0acda95553db2442129f9289

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.509`

发布时间：2026-12-04（7 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.509)

## 路由器更新

- 大幅降低路由器端高 CPU 占用与 GC 抖动：
  - 修复开启 DNS 过滤与 `dnsmasq` 查询日志时长期运行的内存切片累积泄漏，消除日志转发高频派生子进程与过小阈值频繁轮转；
  - 为 `config.meta.json` / `config.json`、系统内存进程检测、网卡中断分流、`nut-bridge` 托管、看门狗及服务状态接口补齐缓存与负缓存，减少后台高频重复解析、写盘与子进程开销；
  - 放宽 OpenWrt、Linux 与 Docker 各内存档位的面板及双内核 `GOMEMLIMIT` / `GOGC` 阈值，避免多节点与大规则集场景下频繁触发 GC 抖动；
  - 面板前端拆分高频实时流模块，并在切入后台标签页后自动暂停 WebSocket 与图表重绘，日志流改为进入日志视图时按需建立。
- 升级内置双内核（`sing-box 1.14.4-openbox-67`、`mihomo v1.19.34-openbox.28`）：
  - `sing-box` 优化自动优选与业务优选建连选路扫描与锁竞争，修复负载均衡 UDP 失败标记未过期导致的高频 5 秒探测，优化 DNS 规则读锁并发与直连应答放行缓存；
  - `mihomo` 恢复策略组 TCP 连接底层零拷贝路径，消除业务观测逐包堆分配、优化 DNS 过滤无锁读取与非调试级别日志开销，终端 MAC 查询改为无锁快照。
- 优化 Iconify 在线图标加载：支持按图标集批量预热、429 限流冷却防风暴与 512 容量 LRU 预览缓存。
- 更新随包 MetaCubeX Geo 快照至 `1b667388`（2030 项 GeoSite / 260 项 GeoIP，同步三语说明）。

本次仅更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-67` 与 `mihomo v1.19.34-openbox.28` 双内核，Geo 快照 `1b667388`，附 x64 / arm64 Docker 离线镜像包）；客户端未更新，仍沿用 `0.1.457.1` 正式版。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [foru17/neko-master](https://github.com/foru17/neko-master) `✅ 正式版` `v1.4.5`

发布时间：2026-12-04（2 小时前）｜ [查看 Release](https://github.com/foru17/neko-master/releases/tag/v1.4.5)

此版本修复了深度代码审查（Gemini 4 Neon 审查，使用 Codex 逐项验证）中确认的数据正确性和安全问题，并添加了日语自述文件。感谢@eltociear。

### 添加

- **日语自述文件**（PR #107，感谢@eltociear）

### 已修复

- **展示站点（`SHOWCASE_SITE_MODE`）通过 WebSocket 公开完整历史记录** 
  - HTTP 路由仅返回最近 24 小时，但 WebSocket 订阅接受从 2000 年开始计算的任何范围和开放范围。WebSocket 查询现在使用相同的 24 小时窗口
- **启用访问控制或更改令牌后，打开的 WebSocket 连接不断接收数据**：令牌不再验证的连接现已关闭
- **清除后端后约 70 秒，自清除被删除以来收集的数据 (ClickHouse)** 
  - 延迟清理通道现在仅删除清除时刻之前的行
- **在写入代理批次时清除或删除后端可能会写回旧数据或擦除新数据** 
- **对于 7 天以上的短距离来说，趋势速度高 6-60 倍** 
  - 自 1.4.4 起，此类范围每小时读取行，但图表仍除以请求的 1-10 分钟时段。 API 现在报告它使用的存储桶（趋势点上可选的“bucketMinutes”），并且图表和实时合并都使用它
- **完成后在最近列表中停留超过 5 分钟的激增请求将被计算两次** 
- **当开始有几秒时，ClickHouse 查询在第一分钟就下降了**（一分钟内的范围什么也没读）
- **数据库页面未报告 ClickHouse 行数和大小**：仅计算旧版 `traffic_month` 表
- 后端 URL 不再接受查询字符串 (`?`) 或片段 (`#`)：API 路径附加到 URL，因此两者都可以将请求发送到其他地方。 “测试连接”现在运行相同的检查。已保存的后端不受影响；创建或编辑后端时应用检查
- 复制代理快速添加命令显示

<details><summary>查看原文</summary>

This release fixes the data-correctness and security issues confirmed in a deep code review (Gemini 4 Neon review, verified item by item with codex), and adds a Japanese README. Thanks to @eltociear.

### Added

- **Japanese README** (PR #107, thanks @eltociear)

### Fixed

- **Showcase sites (`SHOWCASE_SITE_MODE`) exposed full history over WebSocket** 
  - HTTP routes only return the last 24 hours, but WebSocket subscriptions accepted any range and an open range counted from the year 2000. WebSocket queries now use the same 24-hour window
- **Open WebSocket connections kept receiving data after access control was enabled or the token changed** : connections whose token no longer verifies are now closed
- **About 70 seconds after clearing a backend, data collected since the clear was deleted as well (ClickHouse)** 
  - The delayed cleanup pass now only removes rows up to the moment of the clear
- **Clearing or deleting a backend while an agent batch was being written could write old data back or wipe new data** 
- **Trend speed 6-60x too high for short ranges older than 7 days** 
  - Since 1.4.4 such ranges read hourly rows, but the chart still divided by the requested 1-10 minute bucket. The API now reports the bucket it used (optional `bucketMinutes` on trend points) and both the chart and the realtime merge use it
- **Surge requests that stay in the recent list for more than 5 minutes after finishing were counted twice** 
- **ClickHouse queries dropped the first minute when the start had seconds** (a range within one minute read nothing)
- **Database page under-reported ClickHouse rows and size**: only the legacy `traffic_minute` table was counted
- Backend URLs no longer accept a query string (`?`) or fragment (`#`): API paths are appended to the URL, so either could send requests elsewhere. "Test connection" now runs the same check. Saved backends are unaffected; the check applies when a backend is created or edited
- Copying the agent quick-add command showed

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `e4b3ba3`

发布时间：2026-12-04（7 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/e4b3ba3f0decbf085d821e653ff761b7116525b8)

fix(web): 允许正文中的网址在分隔符处换行

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.333`

发布时间：2026-12-04（5 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.333)

# Monica Android 1.0.333 · Hanekawa Tsubasa

发布日期 / Released: 2026-12-04

## 中文

- **筛选菜单定位**：密码库列表的筛选菜单与密码页统一从顶栏右侧弹出，修复误贴左侧的问题，保留原筛选与返回操作。

- **密码堆叠动效**：修复主页面误跳过堆叠动效、展开收起直接切换的问题；密码页与密码库概览统一使用展开动画设置。折叠外观统一为两层浅叠卡，底卡随主卡高度变化，不再因数量或有无网址出现厚度差异。数量图标、标题与按钮连续过渡，消除中间叠字；展开箭头旋转一圈、缩小移入右上角，收起可中途反向。展开和收起改用可中断的连续弹簧过渡，统一淡入淡出节奏，减少圆角、阴影的逐帧界面更新；自动与手动堆叠统一节奏，保留原有点击与选择，尊重减少动画设置。

- **笔记编辑界面**：新建与编辑笔记采用 M3E 色块分组、编辑/预览形变切换和弹簧按压反馈；标签、自定义字段与图片入口更清楚，格式工具栏与保存按钮统一放在底部并避让键盘。修复 Markdown 列表待办已勾选却仍显示未选中的问题；保留全屏编辑、草稿和原有保存逻辑，不变更数据库。

- **密码库概览与列表性能**：解锁后首次打开密码库时，将中文标题排序转写和冷列表整理交给后台，减少界面停顿；概览条目和数据库列表改为按可见行创建，短时加载使用轻量指示器。保留筛选、排序、返回和锁库行为，不变更数据库。

- **常用账号与新建生成器**：重做常用账号页、模板与地址编辑，以及新建页的全部凭据生成模式。使用 M3E 形状变化、按压反馈和弹簧动效；生成模式直接选择，字符选择与最少数量整合显示，卡片以色块区分。保留生成规则、保存与删除确认，不变更数据库或配置格式。

- **移动与选库**：批量移动/复制和编辑器选库采用 M3E 分组界面；顶部切换与搜索数据库，文件夹独立搜索和滚动，多选按已选库分组。长名称可换行，保留原有选择、解锁与写入检查，确认按钮固定在底部。

- **分类操作弹窗**：重命名、移动与复制改为连续分组条目，删除单独排列；保留原有操作与删除确认，支持界面缩放、大字号滚动及固定取消按钮。

- **筛选菜单性能**：减少重复布局测量和展开设置加载时的控件重建，改善展开、收起的流畅度；保留现有外观和操作，分类与快捷筛选尊重展开动画开关。

- **卡包**：长按进入多选时，卡叠保持收起，点箭头才展开。单卡和整叠可以混合拖动排序，拖过时相邻卡片会滑开，松手后记住顺序；管理卡叠时也能拖动调整成员顺序。修复了列表中有不完整的 MDBX 证件时拖动会闪退的问题。

- **界面大小与动效**：默认 100% 相当于旧版的 90%，已调过的界面保留原来的实际大小。现在可以在 90%–130% 之间按 1% 调节，拖动时实时预览，松手保存。缩放和卡叠展开、收起时会请求屏幕支持的高刷新率。 密码、卡包、验证器、笔记、通行密钥、Steam 与密码库右上角菜单统一为一个 M3E 菜单，密码菜单顶部横排扫码、归档和回收站，其他操作及少项菜单显示完整文字，随界面大小缩放；按当前数据库显示操作，手动 Wi-Fi 同步仅在 Monica 本地显示。

- **主题与配色**：Amoled 模式保留纯黑背景，密码库、验证器和卡片用深灰色区分层次（#193）。六款莫奈配色支持逐套微调，改色时可实时预览整页效果，也可直接粘贴色值。键盘和自动填充窗口跟随 Amoled 设置。

- **截图保护**：关闭截图保护时，设置里的盾牌和状态文字会变红，方便一眼确认当前状态（#192）。

- **密码库**：把已有密码移到锁定的 Bitwarden 库时，现在可以直接解锁并继续保存；输错密码或取消都保留编辑内容（#189）。搜索可匹配账号、账单地址和笔记的备注；「最近」和「常用」列表收紧卡片留白，省略与标题重复的账号和网站，保留使用次数、时间及大字号换行。「显示与分组」可先查看当前设置；批量堆叠时可先选择模式，再确认应用。 密码页不再单独聚合卡包、笔记等独立项目，原项目仍可在密码库查看。 密码列表为空或搜索无结果时显示明确提示。

- **自动填充**：两个通知开关合并为一个「实况通知填充」，原来任意一项已开启都会保留。启用系统自动填充并允许通知后，可点通知选择项目、复制账号或密码；仅选择「无障碍填充」时才检查服务并提示开启，取消后仍可继续选择或复制。支持的系统可显示实况通知。修复 Alook 浏览器登录页因字段信息不完整而不显示填充建议的问题（#195）。

- **导入与导出**：采用 Material 3 Expressive 分组、格式图形形变和波浪进度；统一文件选择、内容范围与确认弹窗，密码输入改为圆角填充样式，改进大字号布局和格式切换。

<details><summary>查看原文</summary>

## English

- **Filter menu placement**: Vault list filters now open from the trailing top-bar anchor, matching Passwords instead of falling back to the left edge. Filter actions and Back behavior are retained.

- **Password stack motion**: Fix stacks appearing and disappearing instantly on the main screen by honoring the local expansion setting in Passwords and Vault overview. Collapsed stacks use two shallow rear cards sized to the front card, keeping depth consistent across counts and subtitle heights. Count icon, title and toggle move continuously without overlapping labels; the arrow turns once and shrinks into the corner, with reversible collapse. Interruptible spring transitions make expansion and collapse continuous, with coordinated fades and draw-phase decoration updates. Automatic and manual stacks share the motion while retaining click/selection behavior and reduced-motion support.

- **Note editor**: M3E tonal groups, a morphing Edit/Preview switch and spring press feedback. Tags, custom fields and image actions are clearer; the formatting toolbar and Save share a bottom dock above the keyboard. Checked Markdown list tasks now render as checked. Fullscreen editing, drafts and existing persistence are retained; no database changes.

- **Vault overview and list performance**: prepare title transliteration and cold lists off the UI thread after unlock to reduce pauses. Overview entries and database rows are composed as needed, with a lightweight short-load indicator. Filters, sorting, back navigation and vault locks are preserved; no database changes.

- **Common accounts and entry generators**: Redesign account templates, address editing and every entry generator mode with M3E shapes, press feedback and spring motion. Select modes directly; compact character groups combine selection and minimum counts, using tonal fills instead of decorative outlines. Generation rules, save/delete confirmation and database/preference formats are retained.

- **Move and st

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-12-04（6 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) `📝 提交` `fe58f57`

发布时间：2026-12-04（1 小时前）｜ [查看提交](https://github.com/yijixiuxin/chanlun-pro/commit/fe58f57338125121d267a0a2d31c057633d5d429)

*（原文，翻译暂不可用）*

fix bug

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `56ac104`

发布时间：2026-12-04（5 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/56ac1046abf341277320fcef6c8fe72e47917a32)

*（原文，翻译暂不可用）*

搬迁 2026-03-01、2026-03-02 两个区块到分册

---

### [KaringX/clashmi](https://github.com/KaringX/clashmi) `🧪 测试版` `v1.0.34.2002`

发布时间：2026-12-04（8 小时前）｜ [查看 Release](https://github.com/KaringX/clashmi/releases/tag/v1.0.34.2002)

*（原文，翻译暂不可用）*

1. . iOS: #638

ios appstore: https://apps.apple.com/us/app/clash-mi/id6744321968

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.37`

发布时间：2026-12-04（6 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.37)

- 全新安装的 Studio 默认将数据保存在 ~/.ekko-studio。升级时会沿用已有的 ~/.hermes-web-ui，无需搬迁数据。手动指定的数据目录仍然优先。 (#3962)
- Agent 账号列表会显示剩余额度比例最低的时段。打开「查看额度」，可以分别查看每个时段的剩余和已用比例。 (#3965)
- 个人助手的记忆页现在标明「账号共享记忆」，每条记忆都注明由同一账号下的所有 Bot 共享。 (#3966)
- 桌面端单聊输入框的「完全授权」标签与旁边的设置、模型和推理强度文字字号一致。 (#3964)
- 插件可以在消息发出前改写内容或阻止发送，适用于单聊、群聊、BOT 主对话和 BOT 任务追问。 (#3961)
- 在 Hermes 0.23.6 中，Studio 可以发现和管理 MCP 工具。桌面版也支持打包该版本的终端界面、控制面板和浏览器运行时。 (#3960, #3968)
- 独立部署 Hermes 时，可在启动 Studio 前设置 HERMES_WEB_UI_DISABLE_PROVIDER_PROJECTION=1，继续使用 Hermes 自己配置的模型服务商，退出 Studio 后仍可调用模型。 (#3967)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `a24a2aa`

发布时间：2026-12-04（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/a24a2aa4f51bf390a057ca1d0b788381f0846ec5)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) `🧪 测试版` `draft`

发布时间：2026-12-04（2 小时前）｜ [查看 Release](https://github.com/hiddify/hiddify-app/releases/tag/draft)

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

macOS (v10.15+)

iOS

-

Linux x64

Linux ARM64

**List of all changes:** ChangeLog

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `d8f3b1b`

发布时间：2026-12-04（7 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/d8f3b1b467c7b7c4e1af646552cb3314314762e0)

*（原文，翻译暂不可用）*

20261204

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.04.2-release`

发布时间：2026-12-04（3 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.04.2-release)

*（原文，翻译暂不可用）*

### 更新内容

- feat: 交易面板新增K线图与可拖拽布局，收益率改为保证金口径 (6eeed80)

**完整变更**: v2026.12.04.1-release...v2026.12.04.2-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.4-8818.g8956f3b`

发布时间：2026-12-04（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.4-8818.g8956f3b)

*（原文，翻译暂不可用）*

Source commit: 8956f3bc27da3a62efa9a9b0ae9d304b08dbe97b

Changes since v2026.12.4-8817.g994b36b:
- 8956f3b feat: add Tencent Hunyuan full-text research feed (#24112)

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `a85af6f`

发布时间：2026-12-04（1 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/a85af6f172dba96d2ee5fc3bd7fa3e94848073b7)

*（原文，翻译暂不可用）*

chore: update embyserver latest version

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.4-8818.g8956f3b` | 正式版 | 2026-12-04 | 1 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-04 | 1 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 1 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-04 | 2 小时前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 2 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-04 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-04 | 2 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-04 | 2 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.11.2` | 正式版 | 2026-12-04 | 3 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.04.2-release` | 正式版 | 2026-12-04 | 3 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 5 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-04 | 5 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.37` | 正式版 | 2026-12-04 | 6 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-04 | 6 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.67.0` | 正式版 | 2026-12-04 | 6 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 7 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-04 | 7 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-04 | 7 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2002` | 测试版 | 2026-12-04 | 8 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.7` | 正式版 | 2026-12-04 | 9 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 9 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-04 | 9 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.4` | 正式版 | 2026-12-04 | 9 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261204.47284095854.1.g43e0021289ee` | 测试版 | 2026-12-04 | 10 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 10 小时前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-04 | 11 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `nix/v2.2.0-build.8` | 测试版 | 2026-12-04 | 11 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 12 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-04 | 14 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `2.0.0` | 正式版 | 2026-12-04 | 15 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.4` | 正式版 | 2026-12-04 | 15 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-04 | 17 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-03 | 18 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612032237` | 正式版 | 2026-12-03 | 19 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.20.0` | 正式版 | 2026-12-03 | 19 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.0` | 正式版 | 2026-12-03 | 22 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 1 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.0` | 测试版 | 2026-12-03 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 1 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 1 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `81-12.48.1-prod.01` | 正式版 | 2026-12-03 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 1 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 2 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 2 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 2 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 2 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.4.6.7-beta` | 测试版 | 2026-12-02 | 2 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 2 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 2 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-01_22-36` | 正式版 | 2026-12-01 | 2 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.11` | 正式版 | 2026-12-01 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc04` | 测试版 | 2026-12-01 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 3 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 3 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 3 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 3 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 3 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.16` | 测试版 | 2026-12-01 | 3 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.9` | 正式版 | 2026-12-01 | 3 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 3 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 4 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 4 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 4 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 4 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 4 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 5 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 5 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 6 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 6 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 7 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 7 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 7 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 7 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 7 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 7 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 8 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 8 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 8 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 8 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 8 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 8 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 8 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 9 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 9 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 9 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 9 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 9 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 10 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 10 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 11 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 11 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 12 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 12 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 13 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 13 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 14 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 15 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 15 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 16 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 17 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 17 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 19 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 20 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 21 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 21 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 22 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 22 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 22 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 23 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 24 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 24 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 25 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 25 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 25 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 26 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 26 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 26 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 27 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 28 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 28 天前 |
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
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 4 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 5 个月前 |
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
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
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