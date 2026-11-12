# ⭐ Star 动态看板

> 生成时间：2026-11-12 20:35:36 UTC ｜ 共 214 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（14）

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.18`

发布时间：2026-11-12（5 小时前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.18)

本版是一次对齐发布：四个卫星仓（皮肤中心、宠物、社区插件索引、预设中心）同版本到 `0.4.18`，并把它们的 `@deepseek-ai/*` SDK cohort 从 `0.2.2-rc.1` 对齐到 `0.2.2-rc.2`，`dsh.engines.dsh` 与 `@deepseek-ai/dsh` 对等依赖下限随之抬到 `>=0.2.2-rc.2`——此前卫星仓仍声明 rc.1，与全家桶的实际宿主下限不一致。本仓自身的宿主下限与 `0.4.17` 相同（`>=0.2.2-rc.2`），没有新的用户可见功能；同时把 `pnpm lint` 从「只报告不阻断」改成真门禁：规则集按本仓写法收敛、存量 1239 条清零。

> **卫星仓与主仓同版本、同 cohort**：`@linxin666/dsh-client-ui-skin-center`、`@linxin666/dsh-pet`、`@linxin666/dsh-client-ui-community-plugins`、`@linxin666/dsh-client-ui-preset-center` 四个包由各自仓库以 `0.4.18` 先发，本仓再以同号跟进，聚合包对它们的依赖范围一并移到 `^0.4.18`。四个仓的宿主下限现在与本仓同源。
> **宠物的运行时依赖修复**：`0.2.2-rc.2` 的 `@deepseek-ai/dsh-llm` 在 `lib/index.js` 里运行时 `import '@deepseek-ai/dsh-error'`，而 `autoInstallPeers: false` 不会把这条 peer 装上，干净安装的测试套件会直接报 `Cannot find package '@deepseek-ai/dsh-error'`。`@linxin666/dsh-pet@0.4.18` 已把它显式写进开发依赖。
> **lint 门禁转阻断**：`.oxlintrc.json` 关掉 9 条与本仓写法必然冲突的规则（顺序 IO 的 `await in loop`、函数外提、标识符遮蔽、spread 更新、DOM 处理函数赋值等），`docs/archive/` 作为冻结快照排除；余下 293 条按修代码处理，只在两处保留注明理由的逐行豁免。CI 的 lint 步骤不再带 `|| true`，新出现的 finding 即回归。

### 升级须知

- **宿主下限没变**：仍是 `@deepseek-ai/dsh >= 0.2.2-rc.2`，与 `0.4.17` 相同；npm 上 `latest` 依旧指向 `0.2.2-rc.1`，用 `latest` 装出来的宿主不满足下限，装宿主用 `npm i -g @deepseek-ai/dsh@next`。
- **卫星包要求同一宿主**：四个卫星包 `0.4.18` 起声明 `>=0.2.2-rc.2`。已经是 `0.4.17` 的用户升上来不需要迁移动作，profile、看板账本与设置 key 一个都没变。

### 其他改动

- [satellites] 四个卫星仓对齐 `0.4.18` 并迁到 `0.2.2-rc.2` cohort，其 `dsh.engines.dsh` 与 peer 下限同步抬到 `>=0.2.2-rc.2`
- [pet] 补上 `@deepseek-ai/dsh-error` 开发依赖：rc.2 的 `dsh-llm` 在运行时 import 它，缺这条依赖会让干净安装的测试与发布门禁直接失败
- [tooling] `pnpm lint` 从报告型检查改成阻断门禁：规则集按本仓写法收敛、存量清零，CI 不再吞掉 lint 结果
- [lib] `dsh-market` 与 `dsh-web-all` 提交的 `lib/` 随版本号重建

<details><summary>查看原文</summary>

<details>
<summary>English</summary>

This is an alignment release: the four satellite repositories (skin center, pet, community plugin index, preset center) ship the same `0.4.18` and move their `@deepseek-ai/*` SDK cohort from `0.2.2-rc.1` to `0.2.2-rc.2`, so `dsh.engines.dsh` and the `@deepseek-ai/dsh` peer floor rise to `>=0.2.2-rc.2` - until now the satellites still declared rc.1 and disagreed with the family's real host floor. This repository's own floor is unchanged from `0.4.17` (`>=0.2.2-rc.2`), there is no new user-visible feature, and `pnpm lint` turns from a report-only step into a real gate: the rule set is tuned to this codebase's idioms and the 1239 standing findings are gone.

> **Satellites ship the same version and cohort as this repository**: `@linxin666/dsh-client-ui-skin-center`, `@linxin666/dsh-pet`, `@linxin666/dsh-client-ui-community-plugins` and `@linxin666/dsh-client-ui-preset-center` publish `0.4.18` from their own repositories first, this repository follows with the same number, and the aggregate's dependency ranges move to `^0.4.18` with them. All four now declare the same host floor as this repository.
> **A runtime dependency fix in the pet plugin**: `@deepseek-ai/dsh-llm` at `0.2.2-rc.2` imports `@deepseek-ai/dsh-error` at runtime from `lib/index.js`, and `autoInstallPeers: false` does not install that peer, so a clean install fails the test suite outright with `Cannot find package '@deepseek-ai/dsh-error'`. `@linxin666/dsh-pet@0.4.18` declares it as a development dependency.
> **The lint gate now blocks**: `.oxlintrc.json` turns off nine rules that necessarily conflict with this codebase's idioms (sequential IO's await in loop, function hoisting, identifier shadowing, spread updates, DOM handler assignment and similar), `docs/archive/` is excluded as a frozen snapshot, and the remaining 293 findings were fixed in code with only two reasoned per-line waivers. The CI lint step no longer carries `|| true`, so a new finding is a regressi

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.23`

发布时间：2026-11-12（27 分钟前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.23)

预构建的无可挑剔的引擎二进制文件（engine-v0.1.23）。启动器、npm shim 和完美安装会在第一次运行时下载它们。文档：https://impeccable.style

<details><summary>查看原文</summary>

Prebuilt impeccable engine binaries (engine-v0.1.23). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `e385794`

发布时间：2026-11-12（5 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/e3857943ddb53b1d2ea13d346be2e06709b2be19)

同步引擎

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.11.0`

发布时间：2026-11-12（5 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.11.0)

### 安全

- 使用已知漏洞更新了第三方依赖项，包括模型使用的 HTTP 客户端、邮件和抓取连接、邮件发送器以及 XML 和 Markdown 解析器。
- 开发启动器的数据库清理仅接受其生成的数据库名称并引用它们，因此伪造的数据库元数据无法再注入 SQL 或将清理指向另一个文件夹。这仅影响源签出。

### 添加

- 在运行 macOS 26 或更高版本的 Apple 芯片 Mac 上，桌面应用程序的 **此计算机** 无需 Docker 即可运行。该应用程序会在您第一次选择它时下载它所需的内容，并且每个机器人的计算机都作为自己的小型虚拟机运行，并带有防火墙，可以使其访问互联网，但不能访问您的 Mac 或本地网络。如果您已经在 Docker 上运行这台计算机，该应用程序会询问一次是否移动您的机器人和数据； Docker 被停止，而不是被删除。 Intel Mac、较旧的 macOS、Linux 和 Windows 继续使用 Docker（这台计算机位于没有 Docker 的 Mac 上）。
- 链接您的 Teams 帐户（消息传递应用程序）后，通过 Microsoft Teams 直接消息向您的机器人发送消息。
- 例程可以监视公共 HTTPS 地址并仅在其响应更改时运行，而无需启动计算机（例程）。
- 当此计算机需要 Docker 但缺少 Docker 时，桌面应用程序会提供一个按钮来下载正确的 Docker 桌面安装程序，如果 Docker 已停止，则打开 Docker，并在 Docker 运行后自行继续安装。

### 已更改

- Webhook 和电子邮件例程运行现在遵循所有者的批准模式和 **始终允许** 列表，而不是在每个步骤中询问。 Webhook 或电子邮件中的文本可以尝试引导机器人，因此您的**始终允许**列表中的工具将在其上运行，而无需人员查看（批准）。
- 当机器人需要您使用其计算机时，其卡片会显示屏幕静止画面，其中包含 **跳过**、**我完成** 和 **取得控制**，并在确定后折叠成一行。
- 机器人的聊天不再显示启动网络钩子、电子邮件或聊天消息例程的提示；它只显示什么

<details><summary>查看原文</summary>

### Security

- Updated third-party dependencies with known vulnerabilities, including the HTTP client used by model, mail and scraping connections, the mail sender, and XML and Markdown parsers.
- The development launcher's database cleanup accepts only database names it generated and quotes them, so forged database metadata can no longer inject SQL or point the cleanup at another folder. This affects source checkouts only.

### Added

- On Apple silicon Macs running macOS 26 or newer, the desktop app's **This computer** runs without Docker. The app downloads what it needs the first time you pick it, and each bot's computer runs as its own small VM with a firewall that lets it reach the internet but not your Mac or local network. If you already run This computer on Docker, the app asks once whether to move your bots and data; Docker is stopped, not removed. Intel Macs, older macOS, Linux and Windows keep using Docker (This computer on a Mac without Docker).
- Message your bots from Microsoft Teams direct messages after linking your Teams account (messaging apps).
- Routines can watch a public HTTPS address and run only when its response changes, without starting a computer (routines).
- When This computer needs Docker and it is missing, the desktop app offers one button to download the right Docker Desktop installer, opens Docker if it is stopped, and continues setup on its own once Docker is running.

### Changed

- Webhook and email routine runs now follow the owner's approval mode and **Always allow** list instead of asking on every step. Text in a webhook or email can try to steer the bot, so a tool on your **Always allow** list will run on it without a person looking (approvals).
- When a bot needs you to use its computer, its card shows a still of the screen with **Skip**, **I'm done** and **Take control**, and folds into one line once settled.
- A bot's chat no longer shows the prompt that started a webhook, email or chat-message routine; it shows only what

</details>

---

### [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) `📝 提交` `9e6c108`

发布时间：2026-11-12（8 小时前）｜ [查看提交](https://github.com/Cyrene963/hermes-patches/commit/9e6c10898f06ba404b80002167d0206278ffd4b0)

*（原文，翻译暂不可用）*

ci: restore

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-12（4 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `🧪 测试版` `v1.6.7-beta2`

发布时间：2026-11-12（4 小时前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.7-beta2)

## 简体中文

本测试版基于 1.6.7-beta1，新增监测模板、重装后恢复设置和 MIUI、澎湃 OS 私有权限的尝试性监测，并改进安装监听进程的稳定性和诊断日志。可从 1.6.6 或 1.6.7-beta1 直接覆盖安装升级。

### 新增与改进

- 新增监测模板。“实验性功能”页的“监测模板”取代原来的配置示例，提供内置模板，并支持新建、重命名、编辑和删除自定义模板。
  - 套用模板时可一次选择多个应用，确认页列出每项权限套用后的设置。访问监测开启期间不能套用，模板仍可查看和编辑。
  - 自定义模板包含在备份中。
- 访问监测可尝试监听 MIUI、澎湃 OS 的私有权限（#27）。这些权限只在上报了私有权限的设备上出现，位于“显示全部监测点”之后的列表，并标明未经验证。
  - 私有权限与标准权限分开注册。系统拒绝私有权限的监听时，标准权限的监测不受影响。
  - 访问监测开关下方显示私有权限的注册结果：已注册、被系统拒绝及原因，或无法确认。
  - 系统是否接受这类监听、是否上报访问，尚未在 MIUI 或澎湃 OS 设备上验证。
- 新增“重装后恢复设置”（#27）。开启后，应用卸载时保留其修改记录 30 天，重新安装时按 AppOpsNext 此前的设置恢复，不再套用新装应用模板。此项默认关闭。
- 批量修改完成后，可重试失败的项目，结果并入同一份报告。
- “实验性功能”页新增“停止后台任务”，一次关闭访问监测并结束安装监听进程，“安装后立即套用”也随之关闭。该项下方显示当前在运行的后台任务。
- 权限修改标记的判断更准确。检测到某项设置被 AppOpsNext 以外的途径改动后，即使其值又变回 AppOpsNext 设置的模式，也不再显示“经 AppOpsNext 修改”，直到在 AppOpsNext 中重新修改该项。
  - 这类设置不再计入“经 AppOpsNext 修改”的筛选和排序。
  - 只有 AppOpsNext 运行期间检查到的改动才会被识别。
- 通知页的新装应用规则结果可以清空。
- 特权后端未连接时，应用详情页提供“查看连接状态”入口。
- 诊断日志减少重复内容，并将警告、错误、后端连接变化等重要记录与常规记录分开保留，同样的行数可覆盖更长时间。诊断报告新增进程一节，列出 AppOpsNext 与 Shizuku 的相关进程。
- 改进了部分 UI 设计。

### 修复

- 修复安装监听进程被系统结束后不再恢复的问题（#27）。进程意外退出后会自动重新启动。
- 修复 Shizuku 服务重启后可能同时存在多个安装监听进程的问题（#27）。当前进程连接后会结束多余的同名进程。
- 修复先开启“安装后立即套用”、后授予 Shizuku 权限时，安装监听进程不启动的问题。
- 修复关闭“安装后立即套用”后立即重新开启时，安装监听进程可能约 45 秒无法连接的问题。开关在进程启动或结束期间暂时不可操作。

<details><summary>查看原文</summary>

## English

This beta builds on 1.6.7-beta1. It adds monitor templates, restore after reinstall, and experimental monitoring of MIUI and HyperOS private permissions. It also makes the install watcher more stable and the diagnostic log shorter. You can install it over 1.6.6 or 1.6.7-beta1.

### New and improved

- Added monitor templates. On the Experimental features page, Monitor templates replaces the configuration examples. It has built-in templates, and you can create, rename, edit and delete your own templates.
  - You can apply a template to several apps at one time. The confirmation lists the setting that each permission gets. You cannot apply a template while the access monitor is on, but you can still read and edit templates.
  - Backups include your own templates.
- The access monitor can try to watch MIUI and HyperOS private permissions (#27). These permissions show only on a device that reports them. They are in the list behind Show all monitoring points, with a label that says they are not verified.
  - AppOpsNext registers private permissions apart from standard permissions. If the system refuses to watch a private permission, the access monitor still watches the standard permissions.
  - The text below the Access monitor switch shows the result for private permissions: registered, refused by the system with the reason, or not confirmed.
  - This is not yet tested on a MIUI or HyperOS device. It is not known if the system accepts these watchers or reports accesses.
- Added Restore settings after reinstall (#27). When it is on, AppOpsNext keeps the change records of a removed app for 30 days. When the app is installed again, AppOpsNext restores the settings it set before and does not apply the new app template. The setting is off by default.
- After a batch change, you can run the failed changes again. The new results go into the same report.
- The Experimental features page has a new action, Stop background work. It turns off the access moni

</details>

---

### [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) `📝 提交` `d554081`

发布时间：2026-11-12（1 小时前）｜ [查看提交](https://github.com/bilibili/Index-Translate/commit/d55408179d28f8c5f007a352145674ce9b84cbcf)

*（原文，翻译暂不可用）*

docs: close Chinese README sync issue

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.4.2`

发布时间：2026-11-12（7 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.2)

- 适配了官方 Telegram Desktop 7.4.2
- 改善了多窗口布局，现在重新打开窗口时会分别恢复各自的聊天列表和侧栏宽度
- 新增了消息发送者名称前的第三方验证标记，现在可以直接在聊天中查看验证状态
- 改善了聊天内的视频播放，现在支持直接播放 1920 × 1920 的视频
- 修复了新建话题首条消息不显示的问题
- 修复了切换聊天文件夹时两个聊天列表同时显示的问题
- 修复了跳转消息时将未加载的目标误判为不存在，或尚未定位目标就结束跳转的问题
- 修复了在聊天列表上拖动聊天时，t.me 链接被误写入消息草稿的问题
- 改善了文章编辑器的删除操作，现在会保留正确的光标位置，删除表格行时也会保留跨行合并的单元格
- 修复了刷新拼写词典后仍使用旧词典文件的问题
- 修复了打开动态浏览记录菜单时退出应用导致崩溃的问题
- 修复了关闭窗口材质后聊天切换动画背景透明的问题

<details><summary>查看原文</summary>

- Adapted to official Telegram Desktop 7.4.2
- Improved multi-window layouts, which now remember each window's chat list and side panel widths independently when reopened
- Added third-party verification badges before message authors' names, so you can now see their verification status directly in chats
- Improved inline video playback, which now supports 1920 × 1920 videos directly in chats
- Fixed an issue with newly created topics that previously caused the first message to be missing
- Fixed an issue with switching chat folders that previously caused two chat lists to appear at once
- Fixed an issue with message navigation that previously reported unloaded target messages as missing or completed a jump before reaching its target
- Fixed an issue with dragging chats over the chat list that previously inserted an unwanted t.me link into the message draft
- Improved article editing, which now preserves the intended cursor position after deleting content and keeps row-spanning cells when removing table rows
- Fixed an issue with spelling dictionary refreshes that previously kept using old dictionary files
- Fixed an issue with exiting the app while a story views menu was open that previously caused a crash
- Fixed an issue with chat-switch animations that previously made their background transparent when window material was disabled

</details>

---

### [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) `✅ 正式版` `3.0.1`

发布时间：2026-11-12（1 小时前）｜ [查看 Release](https://github.com/Ajaxc/WeChatList/releases/tag/3.0.1)

"启用全新设计界面，操作更丝滑，体验更佳，优化了操作逻辑",
"首个跨平台版本发布，支持Windows、macOS和Linux，包括统信UOS、麒麟等",
"移植原Windows版中的所有功能，支持导出多种格式",
"增加自定义文章导入功能，支持导入单篇文章、合集、专题等",
"增加自动采集待排队中公众号功能",
"修复原Win版本中在某些特定情况下导出PDF出现乱码的问题",
"修复文章列表标题有换行符导致撑开列表问题",
"修复识别到微信广告Id的问题",
"修复设备名称是中文时，授权失败的问题",
"修复排队后点击采集时提示接入已达上限的问题",
"修复Mac安装包无法打开的问题",
"修复使用说明打开时软件可能会闪退的问题",
"其他细节优化"

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `c817a8c`

发布时间：2026-11-12（7 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/c817a8ce0d3a59066e970e5618c3a3ce10b241e7)

添加 造梦橱窗

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `890c17f`

发布时间：2026-11-12（2 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/890c17f3d49bf560a431853b8f4e521b8606a2f3)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) `🧪 测试版` `draft`

发布时间：2026-11-12（2 小时前）｜ [查看 Release](https://github.com/hiddify/hiddify-app/releases/tag/draft)

*（原文，翻译暂不可用）*

**Download based on your OS:**

**بر اساس سیستم عامل خود دانلود کنید:**

## Downloads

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

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `291c620`

发布时间：2026-11-12（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/291c6207af69b3559bd99387490bbff603c9d545)

*（原文，翻译暂不可用）*

20261112

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-12 | 2 分钟前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.23` | 正式版 | 2026-11-12 | 27 分钟前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-12 | 1 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.1` | 正式版 | 2026-11-12 | 1 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-12 | 2 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-12 | 3 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7-beta2` | 测试版 | 2026-11-12 | 4 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-12 | 4 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.18` | 正式版 | 2026-11-12 | 5 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-12 | 5 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.11.0` | 正式版 | 2026-11-12 | 5 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-12 | 7 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.2` | 正式版 | 2026-11-12 | 7 小时前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 8 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v48` | 正式版 | 2026-11-12 | 9 小时前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 10 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 10 小时前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.1` | 正式版 | 2026-11-12 | 11 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-12 | 11 小时前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 11 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 11 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-12 | 11 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.5` | 正式版 | 2026-11-12 | 12 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-12 | 12 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.12-8637.9b47c74` | 正式版 | 2026-11-12 | 13 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-12 | 17 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.6` | 正式版 | 2026-11-12 | 17 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 18 小时前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 18 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-12 | 20 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-11 | 21 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611112234` | 正式版 | 2026-11-11 | 22 小时前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.2` | 测试版 | 2026-11-11 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 1 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-11 | 1 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.1-released` | 正式版 | 2026-11-11 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-11 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.7.0` | 正式版 | 2026-11-11 | 1 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.9` | 正式版 | 2026-11-11 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-11 | 1 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 1 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 1 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.21` | 正式版 | 2026-11-11 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.4` | 测试版 | 2026-11-11 | 1 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 1 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 2 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 2 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3131` | 测试版 | 2026-11-10 | 2 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 2 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 2 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 2 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 2 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 2 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 2 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 2 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-09_22-34` | 正式版 | 2026-11-09 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 3 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.11` | 正式版 | 2026-11-09 | 3 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.1` | 正式版 | 2026-11-09 | 3 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 3 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 3 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 4 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-979e175` | 测试版 | 2026-11-08 | 4 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 4 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.326` | 正式版 | 2026-11-08 | 4 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 4 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 4 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `16-1.16` | 正式版 | 2026-11-08 | 4 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 4 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 4 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 4 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 5 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 5 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 5 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 5 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 5 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 5 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 6 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 6 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 6 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 6 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 6 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 7 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 7 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 8 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 8 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 8 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 8 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 9 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 9 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 9 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 9 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 9 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 9 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 9 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 9 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 10 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 10 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 11 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 11 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 11 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 11 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 11 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 11 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 12 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 12 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 13 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 14 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 16 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 16 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 17 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 17 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 18 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 19 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 19 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 21 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 23 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 25 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 27 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 28 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 28 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 29 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.8-release` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 1 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 1 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 3 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 4 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 9 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 10 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 10 个月前 |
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