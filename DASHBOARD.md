# ⭐ Star 动态看板

> 生成时间：2026-12-01 13:28:28 UTC ｜ 共 226 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（20）

### [baocode-dev/baocode](https://github.com/baocode-dev/baocode) `✅ 正式版` `v2.0.12`

发布时间：2026-12-01（6 小时前）｜ [查看 Release](https://github.com/baocode-dev/baocode/releases/tag/v2.0.12)

此版本添加了与 VS Code 兼容的多编码文件支持、SSH 窗口中的本地文件放置选项卡、“~/.ssh/config”主机的每主机核心选择、反重力“/usage”模型配额显示、可配置的聊天发送快捷方式以及一套 SSH、反重力、Windows 和代理可靠性修复。

新
- IDE 和文件：添加与 VS Code 兼容的多编码文件支持（检测、重新打开并使用不同编码保存），并在 SSH 窗口内将拖放的本地文件作为本地选项卡打开。
- 远程 SSH：允许您为设置 -> SSH 服务器中“~/.ssh/config”中的条目选择每个主机的 Claude 核心（自动、内置或 Claude Code CLI）。
- 反重力 ACP：在上下文面板和设置中显示“/usage”模型配额，在重新启动时保留帐户/模型缓存，并添加手动刷新。
- 聊天和侧边栏：添加发送快捷方式设置（在 macOS 上支持 Cmd+Enter），并对正在运行的、固定的和最近的聊天中的侧边栏注意力弹出窗口进行排名。

改进
- 提示增强：保持增强提示简洁，删除长度拒绝，并澄清消息语言处理。
- 反重力和上游：与反重力自动标题相比，更喜欢辅助模型标题，并将 NovAPI 列为特色上游。

固定
- 远程 SSH：推迟在启动时连接未选择的 SSH 主机，修复身份验证排序、启动 2FA 竞争、重拨密码缓存、注定的 OTP 重拨和 SOCKS5 套接字错误，隔离 SSH Claude Code 模型选择和 CLI 发现，并恢复 Windows SSH PowerShell 探针。
- 反重力和 Windows：通过禁用“agy”自动更新检查来停止 Windows 控制台闪烁，从 ACP 和计划打开中的 Windows 驱动器路径中去除前导斜杠，解析无头 Linux 上模型和“/usage”的独立“gemini-dir”令牌，并通过“LocalAppData”而不是“TEMP”定位 Windows 浏览器桥端口文件。
- 聊天和代理：隔离流式块 ID，并在上游重复消息 ID 时分配唯一的回复 ID，并恢复复制/分叉按钮和

<details><summary>查看原文</summary>

This release adds VS Code-compatible multi-encoding file support, local file drop tabs in SSH windows, per-host core selection for `~/.ssh/config` hosts, Antigravity `/usage` model quota display, configurable chat send shortcuts, and a suite of SSH, Antigravity, Windows, and proxy reliability fixes.

New
- IDE & Files: adds VS Code-compatible multi-encoding file support (detect, reopen, and save with different encodings), and opens dropped local files as local tabs inside SSH windows.
- Remote SSH: lets you pick the Claude core (Automatic, Built-in, or Claude Code CLI) per host for entries from `~/.ssh/config` in Settings -> SSH Servers.
- Antigravity ACP: displays `/usage` model quota in the context panel and settings, persists the account/model cache across restarts, and adds manual refresh.
- Chat & Sidebar: adds a send shortcut setting (supporting Cmd+Enter on macOS) and ranks the sidebar attention popover across running, pinned, and recent chats.

Improved
- Prompt enhancement: keeps enhanced prompts concise, removes length rejections, and clarifies message language handling.
- Antigravity & Upstreams: prefers auxiliary model titles over Antigravity automatic titles, and lists NovAPI among featured upstreams.

Fixed
- Remote SSH: defers connecting unselected SSH hosts at startup, fixes auth ordering, startup 2FA races, redial password caching, doomed OTP redials, and SOCKS5 socket errors, isolates SSH Claude Code model selection and CLI discovery, and restores the Windows SSH PowerShell probe.
- Antigravity & Windows: stops Windows console flashes by disabling `agy` auto-update checks, strips leading slashes from Windows drive paths in ACP and plan opens, resolves isolated `gemini-dir` tokens for models and `/usage` on headless Linux, and locates the Windows browser bridge port file via `LocalAppData` instead of `TEMP`.
- Chat & Proxy: isolates streamed block IDs and assigns unique reply IDs when upstreams repeat message IDs, and restores copy/fork buttons and

</details>

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `eec1f4f`

发布时间：2026-12-01（4 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/eec1f4f3e8fae559751df3917333917425abb936)

*（原文，翻译暂不可用）*

Update Download Hosts

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.507`

发布时间：2026-12-01（3 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.507)

*（原文，翻译暂不可用）*

## 路由器更新

- **补齐双架构 Docker 离线镜像包**：随版本提供 `x64` 与 `arm64` 的 `open-box-v0.1.507-docker-linux-*.tar.gz` 及 `.sha256`，修复 `#1039` 中 `v0.1.506` 缺失 Docker 镜像包的问题。
- **优化节点浮层「解锁」页签排版**：统一平台、地区与状态三列 12px 字号，将行距对齐节点与风险页签并移除 Ofiii，收敛为 6 项流媒体 + 6 项 AI（TikTok、Amazon Prime、Disney+、Netflix、HBO MAX、4GTV / ChatGPT、Claude、Gemini、Copilot、Grok、Dola）对称一屏展示，减少无效探测。

本次仅更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-66` 与 `mihomo v1.19.34-openbox.27` 双内核，Geo 快照 `92c963c4`）；客户端未更新，仍沿用 `0.1.457.1` 正式版。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1`

发布时间：2026-12-01（5 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1)

*（原文，翻译暂不可用）*

Nightly build identity (not stable). Source: 5eb87e3054d17131b8433beebda273595a3c7a78
NIGHTLY.json SHA256: 28ed4004b79ff0d57467f4eb527cccaea586d8a3703687a729a5d540b5938dc1
craft-nightly-release-publication/v2:{"plan":{"identity":{"app":"craft-anything","channel":"nightly","published_at":1796110927,"ready":true,"repository":"storytold/craft-anything","schema":"craft-nightly/v1","source_commit":"5eb87e3054d17131b8433beebda273595a3c7a78","tag":"v0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1","version":"0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1"},"platforms":{"linux-x86_64":{"asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-linux-x86_64-nightly.tar.gz","built_asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-linux-x86_64-nightly.tar.gz","unsigned_asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-linux-x86_64-nightly.unsigned.tar.gz"},"macos-aarch64":{"asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-macos-aarch64-nightly.zip","built_asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-macos-aarch64-nightly.zip","unsigned_asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-macos-aarch64-nightly.unsigned.zip"},"windows-x86_64":{"asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-windows-x86_64-nightly.zip","built_asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-windows-x86_64-nightly.unsigned.zip","unsigned_asset":"craft-anything-0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1-windows-x86_64-nightly.unsigned.zip"}},"schema":"craft-nightly-unsigned-plan/v2","stable_base":{"release_id":442385799,"tag":"v0.6.1","version":"0.6.1"}},"quality":{"main_at_admission":"5eb87e3054d17131b8433beebda273595a3c7a78","policy_sha256":"c73872644b16b7f537227a462bc3b89a302e44e3af160af432f9e61edb3e3dc7","producer_sha256":"a4dee8382cc9395de62f85176f4fcc173dd866f644e58b2018da39a35c504ea3","sch

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `666a67a`

发布时间：2026-12-01（2 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/666a67a79da0871f50bb7268e85886c95a25b054)

*（原文，翻译暂不可用）*

Bump cross-spawn from 7.0.6 to 7.1.2

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-12-01（1 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.15.5`

发布时间：2026-12-01（10 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.15.5)

*（原文，翻译暂不可用）*

Douzy 最新版 / Latest Douzy release

Douzy Desktop 0.15.5

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- **本版未签名**，首次启动会被系统拦截，这是预期行为：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：每次升级后 macOS 都可能询问是否允许 Douzy 访问「douyin-downloader-desktop Safe Storage」，
    请选「始终允许」。误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
6678d58bdc2176c59d00224c336e6887ca2833e29b5a1e49d12ac4e25fa2a33c  Douzy-x64.dmg
82c47da47893d96e22c0b2145569932d56e6a513fd31528aeff5c40a441785fe  Douzy-Setup.exe
```

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.1.0-build.4`

发布时间：2026-12-01（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.1.0-build.4)

*（原文，翻译暂不可用）*

## 2.1.0 — Desktop build 4

### Features

- Pairing verification now uses eight distinctive cat coat patterns and shows the coat name, making it easier to spot a mismatch before approving a device. (#2548)
- Desktop and CLI now share profile setup and v1 migration state, so you can initialize a profile or continue an unfinished migration from either app. (#2535)
- Optional login startup can keep the background service running after you quit Desktop, and Desktop can reuse that service when it starts again. (#2551)

### Fixes

- Resending an item to a device now keeps the original history entry and selection; delivery progress stays visible and can be cancelled. (#2550)
- Delivery status now distinguishes offline or temporarily unavailable devices from actual send failures. (#2539)
- Keyboard focus rings in sidebar navigation now stay within their rows. (#2547)

<details>
<summary>中文变更日志</summary>

### 新功能

- 配对验证中的小猫现在有 8 种毛色，并会显示毛色名称，帮助你在批准设备前更容易发现不一致。 (#2548)
- 桌面端和 CLI 现在共享配置文件初始化与 v1 数据迁移状态，你可以从任一端初始化配置文件，或继续未完成的迁移。 (#2535)
- 开启登录启动后，退出桌面端也能让后台服务继续运行；下次启动桌面端会自动复用该服务。 (#2551)

### 修复

- 将历史记录重发到设备时会保留原记录和当前选择；传输进度会持续显示，并可随时取消。 (#2550)
- 送达状态现在会区分设备离线或暂时不可用与真正的发送失败。 (#2539)
- 修复侧边栏键盘焦点框显示在导航项外部的问题。 (#2547)

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/0a19e5bea86c67417ebf156284378010ce74022d

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.1.0-build.2` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment

---

### [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) `✅ 正式版` `1.0.14`

发布时间：2026-12-01（7 小时前）｜ [查看 Release](https://github.com/joeytoday/obsidian-canvas-enhance/releases/tag/1.0.14)

- 缩小白板进入概览模式时，图片卡片保留图片预览，文字和其他文件卡片继续显示大号标题。
- 修复将文件卡片替换为图片后，旧标题可能重新遮住图片的问题。

<details><summary>查看原文</summary>

- Image cards keep their previews when zooming out into overview mode, while text and other file cards continue to show large titles.
- Fixed stale titles reappearing over images after replacing a file card with an image.

</details>

---

### [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) `✅ 正式版` `v3.1.9`

发布时间：2026-12-01（3 小时前）｜ [查看 Release](https://github.com/HuangZhuoRui/LocationSpoofer/releases/tag/v3.1.9)

## 更新内容

- 修复持续模拟过程中偶发突然停止及短暂掉线的问题：提前续期云端访问令牌，改进独立运行服务在短时时间误差或网络抖动后的续期与状态恢复，并避免其他应用状态变化误清运行策略缓存，提升长时间模拟稳定性。
- 大幅优化真机与模拟器识别逻辑，减少正常手机误判：新增 UFS/eMMC 硬件标识读取，为已授 Root 且安全芯片（TEE）异常的原生 ARM 真机提供物理硬件特征兜底，兼容纯 64 位新旗舰自带的 32 位转译层；同时细化 Root 未授权、跨账号绑定与模拟器等提示，不再一律误报为模拟器。
- 优化应用启动流程，先检权限再登录：打开应用优先检查 Root 与模块状态（切回应用自动刷新），随后集中引导授予位置、后台定位、基站/蓝牙、通知及忽略电池优化等运行权限，确认就绪后再进行首次语言设置与账号登录，降低首次配置门槛。

## 下载

### 手机端

### 模拟器

| 平台 | 架构 | 安装包 |
| --- | --- | --- |
| Windows | x64（x86_64） | AwesomeDroid 0.2.28 安装包 |
| macOS | ARM64 | 开发中 |

手机端请保留数据覆盖安装，并重启设备加载新模块。

---

### [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) `✅ 正式版` `v1.1.0`

发布时间：2026-12-01（32 分钟前）｜ [查看 Release](https://github.com/hicccc77/WeFlow/releases/tag/v1.1.0)

*（原文，翻译暂不可用）*

WeFlow Windows x64 v1.1.0

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `0996e90`

发布时间：2026-12-01（10 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/0996e9081ffc4fc0907aaa9a7cbe06a6f8fa5ca8)

收录 vynyo.com（报名 issue #2056，追加到周伟源条目行）

---

### [KaringX/clashmi](https://github.com/KaringX/clashmi) `🧪 测试版` `v1.0.34.2000`

发布时间：2026-12-01（5 小时前）｜ [查看 Release](https://github.com/KaringX/clashmi/releases/tag/v1.0.34.2000)

*（原文，翻译暂不可用）*

1. iOS: Fixed an issue where calling `clashmi://install-config` would fail to open the configuration-adding interface when the app was not already running.
2. Various other bug fixes and improvements.

ios appstore: https://apps.apple.com/us/app/clash-mi/id6744321968

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.33`

发布时间：2026-12-01（12 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.33)

- Agent 管理器改用紧凑的分组列表，区分已安装、插件 Agent 和未安装项目。支持按安装状态筛选或按名称搜索。 (#3927)
- 可在 Agent 管理器中查看支持的内置编程 Agent 的登录状态，并通过设备授权或内嵌终端登录。支持用量查询的 Agent 还会显示订阅额度、重置时间或余额。 (#3928)
- 插件 Agent 可通过 Studio Plugin SDK 接入账号状态、用量查询和登录，并复用 Agent 管理器的登录与额度界面。 (#3928)
- 支持兼容的移动 App 从 Agent 管理页打开交互式终端，供超级管理员查询部分 Agent 的命令行用量。Agent 登录仍在运行 Studio 的设备上完成。 (#3929)
- Agent 账号和额度读数在 Studio 主机上缓存五分钟，减少桌面端和移动 App 重复刷新时的查询。通过 Studio 登录完成后会重新读取。 (#3930)
- 修复 xAI 和 ElevenLabs 语音转写把安静录音误报为错误的问题。服务正常返回空转写时，语音会话会按未检测到说话处理。 (#3922)

---

### [microsoft/PowerToys](https://github.com/microsoft/PowerToys) `✅ 正式版` `v0.102.3290`

发布时间：2026-12-01（8 小时前）｜ [查看 Release](https://github.com/microsoft/PowerToys/releases/tag/v0.102.3290)

*（原文，翻译暂不可用）*

This patch improves upgrade reliability, fixes Mouse Without Borders IP mapping and clipboard file handling, and makes generated diagnostic reports safer to share. See the v0.102.2933.0 release notes for the full list of changes in PowerToys v0.102.

## Highlights

### Advanced Paste

- Shows an AI compliance notice when Paste with AI is enabled, in #52055

### Installer

- Fixes an upgrade issue that could leave a mix of old and new files, while keeping the installer size savings from Smart Cabbing, in #52038.

### Mouse Without Borders

- Applies administrator-configured IP mappings even when there are no user-defined mappings, in #51127. Thanks, @rarepops!
- Rejects network paths in clipboard and drag-and-drop file handoffs while retaining support for local files, in #48904.

### Diagnostics

- Masks sensitive settings and identifiers in generated diagnostic reports without changing the original files, in #52242.

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `6c6dd0d`

发布时间：2026-12-01（1 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/6c6dd0dd7ebf6ae8f11d962e78b1d04644b40b55)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [SagerNet/sing-box](https://github.com/SagerNet/sing-box) `🧪 测试版` `v1.15.0-alpha.16`

发布时间：2026-12-01（1 小时前）｜ [查看 Release](https://github.com/SagerNet/sing-box/releases/tag/v1.15.0-alpha.16)

*（原文，翻译暂不可用）*

## :memo: Release Notes

* Fixes and improvements

---

### [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) `✅ 正式版` `v3.0.2-pro`

发布时间：2026-12-01（7 小时前）｜ [查看 Release](https://github.com/hsliuping/TradingAgents-CN/releases/tag/v3.0.2-pro)

# TradingAgents-CN Pro v3.0.2

## 本版更新

### 新增：macOS 原生支持（Apple Silicon）
- 全新 macOS 便携包：内置 Python 3.11、MongoDB 7.0、Redis 7.2，无需手动配置环境
- 一键启动/停止，数据目录独立存放，不污染系统
- Pro 核心模块编译为原生机器码（.so），保护知识产权

### 修复
- 修复前端首页版本号不随发版更新的问题（构建期自动从 VERSION 文件注入）
- 安全加固：数据库管理接口（备份/导出/导入/清理）补齐管理员权限校验（感谢 Johns Hopkins 大学研究团队的负责任披露）
- Windows 安装包构建链路修复：Cython 编译、NSIS 打包路径、构建信息时间戳

## macOS 使用说明

1. 下载后解压 `tar.gz` 到任意目录
2. 首次运行：右键「启动.command」→ 打开（或在终端执行 `xattr -cr <目录名>` 去除隔离属性）
3. 启动完成后浏览器访问 http://127.0.0.1:8002
4. 管理后台初始密码见包内「使用说明.txt」
5. 停止服务：双击「停止.command」

## 完整变更

见 Pro 仓库 v3.0 分支提交历史。

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `4623831`

发布时间：2026-12-01（13 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/462383109d7a78a681d856b7b54a4c04b4bb097f)

*（原文，翻译暂不可用）*

2026-12-01

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.1-8805.g490830f`

发布时间：2026-12-01（41 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.1-8805.g490830f)

*（原文，翻译暂不可用）*

Source commit: 490830fa681492506a7472a957a011fd15b3b5cd

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.1.0` | 正式版 | 2026-12-01 | 32 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.1-8805.g490830f` | 正式版 | 2026-12-01 | 41 分钟前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.1.0-build.4` | 测试版 | 2026-12-01 | 1 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-01 | 1 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.16` | 测试版 | 2026-12-01 | 1 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-01 | 2 小时前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.9` | 正式版 | 2026-12-01 | 3 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.507` | 正式版 | 2026-12-01 | 3 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-01 | 4 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1` | 测试版 | 2026-12-01 | 5 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2000` | 测试版 | 2026-12-01 | 5 小时前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.12` | 正式版 | 2026-12-01 | 6 小时前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.2-pro` | 正式版 | 2026-12-01 | 7 小时前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 7 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 8 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.7` | 测试版 | 2026-12-01 | 9 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.5` | 正式版 | 2026-12-01 | 10 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-01 | 10 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.33` | 正式版 | 2026-12-01 | 12 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-01 | 13 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-30 | 14 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611302234` | 正式版 | 2026-11-30 | 14 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-30 | 16 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.12.1` | 正式版 | 2026-11-30 | 18 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.6.5-beta` | 测试版 | 2026-11-30 | 18 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `exact-v0.1.0-alpha.4` | 测试版 | 2026-11-30 | 20 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.8` | 正式版 | 2026-11-30 | 20 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.134` | 正式版 | 2026-11-30 | 21 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.30.2-release` | 正式版 | 2026-11-30 | 21 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 21 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-30 | 21 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-30 | 21 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.5` | 正式版 | 2026-11-30 | 22 小时前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 23 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3-pre1` | 测试版 | 2026-11-30 | 1 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-11-30 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.10` | 正式版 | 2026-11-30 | 1 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 1 天前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-30 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 1 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 1 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.332` | 正式版 | 2026-11-29 | 2 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.76` | 正式版 | 2026-11-29 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.5` | 正式版 | 2026-11-29 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 2 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-29 | 2 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 2 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.2` | 正式版 | 2026-11-28 | 2 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 3 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-27_22-33` | 正式版 | 2026-11-27 | 3 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 4 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 4 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 4 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 4 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.8` | 正式版 | 2026-11-27 | 4 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-27 | 4 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 4 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.9` | 正式版 | 2026-11-26 | 4 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 4 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 4 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `124-1.2.4` | 正式版 | 2026-11-26 | 4 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 4 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 5 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.2` | 测试版 | 2026-11-26 | 5 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 5 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 5 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 5 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 5 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 5 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 6 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 6 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 6 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 6 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 6 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 6 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 7 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 7 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 7 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 7 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 7 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 8 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 8 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 8 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 8 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 8 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 9 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 10 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 10 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 10 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 11 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 11 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 12 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 12 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 13 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 13 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 13 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 14 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 14 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 14 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 16 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 16 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 16 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 17 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 18 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 19 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 19 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 19 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 20 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 20 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 20 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 21 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 21 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 22 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 22 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 22 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 22 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 23 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 23 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 24 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 25 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 25 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 27 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 28 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 28 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 28 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 28 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 29 天前 |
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
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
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
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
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