# ⭐ Star 动态看板

> 生成时间：2026-11-15 15:59:30 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（17）

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `594c7ce`

发布时间：2026-11-15（1 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/594c7ce876e9fe22bc6efe4f58e3d4583923e341)

精简规则文件：删掉往事、日期和讲原因的话 (#420)

---

### [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) `✅ 正式版` `14.6.5`

发布时间：2026-11-15（4 小时前）｜ [查看 Release](https://github.com/HmnDev-Tech/shevery/releases/tag/14.6.5)

## 概述

Shevery **14.6.5** (`versionCode` `1068`) 带来了本机层的完整 Rust 重写、更强大的 IPC 和绑定器安全执行、扩展的 Dhizuku UserService 支持、新的管理器可用性和诊断功能以及动态提交计数版本控制。

---

## 亮点

### 原生 Rust 架构
- 在 **Rust** 中重写了旧版 C/C++ 本机层（`starter`、`rish`、`adb_pairing`），删除了 BoringSSL 和 `libc++` 本机构建依赖项：
  - `starter`：SELinux 上下文转换、cgroup v1/v2 设置、进程枚举和 `app_process` 启动。
  - `rish`：PTY 管理、原始 `termios`、`SIGWINCH` 自管道处理和 JNI 桥。
  - `adb_pairing` 和 ADB 加密：pure-Rust SPAKE2 (`curve25519-dalek`)、HKDF-SHA256、AES-128-GCM、数据包成帧/校验和以及 RSA-2048 Montgomery 公钥编码。
  - Stealth 和模块助手：Rust Stealth APK 二进制交换器、AXML 清单修补程序、DEX 标头修复程序、APK v2 Merkle 摘要、SHA-256 树指纹识别器和 FD 尾部读取器。
- 跨所有四个 ABI（“arm64-v8a”、“armeabi-v7a”、“x86”、“x86_64”）集成“cargo-ndk”。

### 安全强化
- 跨“SheveryProvider”和特权 IPC 端点强制执行“callingUid”验证，以及“ClientManager”中的包所有权验证。
- 在“DhizukuService”中扩展“android.app.Service”，对所有绑定器调用进行调用者身份验证。
- 强制执行自定义模块访问权限，阻止“cwd”/环境注入，并强化“adb”填充程序。
- 归零 SPAKE2 秘密材料，添加随机数溢出防护，并关闭“rish”/“starter”中泄漏的文件描述符。

### 诊断与兼容性经理
- **智能日志诊断**：添加了 Shevery 智能日志查看器，具有复制和下载支持。
- **外观和设置**：添加了实验性**自动缩放**选项、自定义 TCP 端口支持 (#385)、可选的家庭诊断卡 (#389)、防火墙搜索和自动阻止以及 **隐藏开发人员选项** 中的应用程序搜索。
- **Dhizuku 和设备所有者**：添加

<details><summary>查看原文</summary>

## Overview

Shevery **14.6.5** (`versionCode` `1068`) brings a full Rust rewrite of the native layer, stronger IPC and binder security enforcement, expanded Dhizuku UserService support, new manager usability and diagnostics features, and dynamic commit-count versioning.

---

## Highlights

### Native Rust Architecture
- Rewrote the legacy C/C++ native layer (`starter`, `rish`, `adb_pairing`) in **Rust**, removing BoringSSL and `libc++` native build dependencies:
  - `starter`: SELinux context transition, cgroup v1/v2 setup, process enumeration, and `app_process` launch.
  - `rish`: PTY management, raw `termios`, `SIGWINCH` self-pipe handling, and JNI bridges.
  - `adb_pairing` & ADB crypto: pure-Rust SPAKE2 (`curve25519-dalek`), HKDF-SHA256, AES-128-GCM, packet framing/checksums, and RSA-2048 Montgomery public key encoding.
  - Stealth & module helpers: Rust Stealth APK binary swapper, AXML manifest patcher, DEX header fixer, APK v2 Merkle digest, SHA-256 tree fingerprinter, and FD tail reader.
- Integrated `cargo-ndk` across all four ABIs (`arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`).

### Security Hardening
- Enforced `callingUid` validation across `SheveryProvider` and privileged IPC endpoints, plus package ownership validation in `ClientManager`.
- Extended `android.app.Service` in `DhizukuService` with caller authentication on all binder calls.
- Enforced custom module access permissions, blocked `cwd`/environment injection, and hardened the `adb` shim.
- Zeroized SPAKE2 secret material, added nonce overflow guards, and closed leaked file descriptors across `rish`/`starter`.

### Manager, Diagnostics & Compatibility
- **Smart Logs Diagnostics**: added Shevery smart logs viewer with copy and download support.
- **Appearance & Settings**: added experimental **Autoscale** option, custom TCP port support (#385), optional home diagnostics card (#389), firewall search and auto-block, and app search in **Hide Developer options**.
- **Dhizuku & Device Owner**: added

</details>

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `e732f7b`

发布时间：2026-11-15（3 小时前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/e732f7bc1c4461461be34028419e386718696ff7)

*（原文，翻译暂不可用）*

Stop pinning editable Markdown source hashes

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.13.4`

发布时间：2026-11-15（6 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.13.4)

**简体中文** · English

0.13.4 修复截图进入批注画布后，缩小或放大时文字不清晰、只有某个尺寸清楚的问题。

- **缩放显示**：缩小时从原图高质量重采样，保留细线和文字的整体信息；放大时平滑显示，避免最近邻采样造成的断笔和锯齿。
- **原始像素 1:1**：工具栏的 100% 现在表示一个原图像素对应一个屏幕像素。点击百分比，在“适应窗口”和“原始像素 1:1”之间切换；125%、150%、200% 系统显示缩放下也适用。
- **保留原图**：缩放只改变显示，不修改原图、批注坐标或导出数据。放大镜继续使用原始像素，保留像素网格和取色精度。

已验证四种显示缩放下的缩小、放大、1:1 还原、布局预览与放大镜。截图是位图，放大不会增加原图没有的细节。

---

<details><summary>查看原文</summary>

## English

0.13.4 fixes broken text strokes, missing fine lines and jagged edges when screenshots are resized in the annotation canvas.

- **Scaled views**: reductions use high-quality resampling from the original image; enlargements use smooth interpolation instead of nearest-neighbor sampling.
- **Native pixels**: 100% now means one image pixel per display pixel. Click the percentage to switch between fitting the window and native 1:1 pixels, including at 125%, 150% and 200% system scaling.
- **Originals preserved**: zoom affects only the view. Original images, annotation coordinates and exported data remain unchanged. The magnifier continues to display original pixels with its pixel grid and accurate color sampling.

Checks cover reduction, enlargement, native-pixel restoration, layout previews and the magnifier at four display scale factors. Enlarging a bitmap cannot add detail absent from the original screenshot.

</details>

---

### [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) `🧪 测试版` `v4.30.0-alpha.1`

发布时间：2026-11-15（22 分钟前）｜ [查看 Release](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.0-alpha.1)

## [4.30.0-alpha.1] - 2026-11-15

**本版本为 Alpha 测试版，可能存在不稳定或兼容性问题，建议先在测试环境验证。本次涉及对话数据库、Agent 配置和会话设置迁移。升级前请备份数据与配置；回退旧版需同时恢复升级前备份。请不要在重要的生产环境使用该版本。**

### 主要更新

- 将会话后端迁移到事件溯源方式，减少重复上下文写入和部分写放大，优化存储性能；增量保存消息与工具调用，完善执行中断后的历史处理。 (#10077, #11158, #11162)
- 引入新的 Agent 运行时模型。插件可通过 `ctx.agent.run_turn()` 唤起 Agent turn。详见 调用现有会话的 Agent (#10934, #10936, #11052, #11148, #11153)
- 重构子代理为具有独立上下文的后台任务，支持通用与专用 Agent、追加指令和结果回传。入口由侧边栏移至 **配置文件 → AI → 能力 → 子代理**，按配置文件管理。 (#11053)
- 将自定义规则与会话管理统一至 **配置文件 → 管理会话配置映射**，支持基础配置与字段覆盖、批量编辑和恢复继承；模型指令与页面共用同一份设置。 (#11097)
- 新增 Windows AppContainer 本机沙盒，支持工作区隔离、代码执行与联网控制。 (#10466)
- 新增 DeepSeek 语音识别与语音合成提供商。 (#11118)
- 新增 OpenAI Decisions 判断模型，支持选择、布尔判断与评分。 (#10968)
- **欢迎页 → 总览**：展示每日用量、系统资源及机器人异常。 (#11100)
- 支持在外观设置中将聊天入口放入侧边栏。 (#11090)
- 升级 Markdown 渲染，按需加载聊天与语法高亮资源。 (#11138)
- 插件配置支持可折叠分组，并可声明默认收起状态。 (#11067)
- 插件页面可获取当前主题颜色及其变化。 (#11046)
- 重整 AI 开发文档，补充插件配置控件示例与截图。 (#11154)

### 优化与修复

- 完善运行中追加输入的保存与继续执行。 (#11141)
- 跳过运行时不可用的子代理配置，避免阻断主会话。 (#11128)
- 允许取消选择已禁用、缺失或运行时不可用的子代理配置。 (#11147)
- 移除完整工具 Schema 模式下的默认工具调用提示词。 (#11152)
- 修复模型最后一次重试成功仍被判定为失败的问题。 (#10922)
- 修复 Anthropic 非流式响应丢失多个文本块的问题。 (#11057)
- 搜索密钥失效或额度不足时，尝试其他已配置的密钥。 (#10877)
- 将 Gemini TTS 默认模型更新为 `gemini-3.8-flash-tts`。 (#10828)
- 修复 QQ 按钮回复丢失图片、文件等媒体的问题。 (#10903)
- 避免 QQ 图片上传失败时记录完整图片载荷，减少日志对面板的影响。 (#10740)
- 优化 OneBot 流式分段，减少长文本的重复扫描。 (#10989)
- Telegram 发送者没有用户名时，使用显示名称。 (#10715)
- 修复 Firefox 中聊天历史滚动跳动的问题。 (#11036)
- 修复编辑模型配置时预览与能力标识不一致的问题。 (#10792)
- 统一 WebUI 菜单、弹窗样式，优化滚动条和点击反馈。 (#11107, #11090, #11102)
- 修复 EPUB 解析丢失链接文字的问题。 (#10794)
- 保留 GIF 转换为拼图后的说明，避免历史上下文丢失动画信息。 (#10837)
- 将插件加载及执行失败日志归属到对应插件，方便筛选排查。 (#10904)
- SSE 流关闭时通知插件页面，避免连接状态滞留。 (#10932)
- 控制台日志时间戳增加日期。 (#9617)

**This is an Alpha release and may have stability or compatibility issues. Validate it in a test environment first. This release migrates conversation storage, Agent configurations, and session settings. Back up data and configuration before upgrading; downgrading a

---

### [Teamper/JHS](https://github.com/Teamper/JHS) `🧪 测试版` `v7.0.0-rc.2`

发布时间：2026-11-15（4 小时前）｜ [查看 Release](https://github.com/Teamper/JHS/releases/tag/v7.0.0-rc.2)

# JHS 7.0.0-rc.2

相对 **7.0.0-rc.1**，本版本新增多服务标题翻译、1—5 星个人评分、跨页选择与 JavDB 清单管理、字幕聚合与 115 上传、Emby / Jellyfin 媒体库联动、隐私遮罩以及扩展长缩略图来源，改由独立开关协调全部功能生命周期，完善“新作品检测”来源不可用诊断与演员重绑并将“高亮收藏演员”接入海报墙，同时修复多项首页多列表、设置保存、媒体解析与运行时稳定性问题。

## 新增

### 多服务标题翻译与跨页翻译

- 翻译配置支持具名 DeepSeek、OpenAI Responses、Gemini、三类自定义协议、DeepLX 与 DeepL Free/Pro，继续保留 Google 作为默认翻译服务及既有缓存；连接地址与令牌加密保存在本机，备用链需由用户显式选择，结果接口返回来源、缓存命中与服务用量。
- 普通详情与 FC2 工作区共用标题翻译面板，列表页支持跨页勾选批量翻译。
- 自动翻译按可见标题并发调度（默认每页并发 2，可在设置中调整），在遮罩开启、弹窗关闭或切换服务时自动取消旧消费者，并区分鉴权、限流、额度、拒绝、空结果和截断异常。

### 独立个人评分

- 新增 1—5 星个人评分，覆盖详情评分控件、列表卡片评分徽标、历史记录按评分筛选排序及批量评分。
- 评分纳入导出备份、恢复与 WebDAV 字段同步；存储结构升级至数据版本 4，升级前保留恢复点。

### 跨页选择与 JavDB 清单管理

- 新增跨页影片选择入口，可查看 JavDB 现有清单目录与成员，支持批量加入及移出清单预览。
- 清单任务逐项保存进度，执行前核对网页登录账号、跨标签页互斥与网站最终状态，支持停止后结算及刷新恢复；停用对应功能后及时取消任务并清理入口。

### 字幕聚合与 115 字幕上传

- 普通详情与 FC2 工作区共用字幕面板，聚合迅雷与 SubtitleCat 来源，提供来源和语言筛选、原始字节预览与下载。
- 115 网盘字幕上传支持多目录选择与预览、同名跳过及待核实记录恢复。

### Emby / Jellyfin 媒体库联动

- 支持在本机加密保存多个 Emby / Jellyfin 连接，配置代理子路径与可选用户范围（外部服务默认关闭）；输入地址省略协议时自动补全 HTTP，兼容局域网 IP、主机名与端口。
- 连接测试与保存对缺失字段及格式错误给出明确提示，区分认证、权限、超时、网络和服务器响应异常；列表与详情提供目录身份核对、可见卡片入库查询、入库筛选、版本入口及手动刷新。

### 隐私遮罩与长缩略图扩展来源

- 在桌面“更多”菜单与移动菜单加入隐私遮罩，支持可配置快捷键、按住临时查看及遮罩偏好；开启遮罩后暂停封面悬浮预览，松开或窗口失焦后恢复隐藏。
- 新增默认关闭的 ProjectJav、JavFree 长缩略图来源，支持按启用顺序自动回退、分源重试、完整番号校验和来源状态诊断。

## 修复

### 新作品检测与收藏演员高亮

- 完善“新作品检测”来源不可用处理：在异常面板明确说明页面不存在（404）多因站方合并或下架演员主页所致，保留已有新作品并新增**查看主页**、**重新绑定**（按演员名或别名检索新页，或直接粘贴新演员页链接与 `starId`，原子迁移并合并原作品与备注）、**重试**与**移除**四项操作；演员卡片展示`来源不可用`徽标，编辑框支持只读查看与重绑 `starId`，站方取消收藏返回 404 时兼容清理本地记录。
- 修正“高亮收藏演员”列表生效范围与配置入口：在 JavDB 列表、JavBus 列表及每周推荐补充区中，基于本地收藏演员的新作品、作品演员索引与卡片内演员信息零额外请求匹配并高亮作品卡片与`收藏演员`徽标（硬屏蔽作品不叠加，不改变筛选标签与统计计数）；收藏变更即时刷新列表，详情页继续保留演员边框高亮（修复独立注册高亮样式及设置保存联动问题），并在 JavDB 与 JavBus 两站的“列表与详情”设置中均提供“高亮收藏演员”独立开关。

### 首页多列表与推荐区

- 修复 JavDB 首页多列表边界与跨区排序问题：将工具栏、排序、筛选、计数、封面处理、批量操作与翻页严格限定在正式列表，边界不明确时停止增强；拒绝失效根节点的迟到加载响应，排序保留卡片及非卡片节点。
- 补回 JavDB 每周推荐区的高清封面、悬浮大图、卡片工具、状态标签、导航和标题翻译；推荐区保持原生顺序与收起交互，并与正式列表同步同片状态。

### 磁力聚合、115 与站点解析

- 115 列表与详情改用账号隔离的分页匹配与统一完整番号复核，兼容紧凑补零文件名与独立数字后缀，到达分页上限后可继续加载，批量重命名保留

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.13.2`

发布时间：2026-11-15（2 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.13.2)

Douzy Desktop 0.13.2

## 本版修复

- 修复 0.13.0 / 0.13.1 在历史作品库较大时，后台服务启动卡住、反复超时的问题，避免启动前扫描整个作品库或创建昂贵索引。
- 订阅作品保存后立即记录到「最近保存」，避免并发下载、取消或中断后漏记；清理任务记录后仍保留摘要。
- 修复删除任务时可能误删作品摘要的问题，并完善写入失败回滚与启动诊断日志。

## 更新说明

- 本版设为强制更新：最低支持版本为 0.13.2，低于 0.13.2 的版本需升级后继续使用；0.13.2 及以上版本正常使用。
- 升级时较早的订阅摘要可能不会回填；后续订阅保存会即时显示。

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- macOS 使用现有自签名且未公证，Windows 安装包未签名，首次启动可能被系统拦截：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：从 0.12.4 及更早版本升级后，macOS 会询问是否允许 Douzy 访问「Douzy Safe Storage」，
    请选「始终允许」；之后再升级不会再询问。误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
e8258d7f0f6967802a9ebd7e90d5f56e0f70d545aba62ee32bc84a25206cd602  Douzy-x64.dmg
65d3e236c69c20ee2260918a9db5e506ee14b4ea7fed126e84f5e058e76ae716  Douzy-Setup.exe
```

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `0951a93`

发布时间：2026-11-15（1 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/0951a932944ed7fad65ea415b6cb81a555b4295b)

perf: 放宽节点域名改写条件

---

### [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) `📝 提交` `1d7a2de`

发布时间：2026-11-15（6 小时前）｜ [查看提交](https://github.com/myikuns/jichangtz-tuijian/commit/1d7a2de8dd345ae2759104637a205b884b17bf19)

*（原文，翻译暂不可用）*

Delete image/乌拉VPN directory

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `25b43e8`

发布时间：2026-11-15（58 分钟前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/25b43e80f96508dfe22822d11e755a1fe2b81340)

*（原文，翻译暂不可用）*

添加 AIClipMaker.org (#1843)

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `8000ae2`

发布时间：2026-11-15（5 小时前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/8000ae286013bde40c0dd2aa4140abea7d05b798)

修改天眼社工库

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `e14b415`

发布时间：2026-11-15（20 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/e14b415485947fa3b53a3ced57e8befcf8c421a4)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `ef12c69`

发布时间：2026-11-15（20 分钟前）｜ [查看提交](https://github.com/adysec/tracker/commit/ef12c6953d436ebc6da8287a06e1169efbd52fc0)

*（原文，翻译暂不可用）*

20261115

---

### [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) `🧪 测试版` `autogpt-platform-beta-v0.11.3`

发布时间：2026-11-15（7 小时前）｜ [查看 Release](https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.11.3)

*（原文，翻译暂不可用）*

#  Release `autogpt-platform-beta-v0.11.3`

**Date:** November 15, 2026

---

##  Security

This release fixes several privately reported security issues. We'll publish the advisories once the fixes are live in production.

---

##  What's New?

### New Features

- **#15384** - Add native mobile server foundations (by @ntindle)
- **#16683** - Support native and browser Sign in with Apple (by @ntindle)
- **#16677** - Let Otto answer with visual cards (by @0ubbe)
- **#16768** - Close and erase an account without the confirmation email (erase-account --no-email) (by @kcze)
- **#16767** - One-off to delete bucket folders of deleted accounts (by @kcze)
- **#16688** - Reset an expert to how it arrived (by @Bentlybro)
- **#16792** - Add Gemini 4 Hydrogen support (by @ntindle)
- **#16741** - Add Gemini 4 Carbon support (by @ntindle)
- **#16791** - Show every expert's chats in the sidebar with real counts and per-expert paging (by @ntindle)
- **#13050** - Add remote Local PC execution targets (by @ntindle)
- **#16793** - Open account deletion to every user (SECRT-3488) (by @kcze)

### Enhancements

- **#16711** - Show a stone expert in the thinker's colour while thinking (by @0ubbe)
- **#16387** - Label Otto's Team card stats as the team's totals (by @Pwuts)
- **#16727** - Stream workspace downloads, profile continuously, make cache metrics admin-only (by @Pwuts)

### Bug Fixes

- **#14226** - Isolate billing state across account switches (by @ntindle)
- **#15440** - Self-host auth DB connection budget, visible token failures, build memory (by @ntindle)
- **#16720** - Marketplace creator pages and workflow outlines follow what the marketplace lists (by @Pwuts)
- **#16709** - Let a NO_TIER account with a card-less trial buy a plan (by @0ubbe)
- **#16708** - Name connected accounts by email when they have no title (by @0ubbe)
- **#15842** - Leave the embeddings out of memory recall's FalkorDB reads (by @ntindle)
- **#16537** - Stop offering expert workflows whose library agent

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.16.1-release`

发布时间：2026-11-15（6 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.16.1-release)

*（无更新说明）*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.15-8656.2fda19b`

发布时间：2026-11-15（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.15-8656.2fda19b)

*（原文，翻译暂不可用）*

Source commit: 2fda19b5d996096a27025b5b821cf0a9b3787c1c

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `a6aa1e0`

发布时间：2026-11-15（3 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/a6aa1e024091bff8a3d300e29de47f6549a3f00a)

*（原文，翻译暂不可用）*

Update all_in_one.sh

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-15 | 20 分钟前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-15 | 20 分钟前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-alpha.1` | 测试版 | 2026-11-15 | 22 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-15 | 58 分钟前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-15 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.15-8656.2fda19b` | 正式版 | 2026-11-15 | 1 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-15 | 1 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.13.2` | 正式版 | 2026-11-15 | 2 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-15 | 3 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-15 | 3 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 4 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 4 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-15 | 5 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 6 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.4` | 正式版 | 2026-11-15 | 6 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.16.1-release` | 正式版 | 2026-11-15 | 6 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.3` | 测试版 | 2026-11-15 | 7 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 7 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-15 | 8 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.24` | 正式版 | 2026-11-15 | 8 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.6` | 测试版 | 2026-11-15 | 10 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-15 | 13 小时前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 14 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-15 | 15 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-14 | 16 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-14 | 16 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611142234` | 正式版 | 2026-11-14 | 17 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-14 | 20 小时前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 21 小时前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 23 小时前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.14.4` | 正式版 | 2026-11-14 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 1 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7` | 正式版 | 2026-11-14 | 1 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3.1-beta` | 测试版 | 2026-11-14 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.0` | 正式版 | 2026-11-14 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.130` | 正式版 | 2026-11-14 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.9.1` | 正式版 | 2026-11-14 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-13_22-33` | 正式版 | 2026-11-13 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.6` | 正式版 | 2026-11-13 | 1 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v51` | 正式版 | 2026-11-13 | 1 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 2 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.2-released` | 正式版 | 2026-11-13 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.327` | 正式版 | 2026-11-13 | 2 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 2 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 2 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 2 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 2 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-13 | 2 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.4` | 正式版 | 2026-11-13 | 2 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 2 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-12 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.18` | 正式版 | 2026-11-12 | 3 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.11.0` | 正式版 | 2026-11-12 | 3 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 3 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 3 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 3 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 3 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 3 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 3 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 3 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 4 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 4 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 4 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 4 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 4 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 5 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 5 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 5 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 5 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 5 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 5 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 5 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 5 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 5 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 6 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 6 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 6 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 6 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 7 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 7 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 7 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 7 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 7 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 7 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 8 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 8 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 8 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 8 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 9 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 9 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 9 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 9 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 10 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 11 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 11 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 11 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 11 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 12 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 12 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 12 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 12 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 12 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 13 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 13 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 13 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 14 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 14 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 14 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 14 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 16 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 16 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 19 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 19 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 20 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 20 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 21 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 22 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 22 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 24 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 28 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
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
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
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