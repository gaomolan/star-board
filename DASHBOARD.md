# ⭐ Star 动态看板

> 生成时间：2026-11-07 10:54:44 UTC ｜ 共 210 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v42`

发布时间：2026-11-07（6 小时前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v42)

## WorkBuddy Daily v42（脚本 v3.41）· 2026-11-07

本次修复盲盒与旅行状态机的执行顺序，并收紧 `11140` 风控分类。

### 更新内容

- 固定顺序改为：任务奖励结算 → 领取旅行到达礼物并回读确认 `idle` → 开盲盒 → 派出旅行。
- `traveling`、`arrived` 领取失败、领取后仍未回到 `idle`、状态缺失或无法识别时，一律不开盲盒、不派出。
- 仅启用盲盒时只做旅行状态只读探测；未知状态不冒险开盒。
- 盲盒继续按服务端 `affordable` 现查次数，单轮最多 5 个。
- `11140` 必须同时命中结构化业务码与明确账号限制文案；`rate-limiting`、`too many requests`、`限流` 不再误判账号受限。
- 风控识别只读取结构化错误字段，不扫描任意正文示例。

### 验证

- `122/122` 项 Python 回归测试通过。
- 六个脚本 `py_compile`、`git diff --check`、Markdown 本地链接检查和敏感扫描通过。
- 本版未使用真实账号执行线上签到或奖励回读，未包含 Token、Cookie、手机号、设备标识或运行状态。

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `0ce2d00`

发布时间：2026-11-07（14 分钟前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/0ce2d00fd80be416d78d675df732d5e1bef53b40)

*（原文，翻译暂不可用）*

fix(dingtalk): share the webhook outcome rules, skip pushes with no DingTalk form, name the real group in alerts

---

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `✅ 正式版` `server-1cabc80`

发布时间：2026-11-07（6 小时前）｜ [查看 Release](https://github.com/yt1988/who-are-you/releases/tag/server-1cabc80)

探针 (probe/) 位于 1cabc80ec177b185ef19631dd65189e1c7a0125c、linux/amd64。需要 libpcap 运行时库（Debian 13 / Ubuntu 24.04：libpcap0.8t64）。安装：请参阅 AGENTS.md，“探针，从无到有”。

<details><summary>查看原文</summary>

The probe (probe/) at 1cabc80ec177b185ef19631dd65189e1c7a0125c, linux/amd64. Needs the libpcap runtime library (Debian 13 / Ubuntu 24.04: libpcap0.8t64). Install: see AGENTS.md, "The probe, from nothing".

</details>

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `6c4f05c`

发布时间：2026-11-07（6 小时前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/6c4f05c4a2edfd716505903128b0acd2c288360d)

*（原文，翻译暂不可用）*

fix: delete high policy

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `74-12.41.0-prod.01`

发布时间：2026-11-07（3 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/74-12.41.0-prod.01)

*（原文，翻译暂不可用）*

XTQ 74 · X 12.41.0-prod.01

适配 X 12.41.0-prod.01，更新浏览历史、自动翻译、原图保存与视频/GIF 下载、最高画质、停止自动连播、广告过滤及自动刷新控制等既有功能。<br>
Updates existing features for X 12.41.0-prod.01, including browsing history, automatic translation, original-image saving and video/GIF downloads, highest-quality playback, stop-auto-advance, ad filtering, and automatic refresh control.

新增默认关闭的跟随 X 深色模式开关，让 XTQ 设置页与浏览历史跟随 X 当前外观；即使 X 与系统外观不同也跟随 X。关闭时仍保留原有跟随系统行为。<br>
Adds an off-by-default Follow X light/dark theme switch for the XTQ Settings and Browsing history screens. It follows the active appearance selected in X even when it differs from the system; when off, the existing follow-system behavior remains.

你的 Star 是我持续适配和更新 XTQ 的最大动力。每一颗 Star 都是对我的鼓励！<br>
Your Star is my biggest motivation to keep XTQ compatible and up to date. Every Star is meaningful encouragement!

https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.325`

发布时间：2026-11-07（4 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.325)

> **旧包已撤销：`Monica-Android-arm64-v8a-1.0.325-26110712-24.APK`。请下载修复后的 `Monica-Android-arm64-v8a-1.0.325-26110712-01.APK`。本次 `-01` 才是修复版，不要按尾号大小判断新旧。**
>
> **The `-24` build has been withdrawn. The fixed replacement is `-01`, despite its smaller suffix.**

# Monica Android 1.0.325

## 中文

- 修复打开 Bitwarden 密码、笔记、银行卡和证件详情或编辑页时可能闪退的问题。

- 修复移动/复制目标中混入其他数据库文件夹的问题：Monica 分类与主列表采用相同的归属范围，切库后等待目标库的文件夹加载；已消失的目标和过期确认不能继续执行。保留有效空分类、同名分类及原数据库内容。

- 此版本已移除整个去重引擎，包括单数据库分析与清理、跨数据库去重合并及相关入口。现有数据库和记录保持不变；列表显示去重、导入导出、备份恢复及同步功能保留。

- 改善 KeePass 切库显示：移除简化标题预览，加载时暂时保留上一库的实际列表组件，包括卡片、账号、图标、筛选、文件夹及滚动位置；目标库和列表准备好后才替换并恢复操作。仅保留前台的一份上一列表，锁定或离开前台时清除，不作为保存、同步或合并的数据来源；切换期间屏蔽点击、长按、滑动及迟到回调。加载、锁定与读取失败状态保持一致的紧凑尺寸，点击整条可解锁或重试。
- “全部”视图在现有数据库任务或列表整理期间显示简短加载状态，多库任务按库计数，结束后恢复路径；不为状态提示额外读库。密码页所有堆叠连续排在普通单项前，两类内部保留原排序，不改变归组或数据库内容。

- 统一 Bitwarden 账号安全、服务器配置、账号管理和 Send 接收的页面过渡，补齐进入、返回与内部步骤切换的短缩放效果；关闭或锁定仍立即清理敏感内容。

- 修复 Bitwarden 新建登录在字段保存失败后仍留下记录、重试产生重复项目的问题：记录与字段一起提交或回滚，同步只读取完整记录；允许用户名和密码留空。

- 修复旧本地项目因重复账号字段而无法保存的问题：兼容内容完全一致的副本，保存时整理并保留原密码、账号标识、未知字段及保护设置；冲突内容仍阻止覆盖。兼容旧账号仅部分密码保留验证器的情况，未修改验证器时保留各条原值。

- 修复 OneDrive／WebDAV 备份遗漏部分旧本地笔记或显示 0 项的问题：统计与备份共用本地归属判断，包含归档笔记，排除外部库记录及回收站；保留原记录。

- 修复删除本地多密码账号的绑定验证器后无法再次保存的问题：按账号标识同步清除对应验证器字段，保留其他有效绑定、独立账号、不同密钥及原密码。旧残留仅在明确删除对应验证器时清理，不自动改写。

- 自动填充详情和密码验证改为有界后台读取；取消、锁定或替换请求后拒绝旧凭据结果，密码验证仅在前台请求仍有效时发布解锁密钥。编辑器的自定义字段和模板准备移到后台。

- 改善系统密钥服务异常时的启动与恢复：输入法、自动填充、凭据导出和后台调度共用受控入口，避免重复同步读取及未捕获异常；保留原密文和配置，支持已有主密码保护材料的确认恢复。锁定后拒绝迟到的密钥结果，常用账号迁移遇到不可读字段时保留原值。直接依赖已永久丢失硬件密钥的旧内容仍需要原密钥或备份。 修复并发启动检查交接时误报“操作进行中”的问题，保留超时及取消后的数据保护。

- Bitwarden 个人账号新增原生密码提示、主密码和 KDF 修改，以及服务器账号删除确认。修改主密码/KDF 保留原密码库密钥；结果不确定时暂停联网并保留本机数据，重新登录核验后恢复。确认删除服务器账号后仍保留本机副本，移除本机副本需另行操作。
- 统一 Bitwarden 登录失效处理：收到明确的 401 后协调刷新并仅重试一次；写入丢失回执或服务器错误时不自动重复提交。附件补传保存原密文及精确上传意图，重启后核对并继续，保留待处理附件，避免重复分配。
- 新增原生 Send 接收：粘贴文本/文件链接，支持服务器提供的访问密码和邮箱验证码，下载前校验内容。自托管地址需确认；应用锁定或退出页面清除接收会话，访问结果不确定时需手动重试。

- 完善 Bitwarden 自托管配置：支持独立 Web/API/身份验证/通知地址、按账号限定的请求头、自定义证书及主动 DNS TXT 发现，并可通过加密的 Monica 配置备份恢复；更改已有账号配置需重新认证，保留原数据和待同步编辑。
- 修复快速

<details><summary>查看原文</summary>

## English

- Fix a crash when opening Bitwarden login, note, bank card, or identity details and editors.

- Fix move/copy destinations showing folders from other databases. Monica categories use the same ownership scope as the main list, and switching databases waits for that database’s folders. Missing targets and stale confirmations cannot proceed. Preserve valid empty and same-name categories and existing database contents.

- This version removes the entire dedup engine, including single-database analysis and cleanup, cross-database deduplication and merge, and their entry points. Existing databases and records remain unchanged; list display deduplication, import/export, backup/restore and sync remain available.

- Improve KeePass switching by removing the simplified title preview. Keep the previous actual list components, including cards, accounts, icons, filters, folders and scroll position, until the selected database and list are ready. Retain only one previous list in the foreground; clear it on locking or leaving the foreground and never use it as a save/sync/merge source. Block taps, long presses, swipes and late callbacks while switching. Loading, locked and read-failure bars share compact spacing; tap the whole locked/error bar to unlock or retry.
- The All view shows a compact loading status for existing database tasks and list preparation, counts active databases, and restores the path when finished without starting extra reads. Password-page stacks now stay together before single items, preserving the order within each set and leaving grouping and database contents unchanged.

- Align Bitwarden account security, server configuration, account management and Send receiver page transitions with Monica, including opening, returning and switching steps. Closing or locking still clears sensitive content immediately.

- Fix Bitwarden login creation leaving a record after field saving fails, causing duplicates on retry. Commit or roll back the record

</details>

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.3.5.1`

发布时间：2026-11-07（1 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.3.5.1)

- 新增了独立的“无引用复读”操作，现在可以去掉转发来源重新发送文字和媒体，并单独设置菜单位置
- 修复了关于消息发送确认的错误，该问题曾导致消息重复播放入场动画，或在顺序调整时突然跳动
- 移除了生日设置提示，聊天列表不再显示“添加生日”横幅

<details><summary>查看原文</summary>

- Added a separate Repeat Without Quote action, so you can now resend text and media without sender attribution and configure its menu placement independently
- Fixed an issue with message confirmation that previously caused messages to replay their reveal animation or jump abruptly when their order changed
- Removed the birthday setup prompt; the chat list no longer displays the Add Birthday banner

</details>

---

### [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) `✅ 正式版` `v2026.11.7.1`

发布时间：2026-11-07（1 小时前）｜ [查看 Release](https://github.com/linesoft2/TaskMonitor/releases/tag/v2026.11.7.1)

### 新增

 1. 适配 Windows 11 26H2 垂直任务栏。
 2. 增加结束进程功能。
 3. 支持在任务栏/悬浮窗口直接显示 GPU 温度。
 4. 优化设置界面显示效果。
 5. 支持在多个屏幕上显示，支持同时适配不同屏幕的 DPI。
 6. 新增第一次启动时的引导页。
 7. 支持调整任务栏/悬浮窗口元素展示顺序。
 8. 支持关闭任务栏/悬浮窗口的分割线。
 9. 支持在第二次启动时提示软件已启动，并指出窗口位置。
 10. 新增紧凑模式，在垂直任务栏上尤其适用。

### 修复

 1. 修复嵌入任务栏偶发失败。
 2. 修复可能导致系统 SRUM API 崩溃的问题。
 3. 修复设置窗口和右键菜单偶现冻结的问题。

---

### [ShareX/ShareX](https://github.com/ShareX/ShareX) `✅ 正式版` `v22.3.0`

发布时间：2026-11-07（5 小时前）｜ [查看 Release](https://github.com/ShareX/ShareX/releases/tag/v22.3.0)

**变更日志：** https://getsharex.com/changelog#v22.3.0

<details><summary>查看原文</summary>

**Changelog:** https://getsharex.com/changelog#v22.3.0

</details>

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.19`

发布时间：2026-11-07（6 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.19)

*（原文，翻译暂不可用）*

## Studio v0.8.19

1. 修复已授权的 Codex、Nous、xAI、Qwen 等 provider 从模型列表消失的问题，保留 Copilot 启用与凭据要求 (#3720)。

完整变更：https://github.com/EKKOLearnAI/ekko-studio/compare/v0.8.18...v0.8.19

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `acda61f`

发布时间：2026-11-07（3 小时前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/acda61fb52ed65fd958262927c64787d7b5287c9)

新增一诺社工库

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `7384b14`

发布时间：2026-11-07（40 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/7384b149e8e023874bcd03b582dd9843e2d0eb15)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `c7950ce`

发布时间：2026-11-07（4 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/c7950ced215400aba8e0a52c3103395b87c3da8b)

*（原文，翻译暂不可用）*

20261107

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `bf2c466`

发布时间：2026-11-07（4 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/bf2c466cf2d012d3c1b8f63242f14d3d5240cab6)

*（原文，翻译暂不可用）*

Update 2026/11/07

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.07-8600.26c5fa2`

发布时间：2026-11-07（5 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.07-8600.26c5fa2)

源提交：26c5fa285617540fa9c7c44fb459061e27f696a3

<details><summary>查看原文</summary>

Source commit: 26c5fa285617540fa9c7c44fb459061e27f696a3

</details>

---

### [dongyubin/IPTV](https://github.com/dongyubin/IPTV) `📝 提交` `e1900be`

发布时间：2026-11-07（2 小时前）｜ [查看提交](https://github.com/dongyubin/IPTV/commit/e1900beb78af83a304c4e20231ea633d9f0b8857)

2026年11月3日：修复README失效链接与格式问题

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-07 | 14 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-07 | 40 分钟前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.5.1` | 正式版 | 2026-11-07 | 1 小时前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 1 小时前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 2 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `74-12.41.0-prod.01` | 正式版 | 2026-11-07 | 3 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-07 | 3 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-07 | 4 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.325` | 正式版 | 2026-11-07 | 4 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-07 | 4 小时前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.3.0` | 正式版 | 2026-11-07 | 5 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.07-8600.26c5fa2` | 正式版 | 2026-11-07 | 5 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v42` | 正式版 | 2026-11-07 | 6 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-07 | 6 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.19` | 正式版 | 2026-11-07 | 6 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 6 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.19` | 正式版 | 2026-11-07 | 7 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 7 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-07 | 8 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-07 | 8 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-07 | 10 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 11 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611062234` | 正式版 | 2026-11-06 | 12 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8-pre1` | 测试版 | 2026-11-06 | 18 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.2` | 测试版 | 2026-11-06 | 19 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-06 | 20 小时前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 22 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-06 | 1 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `4-1.1.2` | 正式版 | 2026-11-06 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3101` | 正式版 | 2026-11-06 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-06 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 1 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0` | 正式版 | 2026-11-06 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.1` | 测试版 | 2026-11-06 | 1 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-11-06 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-05_22-33` | 正式版 | 2026-11-05 | 1 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.8` | 正式版 | 2026-11-05 | 1 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `14-1.14` | 正式版 | 2026-11-05 | 1 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5` | 正式版 | 2026-11-05 | 1 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.74.0` | 正式版 | 2026-11-05 | 1 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.2` | 正式版 | 2026-11-05 | 2 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-05 | 2 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta05` | 测试版 | 2026-11-04 | 2 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.3` | 正式版 | 2026-11-04 | 2 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 2 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 2 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.7-released` | 正式版 | 2026-11-04 | 2 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 2 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.1.1-beta15` | 测试版 | 2026-11-03 | 3 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 3 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 3 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 3 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.3-1` | 正式版 | 2026-11-03 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-03 | 3 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-03 | 3 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 4 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 4 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 4 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 4 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.1` | 正式版 | 2026-11-03 | 4 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 测试版 | 2026-11-03 | 4 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.0` | 正式版 | 2026-11-02 | 4 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 4 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.5` | 正式版 | 2026-11-02 | 5 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 5 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 5 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.1` | 正式版 | 2026-11-01 | 5 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 5 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 5 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `119-1.1.9` | 正式版 | 2026-11-01 | 5 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.4` | 测试版 | 2026-11-01 | 5 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 5 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 5 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 6 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 6 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 6 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 6 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 6 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 7 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 7 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 7 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.3` | 正式版 | 2026-10-30 | 7 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 7 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 8 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 8 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.5.0` | 正式版 | 2026-10-28 | 10 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 10 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `23-0.0.22` | 正式版 | 2026-10-28 | 10 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 10 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 11 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 11 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 11 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 11 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 12 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 12 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 12 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 12 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 13 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 13 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 14 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 14 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 16 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 16 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 18 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 20 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 22 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 22 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 23 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 23 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 24 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 24 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `android` | 正式版 | 2026-10-10 | 27 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 28 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 29 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.8-release` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `V1.8.0` | 正式版 | 2026-09-19 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 1 个月前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20260914-1520` | 正式版 | 2026-09-14 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-09-14 | 1 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 1 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 1 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 2 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 2 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 2 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-08-03 | 3 个月前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 3 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 3 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 4 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 4 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 6 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 7 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 7 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 9 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 9 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 10 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 11 个月前 |
| [likeflyme/cloudbak](https://github.com/likeflyme/cloudbak) | — | 提交 | 2025-10-24 | 1 年前 |
| [xaoyaoo/PyWxDump](https://github.com/xaoyaoo/PyWxDump) | — | 提交 | 2025-10-20 | 1 年前 |
| [TonyJiangWJ/Ant-Forest](https://github.com/TonyJiangWJ/Ant-Forest) | `v1.5.5.4` | 正式版 | 2025-08-31 | 1 年前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.1` | 正式版 | 2025-08-03 | 1 年前 |
| [ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat) | `v2.16.1` | 正式版 | 2025-07-29 | 1 年前 |
| [Xposed-Modules-Repo/com.skyhand.sinahelper](https://github.com/Xposed-Modules-Repo/com.skyhand.sinahelper) | `331-2.5.1` | 正式版 | 2025-06-23 | 1 年前 |
| [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku) | `v13.6.0` | 正式版 | 2025-05-25 | 1 年前 |
| [Momo707577045/m3u8-downloader](https://github.com/Momo707577045/m3u8-downloader) | — | 提交 | 2025-04-22 | 1 年前 |
| [TonyJiangWJ/Unify-Sign](https://github.com/TonyJiangWJ/Unify-Sign) | `v2.4.2.2` | 正式版 | 2025-04-18 | 1 年前 |
| [cooderl/wewe-rss](https://github.com/cooderl/wewe-rss) | `release-20241215130232` | 正式版 | 2024-12-15 | 1 年前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v1.11.0` | 正式版 | 2024-09-30 | 2 年前 |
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