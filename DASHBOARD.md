# ⭐ Star 动态看板

> 生成时间：2026-12-04 08:49:20 UTC ｜ 共 229 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（30）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `🧪 测试版` `v0.11.2-rc.1`

发布时间：2026-12-04（1 小时前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.11.2-rc.1)

### 修复

- 在“属性”窗口中，Tab 和 Shift+Tab 在控件之间移动，空格键切换只读和隐藏复选框，屏幕阅读器将它们读取为复选框及其状态，包括“某些”(#795)

  当键盘位于文件列表中时文件操作失败（例如删除正在使用的文件）时，键盘会移动到错误消息的“重试”或“关闭”按钮，屏幕阅读器会读取该消息； Esc 返回列表，F6 到达显示的错误消息 (#795)
- 主页、侧边栏和选项卡的菜单现在具有访问键，与文件列表的菜单一样带有下划线，并告诉屏幕阅读器，按字母即可运行其项目。 Quick Look 的“打开方式”按钮也有一个键，Ctrl+Shift+Enter，按钮告诉它们它们的键。视图选项面板中的选项卡从最后一个选项循环到第一个选项 (#795)
- 屏幕阅读器可以读取每个上下文菜单项的快捷键（例如 Alt+Enter）和访问键，如文件资源管理器的菜单中一样 (#795)
- 主页、选项卡、侧边栏行以及后退和前进历史记录上的卡片菜单在打开时使用键盘：箭头键、Home、End、Enter 和 Esc 在其中工作，屏幕阅读器读取每个项目，键盘返回到菜单关闭时的位置 (#795)
- 屏幕阅读器现在在打开时读取快速查看（包含项目的类型和大小），并在属性窗口打开时立即读取，而不是保持沉默（#795）
- 屏幕阅读器和键盘：在回收站中的项目上输入可打开其菜单（恢复、打开原始位置、永久删除）；无法打开文件夹时显示的页面上有“重试”或“登录”键盘，其按钮之间有 Tab 和箭头；登录不再通过登录对话框再次读出消息；回收站中失败的恢复或永久删除会将键盘放在其消息上 (#795)
- NVDA 的“读取状态栏”命令 (NVDA+End) 现在读取项目计数和当前文件夹的选择 (#7

<details><summary>查看原文</summary>

### Fixes

- In the Properties window, Tab and Shift+Tab move between the controls, Space toggles the Read-only and Hidden check boxes, and screen readers read them as check boxes with their state, "some" included (#795)

  When a file operation fails while the keyboard is in the file list, such as deleting a file that is in use, the keyboard moves to the error message's Retry or Close button and screen readers read the message; Esc goes back to the list, and F6 reaches an error message that is shown (#795)
- The menus of Home, the sidebar and the tabs now have access keys, underlined as in the file list's menu and told to screen readers, and pressing a letter runs its item. Quick Look's Open with button has a key too, Ctrl+Shift+Enter, and the buttons tell their keys. Tab in the View options panel goes round from the last choice to the first (#795)
- Screen readers can read the shortcut key (such as Alt+Enter) and the access key of each context menu item, as in File Explorer's menus (#795)
- The menus of the cards on Home, tabs, sidebar rows and the Back and Forward history take the keyboard when they open: the arrow keys, Home, End, Enter and Esc work in them, screen readers read each item, and the keyboard goes back to where it was when the menu closes (#795)
- Screen readers now read Quick Look (with the item's type and size) while it is open, and the Properties window as soon as it opens, instead of staying silent (#795)
- Screen readers and the keyboard: Enter on an item in the Recycle Bin opens its menu (Restore, Open original location, Delete permanently); the page shown when a folder can't be opened has the keyboard on Retry or Sign in, with Tab and the arrows between its buttons; Sign in no longer reads the message out again over the sign-in dialog; a restore or permanent delete that fails in the Recycle Bin puts the keyboard on its message (#795)
- NVDA's "read status bar" command (NVDA+End) now reads the item count and selection of the current folder (#7

</details>

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.65.0`

发布时间：2026-12-04（2 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.65.0)

*（原文，翻译暂不可用）*

Win顺 0.65.0 的剪贴板页签可以拖动排顺序、收起不常用的；在任务视图（`Win+Tab`）里按截图、启动器和剪贴板的快捷键直接出来，开始菜单搜索框里打了字时按截图和启动器的快捷键也一样。“打开”“另存为”对话框里再按一次 `Ctrl+G` 换到下一个文件夹，最小化的文件管理器也认得；录屏按 `Enter` 就开始。内存紧张的电脑放了一夜，打开剪贴板和对话框搜索栏不用再等好几秒。

## 下载 · Downloads

- **WinShun-0.65.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.65.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.65.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror

插件库里的截图与录屏更新到 1.1.56（安装包里带的也是这一版）；鼠标手势 2.3.8、开发工具 1.0.17、图片文字搜索 1.0.42 用这一版的共用代码重新编译，后两个要先把 Win顺 更新到 0.65.0。都沿用原来的权限，其他官方插件这一版没有变化。

The plugin library has Screenshot and recording 1.1.56, the same as in the installers; Mouse gestures 2.3.8, Developer tools 1.0.17 and Text in pictures 1.0.42 are rebuilt with this version's shared code, the last two needing WinShun 0.65.0 first. All keep their permissions; the other official plugins are unchanged.

## 新功能 · What's new

- **剪贴板的页签可以拖动、收起。** 剪贴板底部那一排页签按住左右拖就换顺序，“文本”“链接”“图片”“文件”、固定和各分组都一样，“全部”始终在最前；不常用的内置页签右键“隐藏…”收起来，要用时在任意页签的右键菜单里“显示…”放回原处（PR #558，感谢 @csdjk）。

  **The clipboard's tabs can be dragged and put away.** Hold a tab in the row at the bottom and drag it left or right to reorder, the built-in Text, Links, Pictures and Files, Pinned and your groups alike, All staying first; right-click a built-in tab you don't use and hide it, and bring it back where it was from any tab's right-click menu (PR #558, thanks to @cs

---

### [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) `✅ 正式版` `v0.2.7`

发布时间：2026-12-04（39 分钟前）｜ [查看 Release](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G/releases/tag/v0.2.7)

发布 v0.2.7：通过导入/导出将自定义指令保留在 chrome.storage.local 中

<details><summary>查看原文</summary>

Release v0.2.7: persist custom instructions in chrome.storage.local with import/export

</details>

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `c97e891`

发布时间：2026-12-04（2 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/c97e891240dc50787c7faf95c95812cf214d4381)

*（原文，翻译暂不可用）*

Update Reject P2P CDN Hosts

---

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-12-03（16 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：c0a340fb1533之前
提交：c0a340fb15330ebbee56c698856cfd5178b7181d

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-c0a340fb1533
Commit: c0a340fb15330ebbee56c698856cfd5178b7181d

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.508`

发布时间：2026-12-03（14 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.508)

## 路由器更新

- 全局图标库新增 Iconify：图标选择器在 `igoutu` 旁新增 `iconify` 页签，支持英文关键词或 `prefix:name` 在线检索、本地矢量 SVG 下载复用、引用置灰防删及客户端同步；「全部」页签输入英文关键词时自动并行融合 `igoutu` 与 `iconify` 在线结果，单色图标自适应深浅主题。
- 订阅新增「官网直连」独立开关，支持 sing-box 与 mihomo 双内核实时生效。
- 代理页点击节点组预览小点改为直接展开对应节点组。
- 更新随包 MetaCubeX Geo 快照至 `d3701434`（2030 项 GeoSite / 260 项 GeoIP，补齐新增分类三语说明）。

本次仅更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-66` 与 `mihomo v1.19.34-openbox.27` 双内核，Geo 快照 `d3701434`，附 x64 / arm64 Docker 离线镜像包）；客户端未更新，仍沿用 `0.1.457.1` 正式版。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `49d6e4b`

发布时间：2026-12-04（52 分钟前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/49d6e4b42170085791b9185260a98195583954f4)

*（原文，翻译暂不可用）*

Redraw 22 common icons in Qure style (69Yun, Nowhere, FSCloud, GLaDOS, and 18 placeholder upgrades)

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.6.1-nightly.20261204.47284095854.1.g43e0021289ee`

发布时间：2026-12-04（1 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.6.1-nightly.20261204.47284095854.1.g43e0021289ee)

每晚构建身份（不稳定）。来源：43e0021289ee69ab641e5c24d32f6e13f21a1102
NIGHTLY.json SHA256：607a233912baf110574d00143b510a7c5fe3d9043c601a1b28993a9054fede29

<details><summary>查看原文</summary>

Nightly build identity (not stable). Source: 43e0021289ee69ab641e5c24d32f6e13f21a1102
NIGHTLY.json SHA256: 607a233912baf110574d00143b510a7c5fe3d9043c601a1b28993a9054fede29

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `loop-v0.2.4`

发布时间：2026-12-04（6 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/loop-v0.2.4)

Live in Loop：在本地应用程序的选项卡前面，Loop 显示您选择的内容以及设计师绘制的版本，而 Keep 在您的源中应用一个版本。

<details><summary>查看原文</summary>

Live in Loop: with a local app's tab in front, Loop shows what you picked and the versions your designer draws, and Keep applies one in your source.

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `66a7a84`

发布时间：2026-12-04（7 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/66a7a84c7ed106200e2b0fec30b25ada6b2a54c9)

同步引擎

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.20.0`

发布时间：2026-12-03（10 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.20.0)

### 安全

- 对个人为自己的计算机提供商连接保存的 API URL 的调用现在会检查每个连接的地址并拒绝重定向，因此保存的 URL 在通过检查后不能再指向私有地址。

### 添加

- 在一篇回复中引用几段话。在多条消息上选择“引用”，每条引用都会堆叠在消息字段上方，并带有自己的简短评论。
- 自托管者可以通过其服务器上打印的短期链接在浏览器中创建第一个帐户，并关闭公共注册。设置“RAKAZO_FIRST_ACCOUNT_SETUP=true”。请参阅第一个帐户设置链接。
- 机器人可以在聊天中将产品显示为卡片，其中包含照片、评级、价格和商店。聊天应用程序获得与纯文本相同的产品。
- 当您多次连接同一提供商时，机器人模型选择器会单独列出每个连接的模型，并且机器人会在您选择的连接上运行。
- 在 Slack 频道中应答的机器人会在线程中发布批准请求，并附有其所有者批准或拒绝的链接。
- 在内置查看器中将文本复制到远程桌面或从远程桌面粘贴文本。
- `WEB_PROVIDER` 接受逗号分隔的列表，当一个提供商失败时，机器人的网络搜索和页面读取将移至下一个提供商。请参阅集成。
- 机器人可以更改例程的部分指令，而无需重新发送整个提示。
- Docker 机器人计算机可以通过“RAKAZO_COMPUTER_SWAP”在其内存限制之上使用交换（“0”，未设置时无交换）。请参阅 Docker 计算机。

### 已更改

- 自定义机器人样式和头像工作室的生成按钮将其请求放入编辑器中供您编辑和发送，而不是发送它。
- 预定的例程保留了所有者之前的决定，需要再做决定的交接会在问题旁边显示已完成的部分。
- 机器人将您给它们的持久规则（“从现在开始”、“永远”）保存到它们的指令中，而不是它们的记忆中。
- 机器人会保存您顺便提到的持久事实，当事实已经存在于内存中时，机器人会被告知

<details><summary>查看原文</summary>

### Security

- Calls to the API URL a person saves for their own computer provider connection now check the address of every connection and refuse redirects, so a saved URL can no longer be pointed at a private address after it passed the check.

### Added

- Quote several passages in one reply. Pick "Quote" on more than one message and each quote stacks above the message field with its own short comment.
- Self-hosters can create the first account in a browser from a short-lived link printed on their server, with public registration closed. Set `RAKAZO_FIRST_ACCOUNT_SETUP=true`. See first-account setup link.
- Bots can show products as cards in the chat, with photo, rating, price and store. Chat apps get the same products as plain text.
- When you connect the same provider more than once, the bot model picker lists each connection's models separately, and the bot runs on the connection you picked.
- A bot answering in a Slack channel posts approval requests in the thread with a link where its owner approves or declines.
- Copy and paste text to and from a remote desktop in the built-in viewer.
- `WEB_PROVIDER` accepts a comma-separated list, and bots' web search and page reads move to the next provider when one fails. See integrations.
- Bots can change part of a routine's instructions without resending the whole prompt.
- Docker bot computers can use swap on top of their memory limit with `RAKAZO_COMPUTER_SWAP` (`0`, no swap, when unset). See Docker computers.

### Changed

- The Custom bot style and the avatar studio's Generate button put their request in the composer for you to edit and send, instead of sending it.
- Scheduled routines keep earlier owner decisions in view, and a handoff that needs one more decision shows the finished part alongside the question.
- Bots save a lasting rule you give them ("from now on", "always") to their instructions instead of their memory.
- Bots save lasting facts you mention in passing, are told when a fact is already in mem

</details>

---

### [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) `✅ 正式版` `v3.1.0`

发布时间：2026-12-03（13 小时前）｜ [查看 Release](https://github.com/soranerai/vpnhide_next/releases/tag/v3.1.0)

### 添加
- 在受支持的 Android 版本上，眼睛徽标会在应用程序启动时打开。

### 已更改
- 改进 Xpose 框架日志中的 ConnectivityService 挂钩安装诊断。
- 改进了挂钩统计中的应用程序行，并在扩展时提供完整的包名称。
- 改进了主题应用程序图标，使其遵循支持的 Android 系统颜色。
- 通过启用的计数和可扩展的描述，使挂钩设置更易于扫描。
- 使端口规则更易于阅读并在删除前添加确认。
- 使仪表板模块卡上的保护状态更容易读取。
- 显示诊断检查中的详细观察结果和不可用的测量结果。
- 简化端口规则编辑：将单个端口的结束端口留空。
- 该应用程序现在在支持的设备上遵循 Android 系统颜色，同时保持 AMOLED 深色背景。

### 已修复
- 澄清了选择 NoMount 时选定的挂钩计数和 SUSFS 行为。
- 更正了端口编辑器关于所覆盖规则的警告，这些规则被保留而不是删除。
- 当更新的系统组件引用不可用的平台类时，改进 Android 14 ConnectivityService 挂钩设置。
- 当 IKEv2 平台 VPN（例如 Google VPN）处于活动状态时，防止 Android 17 QPR2 及更高版本上的 system_server 崩溃（软重启）：为目标应用程序重写的默认网络请求不再承载链接带宽或信号强度。
- 防止公共 KPatch 标头中的依赖项更改内核 KMI CRC。

* 修复：保持链路带宽和信号强度超出默认请求
* 功能/系统动态颜色

## 新贡献者
* @midori01 在 https://github.com/soranerai/vpnhide_next/pull/135 中做出了第一个贡献
* @rolling-beans 在 https://github.com/soranerai/vpnhide_next_backend/pull/38 中做出了第一个贡献
* @reF1nd 在 https://github.com/soranerai/vpnhide_next_backend/pull/37 中做出了第一个贡献

<details><summary>查看原文</summary>

### Added
- The eye logo opens during app startup on supported Android versions.

### Changed
- Improve ConnectivityService hook installation diagnostics in Xposed framework logs.
- Improved app rows in hook statistics and made full package names available when expanded.
- Improved the themed app icon so it follows supported Android system colors.
- Made hook settings easier to scan with enabled counts and expandable descriptions.
- Made port rules easier to read and added confirmation before deletion.
- Made protection status easier to read on the dashboard module cards.
- Show detailed observations and unavailable measurements across diagnostic checks.
- Simplified port rule editing: leave the end port blank for a single port.
- The app now follows Android system colors on supported devices while keeping the AMOLED dark background.

### Fixed
- Clarified selected hook counts and SUSFS behavior when NoMount is selected.
- Corrected the port editor warning about covered rules, which are kept rather than removed.
- Improve Android 14 ConnectivityService hook setup when updated system components reference unavailable platform classes.
- Prevent system_server crashes (soft reboot) on Android 17 QPR2 and later while an IKEv2 platform VPN such as Google VPN is active: default network requests rewritten for target apps no longer carry link bandwidth or signal strength.
- Prevented dependencies in public KPatch headers from changing kernel KMI CRCs.

* fix: keep link bandwidth and signal strength out of default requests
* Feat/system dynamic colors

## New Contributors
* @midori01 made their first contribution in https://github.com/soranerai/vpnhide_next/pull/135
* @rolling-beans made their first contribution in https://github.com/soranerai/vpnhide_next_backend/pull/38
* @reF1nd made their first contribution in https://github.com/soranerai/vpnhide_next_backend/pull/37

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.9.4`

发布时间：2026-12-04（59 分钟前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.9.4)

没有迁移。运行场景秘书或具有自己的 Composer 或 Steward 提示符的场景主管的部署需要更改提示行：在部署之前阅读迁移指南。模型预设需要此版本：较旧的引擎会忽略“[model_presets]”和“model_preset”而不会出现错误，并在默认模型上运行这些任务，因此在升级后将配置移至预设，并将配置与引擎一起回滚。

## 特点

- **模型预设** (#621)。 `[model_presets.<name>]` 命名一个 `model` + `fallback` 对一次，并且 `[tasks.*]` 块或层块用 `model_preset` 命名它，而不是写入两个键。块会执行​​其中之一：同时执行这两种操作的块会拒绝加载，命名未定义预设的块也会拒绝加载。 “温度”、“最大令牌”和其余的留在任务中。捆绑示例对共享一对的 11 个任务使用一个预设。请参阅模型预设。
- **秘书的“没什么值得注意的”**（#619）。当现场秘书无法判断她在哪里时，可以回答“（无）”。答案结束了链，该行存储有一个空场景，没有任何东西将其读取为一个位置；较早的纸币处于其真实年龄。附带的示例提示在询问“不确定”的地方进行询问，该位置被存储和携带。
- **图片中提示的地方**（#619）。内置的作曲家提示命名“[当前所在]”部分并在那里设置图片，“[当前状态]”在两者不一致的地方获胜。管家示例也阅读了该部分。

## 板条箱

- `eros-engine-llm`：`ModelPreset`、`ModelConfig::model_presets` 和 `ModelConfig::expand_presets`； `TaskConfig` 和 `TierConfig` 获得 `model_preset` (#621)。

## 文档

- 模型配置参考中的模型预设，英文和中文 (#622)。
- 秘书的回答，地点部分和 v2.9.4 迁移指南（#620）。

<details><summary>查看原文</summary>

No migration. Deployments that run the scene secretary, or the scene director with their own composer or steward prompt, have prompt lines to change: read the migrating guide before you deploy. Model presets need this version: an older engine ignores `[model_presets]` and `model_preset` without an error and runs those tasks on the default model, so move a config to presets after the upgrade, and roll the config back together with the engine.

## Features

- **Model presets** (#621). `[model_presets.<name>]` names a `model` + `fallback` pair once, and a `[tasks.*]` block or a tier block names it with `model_preset` in place of writing the two keys. A block does one or the other: one that does both refuses to load, as does one that names an undefined preset. `temperature`, `max_tokens` and the rest stay on the task. The bundled example uses one preset for the eleven tasks that shared a pair. See Model presets.
- **The secretary's "nothing to note"** (#619). The scene secretary can answer `（无）` when it cannot tell where she is. The answer ends the chain, the row is stored with an empty scene, and nothing reads it as a place; the earlier note stands at its true age. The shipped example prompt asks for it where it asked for `不确定`, which was stored and carried as a place.
- **The place in the picture prompts** (#619). The built-in composer prompt names the `[此刻所在]` section and sets the picture there, with `[此刻状态]` winning where the two disagree. The steward example reads the section too.

## Crates

- `eros-engine-llm`: `ModelPreset`, `ModelConfig::model_presets` and `ModelConfig::expand_presets`; `TaskConfig` and `TierConfig` gain `model_preset` (#621).

## Docs

- Model presets in the model config reference, English and Chinese (#622).
- The secretary's answer, the place section and the v2.9.4 migrating guide (#620).

</details>

---

### [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) `📝 提交` `f61f938`

发布时间：2026-12-04（2 小时前）｜ [查看提交](https://github.com/Claude-Guardian/Claude-Guardian/commit/f61f9381f6c3e95dd3ac6431402ad1219511c3a5)

*（原文，翻译暂不可用）*

Change ProxyLane link to include referral code

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `✅ 正式版` `2.0.0`

发布时间：2026-12-04（6 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/2.0.0)

*（原文，翻译暂不可用）*

### tips: 如果你常用该项目，推荐前往 Pre-release  或  Action 处下载最新滚动构建并开启 Beta 版检查更新
---

## 2.0.0 更新日志
* 实在是太多变动了，写不下  直接去看项目新的 README 吧

## Contributors
* Members: @Inefy-03 @leset0ng @wushidia 
* @xiaojiang233 made their first contribution in https://github.com/MeiloX/MeiloX/pull/60
* @Nyx-233 made their first contribution in https://github.com/MeiloX/MeiloX/pull/64
* @myouo made their first contribution in https://github.com/MeiloX/MeiloX/pull/86
* @mcokss made their first contribution in https://github.com/MeiloX/MeiloX/pull/109
* @reindex-ot made their first contribution in https://github.com/MeiloX/MeiloX/pull/119
* @lladlam made their first contribution in https://github.com/MeiloX/MeiloX/pull/139
* @fafafafaer made their first contribution in https://github.com/MeiloX/MeiloX/pull/148

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-12-03（11 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `nix/v2.2.0-build.8`

发布时间：2026-12-04（2 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/nix/v2.2.0-build.8)

Desktop 2.2.0-build.8 的包管理器资源。

<details><summary>查看原文</summary>

Package-manager assets for Desktop 2.2.0-build.8.

</details>

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `aaed4a3`

发布时间：2026-12-04（5 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/aaed4a3e8b562cfa573f979d93317608e87a9da5)

*（原文，翻译暂不可用）*

feat(mihomo): add congestion-controller: 'bbr3' #81

---

### [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) `📝 提交` `a3b4e73`

发布时间：2026-12-04（2 小时前）｜ [查看提交](https://github.com/tingaicompass/AI-Compass/commit/a3b4e7304a6595722f351df132a65b43bc4b0259)

AI-Compass：同步第 68 期前沿速览周报

---

### [z-mio/ParseHub](https://github.com/z-mio/ParseHub) `✅ 正式版` `v2.4.8`

发布时间：2026-12-04（42 分钟前）｜ [查看 Release](https://github.com/z-mio/ParseHub/releases/tag/v2.4.8)

*（原文，翻译暂不可用）*

*  chore: 发布 2.4.8

---

### [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) `📝 提交` `240c122`

发布时间：2026-12-04（3 小时前）｜ [查看提交](https://github.com/myikuns/jichangtz-tuijian/commit/240c122ba87c3b0425d76f0529d751bd00a6d5da)

*（原文，翻译暂不可用）*

Update README.md

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `798d7df`

发布时间：2026-12-04（5 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/798d7df98f250c8ab7299cda51eaa8a33f0f0c31)

*（原文，翻译暂不可用）*

搬迁 2026-02-27、2026-02-28 两个区块到分册

---

### [KaringX/clashmi](https://github.com/KaringX/clashmi) `🧪 测试版` `v1.0.34.2001`

发布时间：2026-12-04（5 小时前）｜ [查看 Release](https://github.com/KaringX/clashmi/releases/tag/v1.0.34.2001)

1. iOS：增加了对iPhone Duo的支持
2.iOS：#638
3. iOS/macOS：修复了如果由于相同错误而连接失败，后续连接尝试将一直停留在“正在加载”状态直至超时的问题
4.其他改进

iOS应用商店：https://apps.apple.com/us/app/clash-mi/id6744321968

<details><summary>查看原文</summary>

1. iOS: Added support for iPhone Duo
2. iOS: #638
3. iOS/macOS: Fixed an issue where, if a connection failed due to the same error, subsequent connection attempts would remain stuck in a "loading" state until timing out
4. Other improvements

ios appstore: https://apps.apple.com/us/app/clash-mi/id6744321968

</details>

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `4cc0a52`

发布时间：2026-12-04（7 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/4cc0a52af69e68c4a1388905dbf02015e6d42c85)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202612032237`

发布时间：2026-12-03（10 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202612032237)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `3b1f715`

发布时间：2026-12-03（14 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/3b1f715c9e0202422ae948508fcb3729cb25686b)

*（原文，翻译暂不可用）*

20261203

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `01501d4`

发布时间：2026-12-03（9 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/01501d4a0dbb19f13478588acd42a05f74d6d462)

*（原文，翻译暂不可用）*

Update 2026/12/04

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `256aeeb`

发布时间：2026-12-04（8 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/256aeebac8daada980cbe8aace7d619afbacba5c)

*（原文，翻译暂不可用）*

2026-12-04

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.4-8816.ge3c798c`

发布时间：2026-12-04（11 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.4-8816.ge3c798c)

源提交：e3c798c335d101dc5a4b4b38314a4dd75e79cdae

自 v2026.12.4-8815.g2f79f11 以来的更改：
- e3c798c 修复：在标题提要中保留链接的博客文章
- b49011e 杂务：将不和谐 API 类型从 0.38.60 提升到 0.38.62 (#24135)
- e05db37 琐事：将 tldts 从 7.6.3 提升到 7.6.4 (#24136)
- 346e0e2 杂务：凹凸 vite-tsconfig-paths (#24137)
- 9639334 杂务：将 @vercel/nft 从 2016 年 11 月 1 日提升到 2018 年 11 月 18 日 (#24133)
- 391dcb6 杂务：碰撞@标量/hono-api-reference (#24131)

<details><summary>查看原文</summary>

Source commit: e3c798c335d101dc5a4b4b38314a4dd75e79cdae

Changes since v2026.12.4-8815.g2f79f11:
- e3c798c fix: keep linked blog articles in the headline feed
- b49011e chore: bump discord-api-types from 0.38.60 to 0.38.62 (#24135)
- e05db37 chore: bump tldts from 7.6.3 to 7.6.4 (#24136)
- 346e0e2 chore: bump vite-tsconfig-paths (#24137)
- 9639334 chore: bump @​vercel/nft from 1.11.16 to 1.11.18 (#24133)
- 391dcb6 chore: bump @​scalar/hono-api-reference (#24131)

</details>

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `ba76493`

发布时间：2026-12-03（14 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/ba764935c81cfa18f6e06e58e4a9d0f96af3066e)

*（原文，翻译暂不可用）*

chore: update embyserver latest version

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.4-8816.ge3c798c` | 正式版 | 2026-12-04 | 11 分钟前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.7` | 正式版 | 2026-12-04 | 39 分钟前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 42 分钟前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-04 | 52 分钟前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.4` | 正式版 | 2026-12-04 | 59 分钟前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.11.2-rc.1` | 测试版 | 2026-12-04 | 1 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261204.47284095854.1.g43e0021289ee` | 测试版 | 2026-12-04 | 1 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 2 小时前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-04 | 2 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `nix/v2.2.0-build.8` | 测试版 | 2026-12-04 | 2 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.65.0` | 正式版 | 2026-12-04 | 2 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-04 | 2 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 3 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2001` | 测试版 | 2026-12-04 | 5 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-04 | 5 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-04 | 5 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `2.0.0` | 正式版 | 2026-12-04 | 6 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.4` | 正式版 | 2026-12-04 | 6 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-04 | 7 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-04 | 7 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-04 | 8 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-03 | 9 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612032237` | 正式版 | 2026-12-03 | 10 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.20.0` | 正式版 | 2026-12-03 | 10 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-03 | 11 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.0` | 正式版 | 2026-12-03 | 13 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-03 | 14 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-03 | 14 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.508` | 正式版 | 2026-12-03 | 14 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-03 | 16 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 18 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 18 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.0` | 测试版 | 2026-12-03 | 20 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.03.2-release` | 正式版 | 2026-12-03 | 21 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 23 小时前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 23 小时前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `81-12.48.1-prod.01` | 正式版 | 2026-12-03 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.36` | 正式版 | 2026-12-03 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 1 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 1 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 1 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.4.6.7-beta` | 测试版 | 2026-12-02 | 2 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 2 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 2 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-01_22-36` | 正式版 | 2026-12-01 | 2 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.11` | 正式版 | 2026-12-01 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc04` | 测试版 | 2026-12-01 | 2 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 2 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 2 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 2 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.16` | 测试版 | 2026-12-01 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.9` | 正式版 | 2026-12-01 | 2 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 3 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 3 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 4 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 4 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 4 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 4 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.332` | 正式版 | 2026-11-29 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 5 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 5 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 6 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 6 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 6 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 6 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 6 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 6 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 7 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 7 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 7 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 7 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 7 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 8 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 8 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 8 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 8 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 8 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 8 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 9 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 9 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 9 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 9 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 10 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 10 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 10 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 11 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 12 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 12 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 13 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 13 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 14 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 15 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 15 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 16 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 16 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 17 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 17 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 19 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 19 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 20 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 21 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 21 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 21 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 22 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 23 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 23 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 23 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 24 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 24 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 25 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 25 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 25 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 25 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 26 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 26 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 27 天前 |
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
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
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