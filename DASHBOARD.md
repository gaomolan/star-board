# ⭐ Star 动态看板

> 生成时间：2026-11-30 23:51:45 UTC ｜ 共 226 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（22）

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `571b4fd`

发布时间：2026-11-30（9 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/571b4fd8098ce05a44e1d897d6f0356a524faf9a)

*（原文，翻译暂不可用）*

Update Domestic Hosts

---

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `✅ 正式版` `v1.4.8`

发布时间：2026-11-30（7 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/v1.4.8)

## 自 v1.4.7 以来的变化

### 修复
- 修复：将单框出站与官方出站文档对齐（c16ab84）
- 修复：将 Loon/Surge 节点线与当前官方文档对齐（0feabe6）
- 修复：将 Quantumult X 输出与官方sample.conf 对齐（d4eeda6）

---

为 amd64 和 arm64 提供了完整的 Linux 安装包。
每个捆绑包都包含面板、其固定的 Mihomo 核心和生命周期脚本。
其他架构是用于高级安装的独立面板构建。
根据 SHA256SUMS 验证下载。 SHA256SUMS.pem 和 SHA256SUMS.sig
为此发布工作流程提供 Sigstore 无密钥验证。
SHA256SUMS.pem 采用 base64 编码； cosign 按原样读取。仅适用于 PEM
工具（例如 openssl），首先解码：base64 -d SHA256SUMS.pem > SHA256SUMS.cert.pem
Docker 镜像发布到 ghcr.io/<owner>/<repository>:<tag>。
最新的映像和默认安装程序仅遵循稳定版本。

<details><summary>查看原文</summary>

## Changes since v1.4.7

### Fixes
- fix: align sing-box outbounds with official outbound docs (c16ab84)
- fix: align Loon/Surge node lines with current official docs (0feabe6)
- fix: align Quantumult X output with official sample.conf (d4eeda6)

---

Complete Linux installation bundles are provided for amd64 and arm64.
Each bundle includes the panel, its pinned Mihomo core and lifecycle scripts.
Other architectures are standalone panel builds for advanced installations.
Verify downloads against SHA256SUMS. SHA256SUMS.pem and SHA256SUMS.sig
provide Sigstore keyless verification for this release workflow.
SHA256SUMS.pem is base64-encoded; cosign reads it as-is. For PEM-only
tools (e.g. openssl), decode first: base64 -d SHA256SUMS.pem > SHA256SUMS.cert.pem
Docker images are published to ghcr.io/<owner>/<repository>:<tag>.
The latest image and default installer follow stable releases only.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.504`

发布时间：2026-11-30（9 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.504)

*（原文，翻译暂不可用）*

## 路由器更新

- **增加订阅登录兼容性**：订阅「登录」模式在原有 Xboard / V2Board 基础上自动兼容 Bearer 令牌登录接口，支持自动识别协议、解析套餐/流量/到期与重置时间、匹配节点倍率，并支持定期自动更新与备份迁移。

本次仅更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-66` 与 `mihomo v1.19.34-openbox.27` 双内核，Geo 快照 `92c963c4`）；客户端未更新，仍沿用 `0.1.457.1` 正式版。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [StevenBlack/hosts](https://github.com/StevenBlack/hosts) `✅ 正式版` `3.16.134`

发布时间：2026-11-30（7 小时前）｜ [查看 Release](https://github.com/StevenBlack/hosts/releases/tag/3.16.134)

* 来自 personwhocares.org 和 KADhosts 的更新。 (0d5f276f9)
* 更新 yoyo.org 列表。 (f420d745a)
* 添加域名 umbreldesktop.co。 (a487e56cb)

<details><summary>查看原文</summary>

* Updates from someonewhocares.org and KADhosts. (0d5f276f9)
* Update the yoyo.org list. (f420d745a)
* Adding domain umbreldesktop.co. (a487e56cb)

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `skill-v4.12.1`

发布时间：2026-11-30（4 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.12.1)

- **引擎 0.1.33.** 该技能的启动器会获取新引擎一次，并在运行之前对照其发布的校验和进行检查。

<details><summary>查看原文</summary>

- **Engine 0.1.33.** The skill's launcher fetches the new engine once and checks it against its published checksum before it runs.

</details>

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `🧪 测试版` `exact-v0.1.0-alpha.4`

发布时间：2026-11-30（7 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/exact-v0.1.0-alpha.4)

Rakazo Exact alpha 适用于运行 macOS 14 或更高版本的 Apple Silicon Mac。从磁盘映像安装应用程序，然后使用 Rakazo 服务器登录。

<details><summary>查看原文</summary>

Rakazo Exact alpha for Apple silicon Macs running macOS 14 or later. Install the app from the disk image, then sign in using your Rakazo server.

</details>

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-30（1 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `🧪 测试版` `v7.4.6.5-beta`

发布时间：2026-11-30（4 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.6.5-beta)

---

## 更改/更新内容

- 修复：重试分派工作流程运行的初始 404（acb567a5）
- 杂务：合并远程测试版更新（082e7217）
- 杂务：准备版本7.4.6.4（3cbd64d0）
- 修复：在短暂的 API 失败后继续轮询远程构建 (909aef8d)
- 重构：将调试命令移至本地 IPC (50e92da8)
- 壮举：使媒体查看器滚轮操作可配置（908ce305）
- 修复：登录和锁定页面上的荣誉窗口材质（d07a7d13）

<details><summary>查看原文</summary>

---

## Changes / 更新内容

- fix: Retry initial 404s for dispatched workflow runs (acb567a5)
- chore: Merge remote beta updates (082e7217)
- chore: Prepare version 7.4.6.4 (3cbd64d0)
- fix: Keep polling remote builds after transient API failures (909aef8d)
- refactor: Move Debug commands to local IPC (50e92da8)
- feat: Make media viewer wheel actions configurable (908ce305)
- fix: Honor window material on login and lock pages (d07a7d13)

</details>

---

### [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) `✅ 正式版` `v0.26.0`

发布时间：2026-11-30（8 小时前）｜ [查看 Release](https://github.com/rootSunc/CNEquity/releases/tag/v0.26.0)

**取数全部改由统一内核完成并移除东方财富 push2，未完成 0.25 升级的湖不能再升级**

CNEquity 0.26.0 已发布至 PyPI。开源 A 股本地数据湖，用于量化研究、回测与 AI Agent。

```bash
python -m pip install --upgrade cnequity==0.26.0
```

- 修复（Linux）：读不到网卡硬件地址的机器（常见于容器）上，调度锁每个进程算出的主机身份都不同，进程退出后锁仍被当成“其他主机持有”，再也拿不到。现在改用机器 ID（`/etc/machine-id`）识别本机。
- 修复：全新数据湖第一次发布日线时，北交所涨跌幅检查因为还没有已发布的日线而报错（找不到 `volume` 列），整步发布失败。
- 取数代码的目录整理完成：原 `cnequity.adapters` 包已删除，各数据集的读取在 `cnequity.datasets`，各数据源的传输在 `cnequity.sources`。直接 import 旧模块路径的外部脚本需要改用新路径；`cne` 命令和查询接口不受影响。
- 参考数据和期货期权改由统一的取数内核请求，原 `adapters/` 下的交易所、国证、申万、北交所、交易日历、通达信、期货交易所、新浪、国家统计局、通达信财务包代码移到各数据集目录（`datasets/`）和传输层（`sources/`）。行为不变：交易所各页面的重试、Chrome 指纹、限速通道照旧；期货请求照旧先走磁盘缓存和熔断。与原实现实测对照，逐行一致：通达信证券列表深 24,777、沪 27,930 条，申万行业区间 12,940 行，沪深证券简称 2,333、2,905 个，深交所月历，沪深大宗交易 45、46 行，交易所龙虎榜 54 行。
- ETF 目录（`etf_profiles`）以及共用这套交易所请求的基金上市日期、基金成交量修复、基金无成交修复，改由统一的取数内核请求沪深交易所。与原实现实测对照，ETF 目录 1,744 行逐行一致。
- 人气榜（`hot_rank`）、快讯（`news_headlines`、`flash_news_wire`）和个股新闻（按需读取的 `stock_news`）改由统一的取数内核请求东方财富。每个请求照旧只发一次；快讯通道的熔断照旧按拒绝次数计，内核答复的 403/429 同样算拒绝。用存档的原始应答对照新旧实现，结果逐行一致：人气榜 100 行，三页快讯各 199 行，存档的原始字节也相同。
- 同花顺公开页面（板块行情 `sector_bars`、个股与板块资金流 `fund_flow_ths`/`sector_fund_flow_ths`，以及日线补缺和除权修复用到的同花顺 K 线、公司页）改由统一的取数内核请求：三个主机各自的限速通道、401/403 不重试、404 当作文件不存在、传输错误和 5xx 重试，规则照旧。资金流页面每次请求照旧带新的 hexin-v 令牌。与原实现实测对照，逐行一致：半导体板块近两个月 37 根、贵州茅台 2005 年 240 根、2026-11-27 板块资金流 476 行。
- 财经日历（`economic_calendar`）、财经事件（`economic_events`）、休市安排（`market_holidays`）改由统一的取数内核请求金十数据。请求、限速和原始应答存档照旧；金十答复状态不是 200 时照旧视为拒绝，不当成空的一天。与原实现实测对照，逐行一致：2026-11-27 和 2015-06-01 两天的滚动窗口分别为日历 630、473 行，事件 92、75 行，休市 30、30 行。
- 移除东方财富 push2（含 push2his、push2delay）的全部取数路径。这个主机按访问量封 IP，项目里已无数据依赖它：
  - 资金流向（`fund_flow`）固定读数据中心千股千评报表；估值（`valuation_metrics`）只读数据中心，没有 push2 快照后备。
  - 板块资金流（`sector_fund_flow`）唯一的日更来源是 push2，从此停止日更，只保留 Tushare 历史回补；默认调度改为同花顺板块资金流（`sector_fund_flow_ths`）。
  - 日线同日对照只用新浪批量行情，`backup = "eastmoney"` 不再可用；成交额复核不再请求东方财富 K 线。
  - 东方财富停复牌后备不再给出风险警示（为空）；证券上市日期只用 baostock 补，北交所新股可能为空。
  - 配置项 `push2_paused`、`push2_breaker`、`push2_daily_b

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `✅ 正式版` `desktop/v2.0.1-build.1`

发布时间：2026-11-30（9 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.1-build.1)

## 2.0.1 — 桌面版本 1

### 特点

- 现在，当未选择界面语言时，桌面将遵循操作系统的首选语言。 (#2522)
- 设备侧边栏显示每个设备是否已连接、正在连接或离线，并具有更清晰的设备类型图标。 (#2518)
- 您可以从桌面设置中安装或删除捆绑的“unic”和“unicd”命令行工具。 (#2516)
- 插件图标在历史记录、设备和传输视图、通知和插件市场中一致显示。 (#2523)

### 修复

- 链接历史记录条目现在可以正确显示其可用标题、描述、站点名称、网站图标和图像预览。 (#2521)
- 历史记录条目现在在显示的内容发生变化时保留正确的内容类型标签。 (#2521)
- 改进了桌面边栏和相关控件中的 VoiceOver 标签、焦点行为和键盘导航。 (#2522)

<详情>
<summary>中文变更日志</summary>

###新功能

- 未手动选择界面语言时，桌面端现在会紧接着操作系统的首选语言。 (#2522)
- 设备侧栏现在会显示每台设备的已连接、连接中或离线状态，并使用更清晰的设备类型图标。 (#2518)
- 你可以在桌面端设置中安装或删除随应用附带的 `unic` 和 `unicd` 命令行工具。 (#2516)
- 插件图标现在会统一显示在历史记录、设备与传输视图、通知和插件市场中。 (#2523)

### 修复

- 链接历史记录现在正确显示可用的标题、描述、网站名称、网站图标和图片预览。 (#2521)
- 历史记录在显示内容变化后，现在仍然会保留正确的内容类型标签。 (#2521)
- 改进了桌面端侧栏及相关控件的 VoiceOver 标签、焦点行为和键盘导航。 (#2522)

</详情>

**来源**：https://github.com/UniClipboard/UniClipboard/commit/d4b31788bb7e76826da116e72d7fb7572fccc371

**变更日志文件**：英语 · 中文 · 更新者注释 JSON

所有配对的设备必须使用 v2。在启动 v2 之前退出 v1。使用“unic migrate”显式导入 v1 历史记录。

Windows 软件包未签名（没有生产 Authenticode 签名）。安装前验证附件校验和。

## 应用程序安装

## 捆绑的 CLI 和服务

Desktop 包括 CLI 版本“2.0.1-build.1”及其服务。查看锁定的 CLI 清单。

独立 CLI 版本是独立发布的。请参阅 npm 上的 CLI 包。

## 验证

下载“SHA256SUMS.txt”并再次验证下载的附件字节

<details><summary>查看原文</summary>

## 2.0.1 — Desktop build 1

### Features

- Desktop now follows your operating system's preferred language when no interface language is selected. (#2522)
- The device sidebar shows whether each device is connected, connecting, or offline, with clearer device-type icons. (#2518)
- You can install or remove the bundled `unic` and `unicd` command-line tools from Desktop settings. (#2516)
- Plugin icons are shown consistently across history, device and transfer views, notifications, and the plugin marketplace. (#2523)

### Fixes

- Link history entries now display their available title, description, site name, favicon, and image preview correctly. (#2521)
- History entries now keep the correct content-type label when their displayed content changes. (#2521)
- Improved VoiceOver labels, focus behavior, and keyboard navigation across the Desktop sidebar and related controls. (#2522)

<details>
<summary>中文变更日志</summary>

### 新功能

- 未手动选择界面语言时，桌面端现在会跟随操作系统的首选语言。 (#2522)
- 设备侧栏现在会显示每台设备的已连接、连接中或离线状态，并使用更清晰的设备类型图标。 (#2518)
- 你可以在桌面端设置中安装或移除随应用附带的 `unic` 和 `unicd` 命令行工具。 (#2516)
- 插件图标现在会统一显示在历史记录、设备与传输视图、通知和插件市场中。 (#2523)

### 修复

- 链接历史记录现在可以正确显示可用的标题、描述、网站名称、网站图标和图片预览。 (#2521)
- 历史记录在显示内容变化后，现在仍会保留正确的内容类型标签。 (#2521)
- 改进了桌面端侧栏及相关控件的 VoiceOver 标签、焦点行为和键盘导航。 (#2522)

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/d4b31788bb7e76826da116e72d7fb7572fccc371

**Changelog Files**: English · 中文 · Updater Notes JSON

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.0.1-build.1` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes again

</details>

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `f249621`

发布时间：2026-11-30（8 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/f249621dd30a17157ae30e504ec176b84a0fdd73)

perf: 优化DNS处理

---

### [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) `🧪 测试版` `v1.20.3-pre1`

发布时间：2026-11-30（12 小时前）｜ [查看 Release](https://github.com/appshubcc/Bettbox/releases/tag/v1.20.3-pre1)

*（原文，翻译暂不可用）*

- Fixes and improvements
- Recommended version update
# Bettbox 预览版本发布
**注意：预览版本通常包含最新的功能修复增强或不确定性，如遇问题请提交issue[[反馈]](https://github.com/appshubcc/Bettbox/issues/new?template=bug_report.yml)联系社区交流。**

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

### [z-mio/ParseHub](https://github.com/z-mio/ParseHub) `✅ 正式版` `v2.4.5`

发布时间：2026-11-30（8 小时前）｜ [查看 Release](https://github.com/z-mio/ParseHub/releases/tag/v2.4.5)

*（原文，翻译暂不可用）*

*  fix: 兼容更多 CDN 域名替换
*  chore: bump version 2.4.5

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `89d9a09`

发布时间：2026-11-30（10 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/89d9a091d49aed9865d84fbf443a3fda51d60e73)

容量搬迁：将 2026-01-17、2026-01-19 两个区块移入分册

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `d5f10d0`

发布时间：2026-11-30（4 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/d5f10d04abd19b316e915ee901dbfe0c25b81ffc)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202611302234`

发布时间：2026-11-30（1 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202611302234)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `6e68295`

发布时间：2026-11-30（2 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/6e682957bd628e1f657b6010221b34333f98dd86)

*（原文，翻译暂不可用）*

20261130

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `9e54f1d`

发布时间：2026-11-30（43 分钟前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/9e54f1dc79d71eb1aa3dd51bebfd8d8133bb0386)

*（原文，翻译暂不可用）*

Update 2026/12/01

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.30.2-release`

发布时间：2026-11-30（7 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.30.2-release)

*（原文，翻译暂不可用）*

### 更新内容

- fix: 修复 modernc 驱动默认时间格式导致的时间戳污染与查询失败 (bafd0f6)

**完整变更**: v2026.11.30.1-release...v2026.11.30.2-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.30-8799.gafc4ca6`

发布时间：2026-11-30（12 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.30-8799.gafc4ca6)

源提交：afc4ca6942e0764d154a938ccfc57810192686ab

<details><summary>查看原文</summary>

Source commit: afc4ca6942e0764d154a938ccfc57810192686ab

</details>

---

### [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) `✅ 正式版` `v2.5.5`

发布时间：2026-11-30（10 小时前）｜ [查看 Release](https://github.com/ZCShou/GoGoGo/releases/tag/v2.5.5)

# 摇杆与移动模拟
- 悬浮摇杆新增滑块调速，可在「移动设置」中选择按钮或滑块。滑块左端、中点和右端分别对应步行、跑步和骑行，初始位置随默认速度设置。拖动时浮动显示速度，松手后隐藏。
- 重新组织「移动设置」。摇杆样式、摇杆大小和速度控制样式可直接在页面内选择。「移动速度设置」首行可选择默认速度，下方可分别调整步行、跑步和骑行的速度值。
- 新增「随机跳动范围」，可为静止的模拟位置设置以米为单位的随机偏移范围，默认关闭。
- 摇杆移动和线路播放按实际经过的时间计算位移，减少定位更新延迟带来的距离偏差。改进暂停、变速时的里程计算，以及长时间循环和往复播放时的位置与方向更新。

# 消息与反馈
- 消息中心新增问题反馈和功能建议的客服回复，支持未读提醒，可从消息直接打开对应会话。
- 反馈和建议页面会标记已归档会话，向前翻阅时可继续加载更早的消息。

# 其他改进
- 调整会员订单列表布局，可通过右上角按钮刷新。
- 优化「我的」和账号页面的头像加载与缓存，补充开源组件的许可证信息。

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `e64ad6a`

发布时间：2026-11-30（8 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/e64ad6adf75783d703eebd9b7784b7849a490251)

*（原文，翻译暂不可用）*

Update all_in_one.sh

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-30 | 43 分钟前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-30 | 1 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611302234` | 正式版 | 2026-11-30 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-30 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-30 | 4 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.12.1` | 正式版 | 2026-11-30 | 4 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.6.5-beta` | 测试版 | 2026-11-30 | 4 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `exact-v0.1.0-alpha.4` | 测试版 | 2026-11-30 | 7 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.8` | 正式版 | 2026-11-30 | 7 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.134` | 正式版 | 2026-11-30 | 7 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.30.2-release` | 正式版 | 2026-11-30 | 7 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 8 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-30 | 8 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-30 | 8 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.5` | 正式版 | 2026-11-30 | 8 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.1-build.1` | 正式版 | 2026-11-30 | 9 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.504` | 正式版 | 2026-11-30 | 9 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-30 | 9 小时前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 10 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-30 | 10 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.30-8799.gafc4ca6` | 正式版 | 2026-11-30 | 12 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3-pre1` | 测试版 | 2026-11-30 | 12 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-30 | 13 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.6` | 测试版 | 2026-11-30 | 14 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261130.46375045018.1.gb68c6e4253ba` | 测试版 | 2026-11-30 | 15 小时前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-11-30 | 16 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.10` | 正式版 | 2026-11-30 | 17 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v1.1.1` | 正式版 | 2026-11-30 | 17 小时前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 19 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-30 | 20 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-30 | 23 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.4` | 正式版 | 2026-11-29 | 1 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 1 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.11` | 正式版 | 2026-11-29 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.332` | 正式版 | 2026-11-29 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.76` | 正式版 | 2026-11-29 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.5` | 正式版 | 2026-11-29 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-29 | 1 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.2` | 正式版 | 2026-11-28 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.8` | 正式版 | 2026-11-28 | 2 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.15` | 测试版 | 2026-11-28 | 2 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 2 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-27_22-33` | 正式版 | 2026-11-27 | 3 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 3 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 3 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 3 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 3 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.1-pro` | 正式版 | 2026-11-27 | 3 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.8` | 正式版 | 2026-11-27 | 3 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-27 | 3 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 3 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.9` | 正式版 | 2026-11-26 | 4 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 4 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 4 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `124-1.2.4` | 正式版 | 2026-11-26 | 4 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 4 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 4 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.2` | 测试版 | 2026-11-26 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 4 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 4 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 4 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 4 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 4 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.13` | 正式版 | 2026-11-26 | 4 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 5 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 5 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 5 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 5 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 5 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 5 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 6 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 6 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 7 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 7 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 7 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 7 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 7 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 7 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 8 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 8 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 8 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 8 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 9 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 9 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 10 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 10 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 11 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 11 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 11 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 12 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 12 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 13 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 13 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 13 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 14 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 15 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 16 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 16 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 17 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 17 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 17 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 18 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 18 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 18 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 19 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 19 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 19 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 20 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 20 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 20 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 21 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 21 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 22 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 22 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 22 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 22 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 23 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 24 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 24 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 27 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 27 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 27 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 27 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 28 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 29 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 29 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 29 天前 |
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