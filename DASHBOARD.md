# ⭐ Star 动态看板

> 生成时间：2026-11-27 14:33:37 UTC ｜ 共 226 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（20）

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `23305dc`

发布时间：2026-11-27（2 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/23305dc014debdda1a59d8c3b7c3586d59d41862)

*（原文，翻译暂不可用）*

Housekeeping

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.495`

发布时间：2026-11-27（1 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.495)

## 路由器更新

- 修复 `sing-box` 自动优选组与带宽分组遇到非真实节点（空 `RealTag`）触发空指针崩溃导致内核异常退出并断网的问题（#1007），同步加固 OpenWrt/systemd 守护进程的崩溃熔断与残余路由规则清理，并新增面板运行期内核看门狗以在内核反复异常退出时自动回收并提示恢复。
- 统一全局分组类型与节点风险评估中「代理」标签的单语显示，移除多余双语括号。
- 修复全站卡片（代理组、订阅、节点质量、连接及日志分组等）点击展开时滚动条偶发跳到底部的问题，统一保持在当前卡片原位展开。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-64` 与 `mihomo v1.19.34-openbox.25` 双内核，Geo 快照 `2f927fd1`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `6b72b9e`

发布时间：2026-11-27（9 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/6b72b9e91ad6b362e5a5ea546be972bbc514949b)

*（原文，翻译暂不可用）*

Update selected flags preview list

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `6d6350c`

发布时间：2026-11-27（2 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/6d6350c7461d9a1582bc91cc0639e5fb8ca64e6b)

同步引擎

---

### [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) `✅ 正式版` `v2.0.8`

发布时间：2026-11-27（6 小时前）｜ [查看 Release](https://github.com/Hannah2227/douyin-favorite-MyLike/releases/tag/v2.0.8)

### 下载

- Windows 下载 `MyLike-2.0.8-win-x64-setup.exe`，安装会覆盖旧版，原数据目录自动沿用。
- macOS 用户可前往社区版本。
- iOS / Android 前往移动端项目。注意：移动端仅为播放器，需要从桌面端导入列表

有问题请务必反馈或者抖音私信我

---

### [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) `✅ 正式版` `15.0.r1102`

发布时间：2026-11-27（4 小时前）｜ [查看 Release](https://github.com/HmnDev-Tech/shevery/releases/tag/15.0.r1102)

*（原文，翻译暂不可用）*

* fix: include NUL terminator in SPAKE2 names to match AOSP/BoringSSL
* Dev
* Update FUNDING.yml with custom donation link
* Merge dev into main for Shevery 15

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.8.4`

发布时间：2026-11-27（7 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.8.4)

*（原文，翻译暂不可用）*

## Features

- **Five together actions** (#590, #591)
  - `fish_together` places `fishing_together` (2–3 hours) and behaves as `hike_together` does.
  - `ride_horse_naked_together`, `yoga_naked_together`, `hike_naked_together` and `hot_spring_naked_together` place `naked_horse_riding_together`, `naked_yoga_together`, `naked_hiking_together` (2–3 hours) and `naked_hot_spring_together`; each fits both worlds.
- **Together-action groups** (#591)
  - Every together action belongs to a group — general, naturism or thrill (adventure, crime, playing with fire, fighting) — and every kind says whether it happens in water; six naturism kinds name their general counterpart (streaking of jogging, skinny-dipping of swimming, and the four naked actions of theirs). The hand-kept lists now follow from these properties.
  - Naturism actions are no longer refused before the judge for a pair that is not romance-compatible: shower, bath, streak, skinny dip and the four new ones are the judge's to decide for any pair, since naturism is not a romantic act. They speak in the `emotional` tone, end on a chemistry drop and stay out of the story director.
  - Her period rolls every together action that happens in water (now also `shower_together` and `hot_spring_naked_together`), and she holds her bathe/sleep asks under any kind in water (now also swimming, skinny-dipping and the naked hot spring).
- **What a refusal costs** (#590, #591)
  - A refused jog, hike, fishing trip, bike ride or horse ride drops bond instead of chemistry; so does a refused adventure, playing with fire or fight, as a refused crime already did.
  - A refused streak, naked hike or naked ride drops bond and chemistry; the affinity audit's `tier_drop` reads `both`.
- **What she wears in the picture** (#590, #591)
  - While she swims with the user, the composer's `[此刻穿着]` is a swimsuit chosen from a ladder by the persona's gender, romance compatibility, virginity and chemistry tier; a general hot spring wears the same lad

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-27（3 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.8`

发布时间：2026-11-27（4 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.8)

**简体中文** · English

# EditHere 0.14.8

English

- 工作台界面支持简体中文、繁體中文与 English 三语切换，选「跟随系统」时按系统语言自动匹配，窗口文案、提示与导出文件名一并本地化。
- 支持把新截图、长截图与剪贴板图片追加为当前工作台的新页面，页面名称自动去重。
- 快捷键录制与匹配统一到同一套按键描述，支持多段组合键，在输入框内输入时不再误触发。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.8

简体中文

- Add Simplified Chinese, Traditional Chinese, and English to the workspace UI, with automatic matching when the language follows the system; window copy, toasts, and export file names are localized too.
- Append new screenshots, scroll captures, and clipboard images as pages of the current workspace, with automatic page-name deduplication.
- Unify shortcut recording and matching on one portable key description that supports multi-step chords and no longer fires while typing in an input field.

</details>

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `🧪 测试版` `v7.4.6.3-beta`

发布时间：2026-11-27（1 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.6.3-beta)

*（原文，翻译暂不可用）*

---

## Changes / 更新内容

- ci: Retry transient 404s when polling newly dispatched remote builds (60077b56)
- chore: Prepare version 7.4.6.2 (36e39c06)
- fix: Remove hover brightening from luminance click feedback (d4418f52)

---

### [Teamper/JHS](https://github.com/Teamper/JHS) `🧪 测试版` `v7.0.0-rc.3`

发布时间：2026-11-27（4 小时前）｜ [查看 Release](https://github.com/Teamper/JHS/releases/tag/v7.0.0-rc.3)

# JHS 7.0.0-rc.3

相对 **7.0.0-rc.2**，本版加入收藏演员资料补齐与追新的身材筛选，补齐 JavDB FC2 原站「看过」操作，并修复筛选后瀑布流停住、详情译文重复和 WebDAV 历史备份漏列。

## 新增

### 收藏演员资料补齐与新作品筛选

- 后台为收藏演员分批补齐经身份核验的资料。演员页与详情可复用已保存的资料，关闭页面或遇到限流后，自动检测可从已保存的进度继续。见 #16 和 #20。
- 「新作品」的演员和作品视图均可按身高、年龄、罩杯筛选，支持重置筛选条件。

### JavDB FC2 原站「看过」

- 从 JavDB 的 FC2 列表打开弹窗或独立详情后，可以使用当前网页登录账号标记「看过」或撤销。已有「想看」也沿用该账号。关联反馈 #18。

## 修复

### JavDB 翻页与详情

- JavDB 主列表和每周推荐并存时，正确识别属于主列表的外层分页。原站标签叠加 JHS 状态筛选后，若当前页没有匹配项且页尾仍在预加载范围内，瀑布流会继续检查后续页。关联反馈 #19。
- 普通详情从隐藏原题切回显示时只保留一条自动译文。关闭列表中的详情预览后移除播放器工具栏，取消挂起的加载，避免旧结果影响重新打开的预览。
- FC2 剧照支持触屏左右切图，到首尾停止，放大后可拖动查看。站内磁力需要登录时可登录后重试，加载或失败时仍可打开对应的原站详情。相关反馈 #17。

### 备份恢复与演员资料

- WebDAV「查看备份」兼容不同目录编码和仅返回文件大小的 JSON 备份，可下载并恢复这些文件。删除前仍核对服务端返回的文件类型，遇到无法识别的列表会提示加载失败。关联反馈 #18。
- 升级、导入或恢复后会在后续检测中补齐缺少的演员资料。恢复或清理使旧批次失效，避免迟到结果覆盖恢复后的库。维基百科核验兼容分行别名、姓名空格、括号附注、常见异体字和全角资料。见 #20。
- 窄屏的鉴定记录保留顶部筛选、可操作的表格区域和页尾分页。嵌套确认框按当前弹窗顺序显示，关闭后焦点回到相应操作。见 #16。

## 改进

- 作品标记和追新决策独立保存。重绑演员来源后保留从原来源迁入的待处理作品，后续扫描继续沿用这些记录。
- 公共缓存清理会复核刚写入的条目。翻译与媒体库的连接设置保留跨站并发修订，用户可在发生冲突时选择保留哪一份。
- 收拢功能启动、状态提交和异步清理，保留旧设置键及备份格式。页面诊断可在控制台用 `window.jhsDiagnostics` 采样。

## 升级说明

- 已安装 RC2 时，从原 RC 通道更新 **JHS RC 7.0**，沿用当前安装的数据和凭证。首次安装请使用本页的 **JHS-7.0.rc.user.js**，同一站点只启用一份 JHS 脚本。
- 从 6.5.2 升级或切换安装渠道前，在「备份与数据」导出备份。7.0 使用数据版本 4，返回 6.5.2 时使用升级前的备份。
- RC 与后续 7.0 正式版各有独立更新通道。正式版发布后，按当期说明手动切换并按需重新连接账号或服务。

## 致谢

- 感谢 @SeraphHsing 在 #16 实现收藏演员资料补齐和新作品筛选，并修复演员重绑、翻页去重和窄屏鉴定记录。在 #20 补齐升级恢复后的续跑流程和维基百科别名核验。
- 感谢 @Alex-wangwang 在 #18 反馈 WebDAV 历史备份漏列和 FC2 缺少原站「看过」入口。
- 感谢 @aiwandexiong 在 #19 提供原站标签与 JHS 状态筛选叠加后的翻页复现步骤，并在 #17 反馈 FC2 资源加载问题。

查看 RC2 至 RC3 的完整代码变化 · 从 6.5.2 起的 7.0 累计更新 · 反馈问题

---

### [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) `📝 提交` `612ae0a`

发布时间：2026-11-27（3 小时前）｜ [查看提交](https://github.com/JushiZen/Nimbus.Player/commit/612ae0af3c5c5001d99a796b0eb90c5d2fce3eaa)

*（原文，翻译暂不可用）*

docs: auto-update contributor avatars

---

### [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) `📝 提交` `638ac9f`

发布时间：2026-11-27（2 小时前）｜ [查看提交](https://github.com/tingaicompass/AI-Compass/commit/638ac9f8a0a26bae369f856c2543083fb731556d)

*（原文，翻译暂不可用）*

docs: add topic freshness audit

---

### [xykt/IPQuality](https://github.com/xykt/IPQuality) `📝 提交` `7be3e8a`

发布时间：2026-11-27（5 小时前）｜ [查看提交](https://github.com/xykt/IPQuality/commit/7be3e8ac77ed11c721917927273c01a2d1f09926)

*（原文，翻译暂不可用）*

Update README.md

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `5eafc60`

发布时间：2026-11-27（3 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/5eafc601aafa9e4a8559dc6ab487f7caf92d49d3)

*（原文，翻译暂不可用）*

搬迁 2025-12-03、12-04、12-06 三个区块到分册

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `89648fd`

发布时间：2026-11-27（3 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/89648fd7b2f44684c19199fa6524e10baa6fc9cf)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) `✅ 正式版` `v3.0.1-pro`

发布时间：2026-11-27（5 小时前）｜ [查看 Release](https://github.com/hsliuping/TradingAgents-CN/releases/tag/v3.0.1-pro)

*（原文，翻译暂不可用）*

# TradingAgents-CN Pro v3.0.1 Windows 安装包

Pro 版 Windows 安装程序（含安装向导）。需要激活码方可使用，购买与激活请通过 QQ 群联系作者（QQ：107213551）。

## 下载

- 直链下载：点击下方 `TradingAgentsCNSetup-3.0.1.exe` 资产
- 国内直连较慢时，可在链接前加加速前缀：`https://ghfast.top/` + 本页下载链接
- 备用渠道（百度网盘）：TradingAgentsCNSetup-3.0.1.exe，提取码 `nh39`
- 注意：Assets 中的 **Source code (zip / tar.gz)** 为社区版开源代码（GitHub 对 tag 自动生成），与 Pro 安装包无关——Pro 用户只需下载 `.exe` 安装包

## 校验

下载后建议核对 SHA256：

```

```

校验方法（PowerShell）：

```powershell
Get-FileHash .\TradingAgentsCNSetup-3.0.1.exe -Algorithm SHA256
```

## 系统要求

- Windows 10 / 11（64 位）
- 首次运行会自动初始化内置 MongoDB / Redis 与前端资源

## 本版主要更新（v3.0.1）

- 安全加固 6 项（RCE / SSRF / 未授权访问 / 路径穿越 / SHA256 校验）
- LLM：填 Key 即用向导、Modelflare 渠道、模型目录更新至 2026-11、reasoning_effort 档位
- 分析引擎：风险自我辩论、辩论并行化、指标库升级、AKShare 限流回退
- 智能助手与 Skill 中心、界面优化、通知 SSE 实时推送、稳定性修复

完整说明见项目 Release Notes 与技术博客。

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `04ab360`

发布时间：2026-11-27（47 分钟前）｜ [查看提交](https://github.com/adysec/tracker/commit/04ab3604943d8915f96fdb8aaaa4ffc8aa4521db)

*（原文，翻译暂不可用）*

20261127

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.27.1-release`

发布时间：2026-11-27（2 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.27.1-release)

*（原文，翻译暂不可用）*

release: v2026.11.27.1

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.27-8770.gea99cee`

发布时间：2026-11-27（2 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.27-8770.gea99cee)

*（原文，翻译暂不可用）*

Source commit: ea99ceea96c2fad8a2c05bc4bf4eb79076762ac1

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-27 | 47 分钟前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.6.3-beta` | 测试版 | 2026-11-27 | 1 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.495` | 正式版 | 2026-11-27 | 1 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-27 | 2 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.27.1-release` | 正式版 | 2026-11-27 | 2 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-27 | 2 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 2 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.27-8770.gea99cee` | 正式版 | 2026-11-27 | 2 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.5` | 测试版 | 2026-11-27 | 3 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-27 | 3 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-27 | 3 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-27 | 3 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 3 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 4 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.8` | 正式版 | 2026-11-27 | 4 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 4 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 5 小时前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.1-pro` | 正式版 | 2026-11-27 | 5 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.8` | 正式版 | 2026-11-27 | 6 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.4` | 正式版 | 2026-11-27 | 7 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-27 | 9 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-27 | 10 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.15` | 测试版 | 2026-11-27 | 12 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 13 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.14` | 测试版 | 2026-11-27 | 13 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-27 | 14 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-26 | 15 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611262234` | 正式版 | 2026-11-26 | 15 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.9` | 正式版 | 2026-11-26 | 17 小时前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 测试版 | 2026-11-26 | 20 小时前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 21 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-26 | 23 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-26 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `124-1.2.4` | 正式版 | 2026-11-26 | 1 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.2` | 正式版 | 2026-11-26 | 1 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.9` | 正式版 | 2026-11-26 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.2` | 测试版 | 2026-11-26 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 1 天前 |
| [Vialibrex/FlClash](https://github.com/Vialibrex/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.75` | 正式版 | 2026-11-26 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.4` | 正式版 | 2026-11-26 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.32` | 正式版 | 2026-11-26 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.331` | 正式版 | 2026-11-26 | 1 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.13` | 正式版 | 2026-11-26 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.11.1` | 正式版 | 2026-11-26 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-25_22-33` | 正式版 | 2026-11-25 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-25 | 1 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 2 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 2 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 2 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 2 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-25 | 2 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.4` | 正式版 | 2026-11-25 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 2 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.16.0` | 正式版 | 2026-11-24 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 3 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 3 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 3 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 3 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 4 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 4 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 4 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 4 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 4 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 4 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 4 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 5 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 5 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 5 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 6 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 6 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 6 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 6 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 7 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 7 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 7 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 7 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 7 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 8 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 8 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 9 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 9 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 9 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 10 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 10 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 10 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 11 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 12 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 12 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 12 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 13 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 14 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 14 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 14 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 15 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 15 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 15 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 15 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 15 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 16 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 16 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 16 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 17 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 17 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 18 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 18 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 18 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 18 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 19 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 19 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 20 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 21 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 21 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 23 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 23 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 24 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 24 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 24 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 25 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 25 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 25 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 26 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 26 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 28 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 28 天前 |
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