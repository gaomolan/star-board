# ⭐ Star 动态看板

> 生成时间：2026-11-16 07:30:50 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（13）

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.19`

发布时间：2026-11-16（5 小时前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.19)

本版将 `@deepseek-ai/*` SDK cohort 升级至 `0.2.2-rc.3`，四个卫星仓（皮肤中心、宠物、社区插件索引、预设中心）与主仓统一发布 `0.4.19`；同时将 `dsh-agents` 小队能力迁入官方原生 Agent Teams 运行时、同步梁神预设调度器规则、移除 `dsh-message-edit` 与 `dsh-win-bash` 梁神门控，并修复任务看板鉴权、用量统计、浏览器自愈、技能目录刷新与远程中继等多处缺陷。

> **卫星仓与主仓同版本发布**：`@linxin666/dsh-client-ui-skin-center`、`@linxin666/dsh-pet`、`@linxin666/dsh-client-ui-community-plugins` 与 `@linxin666/dsh-client-ui-preset-center` 均已发布 `0.4.19`，聚合包对它们的依赖范围同步更新至 `^0.4.19`。四个卫星包现已携带插件页展示元数据（`locale/en.json`、`locale/zh.json` 与 `exports`），社区插件索引增至 137 条，市场站（`market/dist`）已随最新钉版重建。

### 升级须知

- **宿主最低版本抬升至 `0.2.2-rc.3`**：所有家族包的 `dsh.engines.dsh` 与 `@deepseek-ai/dsh` 对等依赖下限均从 `>=0.2.2-rc.2` 升至 `>=0.2.2-rc.3`。npm 上 `latest` 标签仍停在旧版，安装或升级宿主请使用 `npm i -g @deepseek-ai/dsh@next`。
- **`dsh-message-edit` 已移除**：消息编辑并重发插件及其聚合行（`web-ui-message-edit`）已从家族移除。常规通过 `@linxin666/dsh-web-all` 安装与升级的用户可直接升级（升级后不再挂载该行）；若旧 profile 中手动保留了对 `web-ui-message-edit` 或该包的显式行配置，请在升级前删除对应残留行。
- **`dsh-win-bash` 遗留配置兼容**：`syncWithLiangShen` 开关与门控已移除，`win_bash` 仅按 Windows x64 平台与随包载荷生效；旧 profile 中若仍带有 `syncWithLiangShen` 字段，会被静默忽略而不报错。

### 新功能与架构调整

- [sdk] 升级 `@deepseek-ai/*` SDK 队列至 `0.2.2-rc.3` 并补全跨 peer 网关连接鉴权桥接
- [dsh-agents] 将小队（Squads）运行挂载到官方原生 Agent Teams 运行时，并按运行记录切换 Team 模式
- [liangshen] 同步调度器规则至上游 `0.72.0`，移除 `spawn_teammate` 并对齐 subagent-control 目录；优化预设热点路径、去重辅助逻辑并加固组合装配
- [satellites] 对齐四个卫星仓 `0.4.19`、补充插件页展示元数据，并按最新钉版重建市场产物（66 套皮肤、12 只宠物、137 个社区插件、33 个预设）

### 修复

- [task-board] 注入连接鉴权上下文，修复信任桥返回 400 的问题
- [usage] 按剩余额度推导用量百分比并支持探测账户余额（#2045 #2047）
- [browser-view] CDP 会话失效后自动自愈，并清理 Windows 临时浏览器配置目录（#2051）
- [skill-explorer] 技能增删改后自动刷新斜杠菜单技能目录（#2041）
- [web-all] 窄屏环境下将 compat 抽屉与遮罩让位给 `dsh-web-mobile`（#2050）
- [relay] 在两条中继传输路径上统一传递手机身份字节（#2052）
- [market] 仅在存在 POSIX 权限位的平台上校验 staged secret 文件权限

### 其他改动

- [family] 彻底移除 `dsh-message-edit` 插件及 `dsh-win-bash` 的梁神同步门控
- [docs] 更新 `publish-prep` 发布对照表（纳入 `browser-view`）并补充 `dsh-agents` 中文 README 外子代理规则说明
- [lint] 清理 `dsh-agents` 与 `dsh-win-bash` 中未使用的导入与辅助函数
- [lib] 随版本号 `0.

<details><summary>查看原文</summary>

<details>
<summary>English</summary>

This release upgrades the `@deepseek-ai/*` SDK cohort to `0.2.2-rc.3` and ships `0.4.19` together across the four satellite repositories (skin center, pet, community plugin index, preset center) and the main monorepo. It also mounts `dsh-agents` squads onto the native Agent Teams runtime, syncs the Liangshen dispatcher rules, removes `dsh-message-edit` and the `dsh-win-bash` Liangshen gate, and fixes issues in task-board auth, usage quota calculation, browser-view CDP recovery, skill-explorer catalog refresh, and remote relay transport.

> **Satellites ship the same version**: `@linxin666/dsh-client-ui-skin-center`, `@linxin666/dsh-pet`, `@linxin666/dsh-client-ui-community-plugins`, and `@linxin666/dsh-client-ui-preset-center` are all released at `0.4.19`, and the aggregate dependencies move to `^0.4.19`. All four satellites now ship plugin-page display metadata (`locale/en.json`, `locale/zh.json`, and `exports`), the community plugin catalog grows to 137 entries, and `market/dist` is rebuilt from the updated pins.

### Upgrade Notes

- **Host floor raised to `0.2.2-rc.3`**: `dsh.engines.dsh` and the `@deepseek-ai/dsh` peer floor across all family packages rise from `>=0.2.2-rc.2` to `>=0.2.2-rc.3`. Because npm `latest` still points at an older build, install or upgrade the host via `npm i -g @deepseek-ai/dsh@next`.
- **`dsh-message-edit` removed**: the message-edit plugin and its aggregate row (`web-ui-message-edit`) have been removed from the family. Standard `@linxin666/dsh-web-all` upgrades drop the row automatically; if a legacy profile explicitly references `web-ui-message-edit` or imports the removed package, remove that stale row before upgrading.
- **`dsh-win-bash` legacy config compatibility**: the `syncWithLiangShen` option and gate are removed so `win_bash` follows Windows x64 platform and payload verification directly; legacy profile rows still carrying `syncWithLiangShen` are silently ignored without error.

### Ne

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `cli-v4.9.2`

发布时间：2026-11-16（6 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/cli-v4.9.2)

- **循环 0.1.3.** `循环安装` 和 `循环更新` 根据其固定校验和验证它。

- **您对每个代理的品味。** “循环连接”可以将您无可挑剔的品味添加到代理的规则文件中。提前用“--taste”或“--no-taste”回答。

- **登录可以执行更多操作。** 当您的计划包含 Loop 时，“login”会提供 Loop，并且存储库内的首次登录会将该存储库添加到您的帐户。

<details><summary>查看原文</summary>

- **Loop 0.1.3.** `loop install` and `loop update` verify it against its pinned checksum.

- **Your taste in every agent.** `loop connect` offers to add your Impeccable taste to your agents' rule files. Answer ahead of time with `--taste` or `--no-taste`.

- **Signing in does more.** `login` offers Loop when your plan includes it, and the first sign-in inside a repository adds that repository to your account.

</details>

---

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `✅ 正式版` `server-7673e73`

发布时间：2026-11-16（2 小时前）｜ [查看 Release](https://github.com/yt1988/who-are-you/releases/tag/server-7673e73)

探针 (probe/) 位于 7673e737168d000493b5a2f8b47873fd8d53e9df、linux/amd64。需要 libpcap 运行时库（Debian 13 / Ubuntu 24.04：libpcap0.8t64）。安装：请参阅 AGENTS.md，“探针，从无到有”。

<details><summary>查看原文</summary>

The probe (probe/) at 7673e737168d000493b5a2f8b47873fd8d53e9df, linux/amd64. Needs the libpcap runtime library (Debian 13 / Ubuntu 24.04: libpcap0.8t64). Install: see AGENTS.md, "The probe, from nothing".

</details>

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `b0dbac7`

发布时间：2026-11-16（5 小时前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/b0dbac712c901f4aef89ae2b751b624759ce6429)

*（原文，翻译暂不可用）*

Optimize agents.md

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-16（1 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.13.5`

发布时间：2026-11-16（3 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.13.5)

**简体中文** · English

0.13.5 修复 macOS 长截图开始时提示“无法从长截图中排除 EditHere 窗口”并返回选区的问题（#54）。

- **窗口排除**：获取共享内容时包含隐藏窗口；应用列表没有 EditHere 时，尝试从窗口所属应用恢复排除过滤器。
- **继续采集**：系统仍未提供自身应用条目时，使用已有的临时隐藏长截图控件路径读取画面，不再直接中断。诊断日志记录实际使用的过滤方式。
- **保留错误检查**：屏幕断开、分辨率变化、缺少屏幕录制权限或采集失败时，仍提示对应错误。

新增自动化回归覆盖缺少应用条目时的首帧采集、应用排除和错误路径。macOS 27.0.1 原报告设备上的实际滚动与拼接效果仍待复测。

---

<details><summary>查看原文</summary>

## English

0.13.5 fixes scrolling capture stopping at startup with “Unable to exclude EditHere windows from scrolling capture” on macOS (#54).

- **Window exclusion**: shareable content now includes hidden windows. If EditHere is absent from the application list, the filter also checks window owners for its application handle.
- **Capture fallback**: if the system still omits the application, capture continues through the existing path that temporarily hides scrolling capture controls. Diagnostics record the filtering mode used.
- **Error handling**: disconnected displays, changed resolution, recording permission errors and capture failures still produce errors.

New regression cases cover first-frame capture without an application entry, application exclusion and error paths. Actual scrolling and stitching on the original macOS 27.0.1 device still require confirmation.

* fix: preserve screenshot clarity and native-pixel zoom (0.13.4)
* fix: 修复长截图缺少自身应用条目时无法启动 (#54)

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-16（48 分钟前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `8159f46`

发布时间：2026-11-16（13 分钟前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/8159f46be50d3847f3356cf68bf9d11bf30ccfc6)

docs: 调整 FlClash 文档章节顺序，用法前置

---

### [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) `📝 提交` `0829e3d`

发布时间：2026-11-16（5 小时前）｜ [查看提交](https://github.com/tingaicompass/AI-Compass/commit/0829e3de4a78e7e8285c58a2b808ad1480522389)

*（原文，翻译暂不可用）*

docs: sync weekly highlights 63-64 and import submitted resources

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `a07c4da`

发布时间：2026-11-16（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/a07c4da7607dce5af2062d7089efee28702193bc)

*（原文，翻译暂不可用）*

添加 English Dialogue (#160)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `289c262`

发布时间：2026-11-16（1 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/289c2621476f306a53176b7511e5be80fed84b1c)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `2cbcc76`

发布时间：2026-11-16（1 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/2cbcc765e1a71e30fef8adb12520ed57e74090b6)

*（原文，翻译暂不可用）*

20261116

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.16-8658.b4990a8`

发布时间：2026-11-16（3 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.16-8658.b4990a8)

*（原文，翻译暂不可用）*

Source commit: b4990a809138010275532fbab0efe8d55e2dc779

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-16 | 13 分钟前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-16 | 48 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-16 | 1 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-16 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-16 | 1 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-7673e73` | 正式版 | 2026-11-16 | 2 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.5` | 正式版 | 2026-11-16 | 3 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.16-8658.b4990a8` | 正式版 | 2026-11-16 | 3 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-16 | 4 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-16 | 5 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.19` | 正式版 | 2026-11-16 | 5 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-16 | 5 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `cli-v4.9.2` | 正式版 | 2026-11-16 | 6 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-16 | 7 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-15 | 8 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611152234` | 正式版 | 2026-11-15 | 8 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 10 小时前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 12 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-15 | 13 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3.2` | 正式版 | 2026-11-15 | 15 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-15 | 15 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-alpha.1` | 测试版 | 2026-11-15 | 15 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.13.2` | 正式版 | 2026-11-15 | 17 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-15 | 19 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 19 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 19 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-15 | 20 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 21 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.16.1-release` | 正式版 | 2026-11-15 | 22 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.3` | 测试版 | 2026-11-15 | 22 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 23 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-15 | 23 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.24` | 正式版 | 2026-11-15 | 23 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.6` | 测试版 | 2026-11-15 | 1 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 1 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 1 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 1 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.14.4` | 正式版 | 2026-11-14 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 1 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7` | 正式版 | 2026-11-14 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.0` | 正式版 | 2026-11-14 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-13_22-33` | 正式版 | 2026-11-13 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 2 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.6` | 正式版 | 2026-11-13 | 2 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v51` | 正式版 | 2026-11-13 | 2 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 2 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.2-released` | 正式版 | 2026-11-13 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.327` | 正式版 | 2026-11-13 | 2 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 2 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 2 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 2 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 3 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-13 | 3 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.4` | 正式版 | 2026-11-13 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 3 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-12 | 3 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.11.0` | 正式版 | 2026-11-12 | 3 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 3 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 3 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 3 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 4 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 4 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 4 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 4 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 4 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 4 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 4 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 5 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 5 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 5 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 5 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 5 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 5 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 5 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 5 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 6 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 6 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 6 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 6 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 6 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 7 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 7 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 7 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 7 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 7 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 8 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 8 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 8 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 8 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 9 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 9 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 9 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 10 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 10 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 11 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 11 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 12 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 12 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 12 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 12 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 12 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 13 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 13 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 13 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 14 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 14 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 14 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 14 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 15 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 15 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 17 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 17 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 19 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 19 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 20 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 21 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 22 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 23 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 23 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 24 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 29 天前 |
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
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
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