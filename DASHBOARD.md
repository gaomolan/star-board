# ⭐ Star 动态看板

> 生成时间：2026-11-26 03:52:18 UTC ｜ 共 225 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（14）

### [baocode-dev/baocode](https://github.com/baocode-dev/baocode) `✅ 正式版` `v2.0.7`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/baocode-dev/baocode/releases/tag/v2.0.7)

此版本允许您复制、引用或询问对话中选定的文本，将聊天网格从 2×2 中解放出来，一键再次运行停止或失败的上一轮，并修复了 Linux 和 Windows 上的多个问题。

新
- 在对话中选择的文本上方会出现一个横条：复制、引用（作为标签写入正在写入的消息中）和顺便说一句。
- 聊天网格不再是固定的 2×2：沿行或列分割窗格，窗口有足够的空间。
- 停止或失败的上一回合有一个“再次运行此回合”按钮；可以首先更改模型，与编辑一样，系统会询问您更改的文件是否会返回。
- 代理建议两到四个答复；按住 ⌘ 或 Ctrl 键并单击以选择多个并将它们一起发送。
- 发送的图像将保存为文件，并且代理会被告知位置，因此它可以上传或附加您发送的图像。
- 对话的文件页面已在终端中打开。
- 测试失败的模型：单击“失败”以复制错误，或使用该行菜单中的“复制错误”。

改进
- 从斜线命令（例如/code-review）运行的技能会显示其工作情况，而不是在完成之前保持空白。
- 当应用程序退出时，在运行回合后排队的消息将返回到编辑器中，并保留以供下一次运行。
- 当您离开时，与预定作业的对话或循环等待会保留其进程，因此它们会准时出现。

固定
- 选择栏仅显示在所有其他选择上。
- 当界面大小不是 100% 时，消息的编辑器会关闭其消息，或者在一个短窗口中消失。
- Windows：关闭没有托盘图标的窗口可将其最小化，而不是让应用程序无法运行；可以识别 PowerShell 存储执行别名。
- Windows：Ctrl+Y 在 Markdown 编辑器和作曲器中重做。
- Linux：该包声明了其 GL 库，修复了最小桌面上启动时的崩溃问题；带有杂散字节的证书包不再丢弃每个证书；代码字体在 CJK 语言环境下保持等宽

<details><summary>查看原文</summary>

This release lets you copy, quote or ask by the way about text selected in the conversation, frees the chat grid from its 2×2, runs a stopped or failed last turn again in one click, and fixes several issues on Linux and Windows.

New
- Text selected in the conversation gets a bar over it: Copy, Quote (into the message being written, as a tag) and By the Way.
- The chat grid is no longer a fixed 2×2: split panes along rows or columns, as many as the window has room for.
- A stopped or failed last turn has a Run this turn again button; the model can be changed first, and as with an edit you're asked whether the files it changed go back.
- The agent suggests two to four replies; hold ⌘ or Ctrl while clicking to pick several and send them together.
- Images sent are kept as files and the agent is told where, so it can upload or attach the very one you sent.
- The conversation's files page has Open in Terminal.
- A model that failed its test: click Failed to copy the error, or use Copy Error in the row's menu.

Improved
- A skill run from a slash command (such as /code-review) shows its work as it goes instead of staying empty until done.
- Messages queued behind a running turn go back into the composer when the app quits, kept for the next run.
- A conversation with scheduled jobs or a loop waiting keeps its process when you switch away, so they come on time.

Fixed
- The selection bar showing on only every other selection.
- A message's editor opening off its message when Interface Size isn't 100%, or going out of view in a short window.
- Windows: closing the window with no tray icon up minimizes it instead of leaving the app running out of reach; PowerShell Store execution aliases are recognized.
- Windows: Ctrl+Y redoes in the markdown editor and the composer.
- Linux: the package declares its GL libraries, fixing a crash at start on minimal desktops; a certificate bundle with stray bytes no longer drops every certificate; code fonts stay monospaced under CJK locale

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `skill-v4.11.1`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.11.1)

- **Init 直接进入您的产品。** `/impeccable init` 以第一个问题开始。

<details><summary>查看原文</summary>

- **Init gets straight to your product.** `/impeccable init` opens with its first question.

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `5ffe226`

发布时间：2026-11-26（2 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/5ffe226dd2da32672de4b8290507a6631ae2e992)

同步引擎

---

### [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) `✅ 正式版` `backup-2026-11-25_22-33`

发布时间：2026-11-25（5 小时前）｜ [查看 Release](https://github.com/HenryChiao/MIHOMO_YAMLS/releases/tag/backup-2026-11-25_22-33)

*（原文，翻译暂不可用）*

##  Auto Backup
>  **Time:** 2026-11-25_22-33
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
| `Smart_Mode/edison/OneSmartProMCX.yaml` | 37.9 KB |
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

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.74`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.74)

上一发行版 v1.5.73。

**新增**
- 无水印保存：点开商品大图右下角出现 ，可「保存全部图片」或「保存指定张（输入序号）」，图片存到相册「小猪手」，不带闲鱼号水印
- 90 秒余额探针心跳：覆盖「10 点前攒满、10 点后一直不重启闲鱼」这种以前没有入口的情况；心跳带四道零请求门（今日已查 / 状态非空闲 / 配置关闭或未到 10 点 / 引擎忙），条件不满足不发任何请求

**修复**
- 新版闲鱼（7.29.x）点开大图没有 ：图片查看器已从 Flutter 容器换成原生页面 `DetailPhotoGalleryActivity`，且该类不 override `onCreate`，按类名挂 `onCreate` 永远挂不上（这也是前几版点了没反应的原因）。现在挂基类 `onCreate` + 构造器双路兜底，回调里按类名过滤注入；图集数据同时从 intent data 与 extras 的 `url_query_param` 两路解析
- 悬浮钮吞手势：容器由 `MATCH_PARENT` 改为 `WRAP_CONTENT` + 右下角定位，不再挡住图片查看器的左右滑动、双击缩放与长按
- 自动兑换从不触发：兑换入口原本都挂在「赚币标识2」上，而该标识要求渠道 28 项全部收口——浏览、进店类任务最终判定在服务端，常态收不满，标识就一直停在 0/1，余额过了 10 万也不兑换。现在轮次收尾无条件检查兑换，「10 点后 / 余额够 / 当日未兑」三道门仍在内部把关
- 日志：路由侦察加单实例去重与 300 字符截断，不再一次点图刷好几条两千多字符的长 URI

**安装**
覆盖安装即可，签名未变，LSPosed 勾选状态保留。

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.3`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.3)

**简体中文** · English

# EditHere 0.14.3

English

- 桌面工作台统一了截图、组图和批注操作，提供画笔、马赛克和裁剪工具。截图与长截图使用同一套工具条。
- AI 工具可通过统一 CLI 和 MCP 直接截取屏幕、窗口或网页，并将截图送入批注工作台。
- Windows 工作台在退出、更新或替换项目时保护未保存的截图和批注。更新检查、进度和取消均可在 B2 的「设置 → 诊断」中使用。
- 打开视频会使用视频编辑器，之后仍可回到 B2 处理截图。恢复启动自动截图和「新建批注（空窗口）」。
- Windows 发行包随附 WebView2 Loader，更新检查直接访问公开的发布接口。安装器等待同目录的桌面与 CLI 进程退出，并对短时文件占用重试。
- 修正 macOS 与 Linux 的 Skill 和统一 CLI/MCP 资源路径。
- 恢复 `v0.13.7` 的经典应用图标和 EditHere 字标，并将经典图标用于 Windows 可执行文件和安装包。
- 修复从 AI IDE 终端等受嵌套 Job Object 管理的环境自动唤起 Windows 桌面端失败的问题。
- 增强 WebView2 进程异常退出时的诊断与自动降级保护，改进更新列表分页和下载稳定性。
- 统一 32 个 AI 宿主的清单（`shared/ai-hosts.json`）和 CLI 版本来源，补齐简体中文、繁体中文和英文翻译。
- 中文界面会显示 Skill 同步失败的原因。遇到写入问题时，提示可由 AI 工具自行更新 Skill 或刷新路径。「仅已安装」筛选会在重启后恢复。
- DeepSeek Harness 用户可以单独下载 `EditHere-dsh.zip`，内含组图批注页面、本机服务、CLI 和 `edithere-dsh` Skill。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.3

简体中文

- The desktop workbench brings screenshots, image sets, and annotations together, with brush, mosaic, and crop tools. Standard and scrolling captures share the same toolbar.
- AI tools can use the unified CLI and MCP to capture a screen, window, or web page and send the result to the annotation workbench.
- The Windows workbench protects unsaved screenshots and annotations when quitting, updating, or replacing a project. Check for updates, view progress, and cancel from B2 Settings → Diagnostics.
- Opening a video uses the video editor and leaves B2 available for screenshots. Capture on startup and creating an empty annotation workspace work again.
- The Windows package ships the WebView2 Loader, and update checks use public release APIs directly. The installer waits for the desktop and CLI in the selected installation and retries brief file-sharing conflicts.
- Fixed the packaged Skill and unified CLI/MCP paths on macOS and Linux.
- Restored the classic `v0.13.7` app icon and EditHere wordmark, including the classic icon for Windows executables and the installer.
- Fixed automatic launch of the Windows desktop app from environments that use nested Job Objects, such as AI IDE terminals.
- Improved diagnostics and automatic fallback when a WebView2 process exits unexpectedly, as well as update list pagination and download reliability.
- Consolidated the 32 AI host entries in `shared/ai-hosts.json`, unified the CLI version source, and filled in missing Simplified Chinese, Traditional Chinese, and English translations.
- Skill sync errors follow the interface language. For write failures, EditHere suggests updating the skill or refreshing its paths through the AI tool. The installed-only filter is remembered after restart.
- DeepSeek Harness users can download `EditHere-dsh.zip` separately. It includes the image-set editor, local service, CLI, and `edithere-dsh` skill.

* ci: publish releases to Gitee and AtomGit
* 发布 EditHere 0.14.

</details>

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.10`

发布时间：2026-11-25（4 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.10)

*（原文，翻译暂不可用）*

## 2.0.0 — Desktop build 10

Open Quick Panel directly with `unic-desktop --quick-panel`. Quick Panel can now paste on supported Linux Wayland sessions. Smart Preview adds link previews to history, and device settings let you control sync for each channel on a device. This build also reduces startup delays, fixes Quick Panel recovery after an in-app update, and fixes history database migration for older v2 profiles. All paired devices must use v2.

**Source**: https://github.com/UniClipboard/UniClipboard/commit/92e31f4a0dc14a901db6bae99f0b92a7fc0f08c0

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## CLI Downloads

Standalone CLI: `cli/v2.0.0-build.9`. Desktop already includes its own private CLI and service.

These downloads are npm platform packages. Install through npm to use the launcher.

```sh
npm install -g @uniclipboard/cli@2.0.0-build.9
```

| Platform | Architecture | Download |
| --- | --- | --- |
| macOS | x86_64 | uniclipboard-cli-darwin-x64-2.0.0-build.9.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.9.tgz |
| Linux | x86_64 | uniclipboard-cli-linux-x64-2.0.0-build.9.tgz |
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2.0.0-build.9.tgz |
| Windows | x86_64 | uniclipboard-cli-win32-x64-2.0.0-build.9.tgz |
| Windows | ARM64 | uniclipboard-cli-win32-arm64-2.0.0-build.9.tgz |

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `92e31f4a0dc14a901db6bae99f0b92a7fc0f08c0`

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.4-beta.1`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.4-beta.1)

## 有所闻 NewsNook v1.9.4-beta.1

- 以 v1.9.3 正式版为基线，开启下一轮 beta。功能与正式版一致。

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `3fd5e2e`

发布时间：2026-11-26（1 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/3fd5e2e184037fa7d280164592e124bde7b10a06)

收录 2 项：锦囊匣（主版面）、SocialToAI（程序员版面）

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202611252234`

发布时间：2026-11-25（5 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202611252234)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `a04ea50`

发布时间：2026-11-26（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/a04ea508408297932060774db27402da81eb5227)

*（原文，翻译暂不可用）*

20261126

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `b0e0279`

发布时间：2026-11-25（4 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/b0e02795d28fdaf8f2c2c14c44ee7e8aa5318b22)

*（原文，翻译暂不可用）*

Update 2026/11/26

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `33d69ab`

发布时间：2026-11-26（3 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/33d69ab6d71293b7bb4a19da540cf5f9d8d0f927)

*（原文，翻译暂不可用）*

2026-11-26

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.26-8759.g48c81ea`

发布时间：2026-11-26（13 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.26-8759.g48c81ea)

*（原文，翻译暂不可用）*

Source commit: 48c81ea901d648b9bf1dff5289a43dbcbce9c02e

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.26-8759.g48c81ea` | 正式版 | 2026-11-26 | 13 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-26 | 1 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.3` | 正式版 | 2026-11-26 | 1 小时前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.7` | 正式版 | 2026-11-26 | 1 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.1` | 测试版 | 2026-11-26 | 1 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.11.1` | 正式版 | 2026-11-26 | 1 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.74` | 正式版 | 2026-11-26 | 1 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-26 | 2 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-26 | 3 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-26 | 3 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-25 | 4 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.10` | 测试版 | 2026-11-25 | 4 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611252234` | 正式版 | 2026-11-25 | 5 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-25_22-33` | 正式版 | 2026-11-25 | 5 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-25 | 7 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-25 | 7 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-25 | 11 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 14 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 14 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-pre.2+2` | 测试版 | 2026-11-25 | 15 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.2` | 测试版 | 2026-11-25 | 15 小时前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.12` | 正式版 | 2026-11-25 | 16 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-25 | 16 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.487` | 正式版 | 2026-11-25 | 16 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.25.1-release` | 正式版 | 2026-11-25 | 17 小时前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 19 小时前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 20 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-25 | 20 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.1` | 正式版 | 2026-11-25 | 20 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 21 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.4` | 正式版 | 2026-11-25 | 21 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 22 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-25 | 22 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.2` | 正式版 | 2026-11-25 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.17` | 正式版 | 2026-11-25 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.16.0` | 正式版 | 2026-11-24 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 1 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v58` | 正式版 | 2026-11-24 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 1 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0` | 正式版 | 2026-11-24 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-24 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 2 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.31` | 正式版 | 2026-11-24 | 2 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 2 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-23 | 2 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 2 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 2 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-23 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 2 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 3 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.0` | 正式版 | 2026-11-22 | 3 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 3 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 3 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 3 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 3 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 3 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 4 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 4 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 4 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 5 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 5 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 5 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 5 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 5 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 5 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 6 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 6 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 6 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 6 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 6 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 6 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 6 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 7 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 7 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 7 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 7 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 8 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 8 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 8 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 8 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 9 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 9 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 9 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 10 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 10 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 10 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 11 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 11 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 11 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 12 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 12 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 12 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 12 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 13 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 13 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 14 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 14 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 14 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 14 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 14 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 14 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 15 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 15 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 15 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 15 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 16 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 16 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 17 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 17 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 17 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 17 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 18 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 18 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 19 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 19 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 21 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 22 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 22 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 22 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 22 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 23 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 23 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 24 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 24 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 25 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 26 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 27 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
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