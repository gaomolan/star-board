# ⭐ Star 动态看板

> 生成时间：2026-11-23 10:05:16 UTC ｜ 共 224 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-11-23（2 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：5409277dfdab 之前
提交：5409277dfdab58370d32d729240331506d07ef8e

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-5409277dfdab
Commit: 5409277dfdab58370d32d729240331506d07ef8e

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.479`

发布时间：2026-11-23（5 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.479)

## 路由器更新

- 设置 → DNS 设置新增「指定域名 DNS」卡片，支持为精确域名或域名后缀指定独立的直连上游 DNS（UDP / TCP / DoT / DoH），匹配后绕过 FakeIP 与全局代理 DNS，并同步写入 `dnsmasq` 防重绑定规则（#907）。
- 统一「指定域名 DNS」及全站上游 DNS 编辑器在切换 DNS 协议类别时的域名识别逻辑：填域名时自动展开行内「DoH/DoT 解析 DNS」输入框与实时校验提示，支持 DoH 直接填写裸域名。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `12381b9c`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v54`

发布时间：2026-11-23（6 小时前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v54)

## WorkBuddy Daily v54（国际版等级任务）· 2026-11-23

本版为国际版 `workbuddy_intl_daily.py` 补齐图片中的 5 项等级任务：`first_chat`、`skill_installed`、`wechat_linked`、`expert_summoned`、`template_used`。

### 新增内容

- 三源读取等级族、桌面成长族和小程序口径任务，并按状态优先级合并，已领取状态不会被较弱来源覆盖。
- 等级族与桌面任务分别使用独立请求头；桌面 `accept` 使用 `/v2/activity/growth/tasks/accept`，领奖前后都做状态回读。
- `first_chat`、`template_used`、`expert_summoned`、`skill_installed` 会创建真实网页会话并调用 `/console/chat/completions`，从 SSE 读取服务端 `messageId` 后再上报任务事件。
- 模板、专家、技能事件字段按现有国内实测链路补齐；技能安装后查询 `/console/as/user/plugins/installed` 回读，未安装成功不会上报成功事件。
- `wechat_linked` 只检测并提示在官方客户端绑定微信，不伪造事件、不冒领奖励。
- 任务动作完成不等于成功：必须回读 `completed/claimed` 才领奖；领奖后还要回读 `claimed`。
- 新增 `--no-tasks` 跳过 5 项等级任务；`--no-keepalive` 会同时跳过依赖网页对话的等级任务动作。

### 验证

- `224` 项 unittest 通过。
- Python `py_compile` 与 `git diff --check` 通过。
- 新增真实 SSE 会话、服务端消息 ID、三源合并、任务状态机、技能安装回读、`wechat_linked` 客户端边界、事件信封和请求头回归测试。
- 当前仓库未配置 `WORKBUDDY_INTL_TOKENS` / `WORKBUDDY_TOKEN` Secret；GitHub Actions 代码检查成功，但国际版步骤因无账号被跳过。真实账号的 5 项任务入账仍是 UNVERIFIED，不能把本地测试冒充线上完成。

---

### [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) `✅ 正式版` `backup-2026-11-23_06-13`

发布时间：2026-11-23（3 小时前）｜ [查看 Release](https://github.com/HenryChiao/MIHOMO_YAMLS/releases/tag/backup-2026-11-23_06-13)

*（原文，翻译暂不可用）*

##  Auto Backup
>  **Time:** 2026-11-23_06-13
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

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `✅ 正式版` `server-6ffc6a3`

发布时间：2026-11-23（54 分钟前）｜ [查看 Release](https://github.com/yt1988/who-are-you/releases/tag/server-6ffc6a3)

*（原文，翻译暂不可用）*

The probe (probe/) at 6ffc6a3ef42b208956072c7f7a50616e37ed805a, linux/amd64. Needs the libpcap runtime library (Debian 13 / Ubuntu 24.04: libpcap0.8t64). Install: see AGENTS.md, "The probe, from nothing".

---

### [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) `✅ 正式版` `v2.5.16`

发布时间：2026-11-23（1 小时前）｜ [查看 Release](https://github.com/coolpace/V2EX_Polish/releases/tag/v2.5.16)

*（无更新说明）*

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-23（7 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [crimera/piko](https://github.com/crimera/piko) `🧪 测试版` `v3.12.0-dev.6`

发布时间：2026-11-23（2 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.12.0-dev.6)

*（原文，翻译暂不可用）*

## 3.12.0-dev.6 (2026-11-23)

###  Bug Fixes

* Ignore touches on a bottom sheet while it closes (#2331) (c918af4)
* **Instagram:** Account for static shortcuts when publishing DM share targets (3f4a9ad)
* **Instagram:** Align patch dependencies and restore standalone DM features (2966372)
* **Instagram:** Hide the floating stories tray in the home feed (67d40a2)
* **Instagram:** Hide the notes tray across inbox layouts (c9ecc15)
* **Instagram:** Keep deleted messages visible during the back transition (d1cf592)
* **Instagram:** Prefer the highest download quality and reuse cached alternatives (21550c1)
* **Instagram:** Prevent back gestures from selecting a settings row (24ccfa3)
* **Instagram:** Save audio as .m4a and report failed post and DM downloads (#2332) (1072b57)
* **Instagram:** Show settings and menu actions only when their features are available (81b06b9)
* **Instagram:** Stop downloads losing completion notifications and same-name items (#2330) (1086e10)
* **Instagram:** Validate story item limits and preserve text settings on save failure (c80cb42)

###  New Features

* **Instagram:** Add "Custom emoji font" patch (#2288) (21244bc)
* **Instagram:** Add original signers patch (2cac26d)
* **Instagram:** Allow screenshots in Instants (e314af2)
* **Instagram:** Extend inbox lock to deleted message history (b68439b)
* **Twitter:** Add panorama strip layout and default NewX picker to staggered (cf7b200)
* **Twitter:** Add staggered layout and grid columns to NewX download picker (e9028e7)

###  Improvements

* **Instagram:** Hide redundant photo downloads and empty resolution menus (c9acf02)
* **Instagram:** Limit flag search to the category list and preserve scroll position on refresh (043bac8)
* **Instagram:** Prefer higher download quality for equal request counts (1e15187)
* **Instagram:** Show current story settings and validate icon size (7dfb7fc)

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.4`

发布时间：2026-11-23（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.4)

*（原文，翻译暂不可用）*

## 2.0.0 — Desktop build 4

Build 4 adds configurable Desktop shortcuts, preserves more preferences and shortcuts when importing from v1, updates the history interface and macOS disk image, and keeps Desktop available when enabled plugins need settings. It also adds external clipboard channel pairing. All paired devices must use v2.

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## CLI Downloads

Standalone CLI: `cli/v2.0.0-build.3`. Desktop already includes its own private CLI and service.

These downloads are npm platform packages. Install through npm to use the launcher.

```sh
npm install -g @uniclipboard/cli@2.0.0-build.3
```

| Platform | Architecture | Download |
| --- | --- | --- |
| macOS | x86_64 | uniclipboard-cli-darwin-x64-2.0.0-build.3.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.3.tgz |
| Linux | x86_64 | uniclipboard-cli-linux-x64-2.0.0-build.3.tgz |
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2.0.0-build.3.tgz |
| Windows | x86_64 | uniclipboard-cli-win32-x64-2.0.0-build.3.tgz |
| Windows | ARM64 | uniclipboard-cli-win32-arm64-2.0.0-build.3.tgz |

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `c425b55217a877bae7ef91fd0c4c9e6ce3601be3`.
Locked CLI manifest SHA-256: `e09cf4ed4ca6c357c585d11660ca64583d565901af64e15c5a6a8ca8e46fbdc4`.

---

### [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) `🧪 测试版` `4.3.0-rc03`

发布时间：2026-11-23（2 小时前）｜ [查看 Release](https://github.com/T8RIN/ImageToolbox/releases/tag/4.3.0-rc03)

*（原文，翻译暂不可用）*

* Added 248 new textures and brought some old back by #3376
* Added Image Geometry filename pattern
* Added 8 word styles to the original filename pattern
* Extended the random filename pattern with different options by #3377
* Added built-in help with examples for filename patterns
* Added gallery OCR models to full backup by #3379

---

### [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) `✅ 正式版` `v1.19.10`

发布时间：2026-11-23（5 小时前）｜ [查看 Release](https://github.com/appshubcc/Bettbox/releases/tag/v1.19.10)

**新增功能**
- 支持从连接列表快速创建覆写规则，并新增各规则类型的中文名称与填写说明
- 支持为单个订阅独立配置下载选项（通过直连更新、跳过证书验证、自定义 User-Agent）
- 节点库支持一次性批量导入多个节点，并自动跳过无效节点

**功能优化**
- 节点库导入的节点在代理组中将会优先显示
- 托管模式下将倍率分组纳入代理组排序列表
- 配置卡片列表桌面端按从左到右的顺序排列
- 仪表盘不可见时暂停动态小部件轮询，降低后台开销
- 内核堆栈占用优化通过runtime/metrics读取
- 精简与全面规范化的APP自身日志输出
- 优化仪表盘小组件重新添加后，网络信息自动刷新
- 恢复显示部分特殊网站规则匹配的远程图标

**问题修复**
- 修复 Linux Wayland 下从系统托盘恢复显示窗口时偶发黑屏的问题(上游 Flutter 更新导致)
- 修复移动端恢复备份配置时绕过私有路由设置被桌面端意外覆盖的问题
- 修复特定版本热更新时，可能未强制覆盖TUN MIPS栈模式产生的报错问题
# Bettbox 正式版本发布

---

---
---

| **OS/ 系统** | **Requirements / 版本要求** | **Direct Links / 点击直链下载** |
|:---:|:---|:---|
| | macOS 12.0+ | |
| | Android 8.0+
*(Compatible with Android TV)* | 
|
| | Windows 8.1+
*(Compatible for Older CPU)* | 
|
| | Linux Kernel 5.4+
*(Compatible for Older CPU)* | 
|
---

---

### [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) `🧪 测试版` `v0.2.32-beta.1`

发布时间：2026-11-23（2 小时前）｜ [查看 Release](https://github.com/Lingyan000/fluxdo/releases/tag/v0.2.32-beta.1)

## [0.2.32-beta.1] - 2026-11-23

###  新功能

- 话题底栏支持原地展开双排宫格面板 by @Lingyan000

- 补齐帖子引用卡跳楼、原帖展开并优化紧凑排版样式 by @Lingyan000

- 在启动页和通用弹框中呈现 Cloudflare 验证 by @Lingyan000

- 支持 Beta 预发布并按核心版本复用 Release by @Lingyan000

- 表情包外站转存、插入大小可调与面板搜索 by @Lingyan000

- 收藏表情包：按分类收藏、管理与上传本地图片 by @Lingyan000

- 表情面板长按菜单、表情包排序管理与动态排序 by @Lingyan000

- 表情包市场改版：卡片预览条与分组预览页 by @Lingyan000

###  修复

- 修复启动页检查验证结果时空白 by @Lingyan000

- 修复 macOS 验证弹窗网页无法点击 by @Lingyan000

- 引用卡片圆角改走主题形状 token by @Lingyan000

- 修复输入框边线未跟随主题风格 by @Lingyan000

- 修复分组列表行距未跟随主题 by @Lingyan000

- 修复树形视图悬浮按钮重叠 by @Lingyan000

- 为前台请求单独计算 Cloudflare 验证等待时限 by @Lingyan000

- 补齐 Linux WebView 的导航响应头 by @Lingyan000

- 修复 @ 候选键盘选择时未自动滚动的问题 by @Lingyan000

- 修复话题进度选楼后的定位和加载反馈 by @Lingyan000

- 修复 Beta 版本比较并支持预发布更新开关 by @Lingyan000

- 修复标题里形似短代码的文本被当成表情导致反复换行 by @Lingyan000

- 修复图片查看器显隐工具栏时画廊图片右移 by @Lingyan000

- 修复自定义表情包市场地址设置后不生效 by @Lingyan000

###  性能

-  启动首页默认通过 Core 加载 by @Lingyan000

-  缩短启动页退场并减少重绘 by @Lingyan000

-  表情缩略图冷加载不再占用光栅线程与主线程 by @Lingyan000

-  Android 上 AVIF 改用 libavif 后台解码，不再卡 UI 线程 by @Lingyan000

-  表情包分组详情缓存改存文件 by @Lingyan000

-  表情缩略图按需取小图，不再下载 2000px 原图 by @Lingyan000

###  重构

- 统一 AI 模型服务的弹层与公共组件 by @Lingyan000

###  其他

-  统一表情与表情包面板的搜索入口和弹层，精简表情包顶栏 by @Lingyan000

-  首页分类侧栏接入悬浮胶囊顶栏与渐隐遮罩 by @Lingyan000

-  让阅读设置的手势子项沿用列表图标色 by @Lingyan000

-  统一网络设置开关图标状态颜色 by @Lingyan000

-  恢复登录按钮的加载动画并精简等待提示 by @Lingyan000

-  用等高骨架和登录按钮呈现人机验证进度 by @Lingyan000

-  按控件尺寸呈现登录验证并收紧弹层留白 by @Lingyan000

-  统一人机验证面板并优化论坛登录体验 by @Lingyan000

-  合并远端 dev 最新更新 by @Lingyan000

-  合并远端 dev 更新 by @Lingyan000

-  优化话题指定面板与受理人搜索交互 by @Lingyan000

-  Flatpak 源准备阶段不再使用 Flutter 缓存 by @Lingyan000

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `dc7cdaf`

发布时间：2026-11-23（2 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/dc7cdaf8d9adfa491ace604673ff68c297918747)

添加 回声口袋（主版面）；修复：删除重复收录的 DemoReady（保留原有条目）

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `01628b5`

发布时间：2026-11-23（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/01628b560507ee820e8ab4a6222dce436c71a7dd)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.23-8728.g61f4512`

发布时间：2026-11-23（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.23-8728.g61f4512)

*（原文，翻译暂不可用）*

Source commit: 61f451228e0420f7b44184d231fd7e98bfef26ea

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `2347f78`

发布时间：2026-11-23（45 分钟前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/2347f78a44aa4e83307a56a9d03c972196f8ed83)

*（原文，翻译暂不可用）*

chore: update embyserver latest version

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-23 | 45 分钟前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-6ffc6a3` | 正式版 | 2026-11-23 | 54 分钟前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.4` | 测试版 | 2026-11-23 | 1 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.16` | 正式版 | 2026-11-23 | 1 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-23 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.23-8728.g61f4512` | 正式版 | 2026-11-23 | 1 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.1` | 测试版 | 2026-11-23 | 2 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 2 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-23 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-23 | 2 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-23 | 2 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-23_06-13` | 正式版 | 2026-11-23 | 3 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.10` | 正式版 | 2026-11-23 | 5 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.479` | 正式版 | 2026-11-23 | 5 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v54` | 正式版 | 2026-11-23 | 6 小时前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 6 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-23 | 7 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-23 | 8 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-23 | 9 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-23 | 9 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-22 | 10 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611222234` | 正式版 | 2026-11-22 | 11 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.1` | 正式版 | 2026-11-22 | 12 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-22 | 12 小时前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.0` | 正式版 | 2026-11-22 | 12 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 18 小时前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 18 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-pre.1` | 测试版 | 2026-11-22 | 18 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 19 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.22.3-release` | 正式版 | 2026-11-22 | 22 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.14.0` | 正式版 | 2026-11-22 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `78-12.45.1-prod.01` | 正式版 | 2026-11-22 | 1 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.21` | 正式版 | 2026-11-22 | 1 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-22 | 1 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `20-1.20` | 正式版 | 2026-11-21 | 1 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.30` | 正式版 | 2026-11-21 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 2 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.0` | 正式版 | 2026-11-21 | 2 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 2 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.3` | 正式版 | 2026-11-20 | 2 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 2 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-20 | 3 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 3 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 3 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 3 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 3 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 3 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 3 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 3 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 4 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 4 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-19 | 4 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 4 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 4 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.4` | 正式版 | 2026-11-18 | 5 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 5 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 5 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 5 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-18 | 5 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 5 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 5 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 6 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 6 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 6 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 6 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 7 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 7 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 7 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 7 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 8 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 8 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 8 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 8 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 9 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 9 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 10 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 10 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 10 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 10 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 10 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 11 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 11 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 11 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 11 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 11 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 12 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 12 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 12 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 12 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 12 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 12 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 13 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 14 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 14 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 14 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 14 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 14 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 15 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 15 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 15 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 16 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 16 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 17 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 18 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 19 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 19 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 20 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 20 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 20 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 20 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 21 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 21 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 22 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 22 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 24 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 24 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 27 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 27 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 1 个月前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 1 个月前 |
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
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-09-14 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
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
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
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