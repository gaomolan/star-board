# ⭐ Star 动态看板

> 生成时间：2026-11-11 22:24:15 UTC ｜ 共 214 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（10）

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `loop-v0.1.1`

发布时间：2026-11-11（2 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/loop-v0.1.1)

Loop 永远不会丢失答案，在您回复时唤醒您的座席，并显示哪个座席会话正在询问。

<details><summary>查看原文</summary>

Loop never loses an answer, wakes your agents when you reply, and shows which agent session is asking.

</details>

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.10.0`

发布时间：2026-11-11（4 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.10.0)

### 安全

- 更新了 IP 地址解析器，以修复影响速率限制和代理连接中的地址解析的正则表达式拒绝服务。
- 失败的 MCP 响应现在具有总大小限制，即使它们使用事件流也是如此，从而防止过大的错误响应被无限制地缓冲。

### 添加

- 在桌面应用程序的 **此计算机** 模式下，当启用 **让机器人使用此计算机** 时，机器人可以查看并使用 Mac 和 Windows 应用程序。屏幕访问仅限于所有者发起的聊天，并在空间（计算机）中首次使用每个应用程序时要求获得批准。
- 在帐户菜单和“设置”>“使用情况”中查看订阅限额、重置时间和剩余积分，并在移动帐户屏幕上进行相同的细分。
- 语音连接可以重复使用支持的模型登录进行语音和转录，而不需要另一个密钥（语音和呼叫）。
- 添加了另一个可选的远程计算机适配器，具有挂起和恢复支持（计算机提供商）。
- 移动现在提供法语、希伯来语、印地语、韩语、巴西葡萄牙语和土耳其语；希伯来语使用从右到左的布局。
- 所有者可以通过现有的输入名称确认从计划选择中删除未付费组织。
- 运营商可以限制帐户的总托管模型信用使用量，而无需停用它（计费）。

### 已更改

- 删除网络或桌面上的机器人名称也会被删除，包括其消息、文件和页面。
- 机器人通过代币预算保留之前的对话，而不是在八次交流时停止，从而帮助它们遵循之前在聊天中做出的决定。保留的历史记录越长，可以使用更多的输入标记。
- 机器人在开始工作之前会收到对其 Docker 计算机的工具和限制的描述，并且可以在您需要查看或扫描其屏幕时提供计算机卡。
- 管理员授予的积分现在包括没有月度计划的组织的计算机时间；购买的充值保持不变。
- 移动活动取代了常规的活动

<details><summary>查看原文</summary>

### Security

- Updated the IP-address parser to fix a regular-expression denial of service affecting address parsing in rate limiting and proxy connections.
- Failed MCP responses now have a total size limit even when they use an event stream, preventing oversized error responses from being buffered without a bound.

### Added

- In the desktop app's **This computer** mode, bots can see and use Mac and Windows apps when **Let bots use this computer** is enabled. Screen access is limited to owner-started chats and asks for approval on the first use of each app in a Space (computer).
- See subscription allowances, reset times and remaining credits in the account menu and Settings > Usage, with the same breakdown on the mobile account screen.
- Voice connections can reuse a supported model sign-in for speech and transcription instead of requiring another key (voice and calls).
- Added another optional remote computer adapter with suspend and resume support (computer providers).
- Mobile now offers French, Hebrew, Hindi, Korean, Brazilian Portuguese and Turkish; Hebrew uses a right-to-left layout.
- Owners can delete an unpaid organization from the plan choice, with the existing type-the-name confirmation.
- Operators can cap an account's total hosted model-credit usage without deactivating it (billing).

### Changed

- Deleting a bot on web or desktop names the group chats that will also be deleted, including their messages, files and pages.
- Bots retain earlier conversation by token budget rather than stopping at eight exchanges, helping them follow decisions made earlier in a chat. Longer retained history can use more input tokens.
- Bots receive a description of their Docker computer's tools and limits before starting work, and can offer the computer card when you need to see or scan its screen.
- Admin-granted credit now includes computer hours for organizations without a monthly plan; purchased top-ups remain unchanged.
- Mobile Activity replaces the regular cha

</details>

---

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.3`

发布时间：2026-11-11（3 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.3)

*（原文，翻译暂不可用）*

**v1.5.3（上一发行版 v1.5.2）**

把「做任务赚游戏币」从"能跑"推到"清零"，三项历史遗留全部收口。

### 一、渠道游戏任务全程协议打通（本版核心）

之前 27 项渠道任务里 22 项长期卡在 `ACCEPTED`，点「去完成」跳游戏回来还是没进展。
根因：`mini.game.task.complete` 少了 `taskScene`，服务端按默认场景找不到 taskId，
直接回 `TASK_NOT_FOUND::任务不存在或已失效`。正确链路三步，`taskScene`/`appkey` 三层必须一致：

```
detail.query{taskId, appkey, taskScene}   → 登记本会话的 taskId（不只是只读探针）
complete{taskId, appkey, taskScene, progressValue|action+payload, reportId=UUID} → AWARD
award{taskId, appkey, taskScene}          → awarded=true + rewardAmount
```

现场 20 项一次性推完，余额 10050 → 16050。

### 二、激励视频不再「跳过」

`commercial` / CSJ `rewardVideo`（「看视频赚游戏币」）以前判"必须真人看"，本版打通：
任务 `jumpUrl` 自带 `adEventPush`，那是服务端下发的观看完成上报描述，原样推回
`play.ad.event.push` 即认定看完——

```
adEventPush={"adPositionCode":"xyGameTask_bidding","eventType":"firstEvent","countdown":15}
→ push SUCCESS → ACCEPTED→AWARD（5s 内）→ award +100
```

同一 `adPositionCode` 当日额度一发即满，重复推返回 `FAIL_BIZ_reach_upper_limit_error::任务已达上限`，
按「已达成」处理，不再算失败。渠道任务至此 27/27 全清。

### 三、「从桌面进入游戏频道」不再是假成功

报 `revisit.complete{sourceId:TASK_RECOMMEND}` 会返回 `result:true` 但状态一动不动。
改为按任务 `taskAction` 选 `sourceId`——`desktop_shortcut` 型必须报 `desktop_shortcut`，
换掉后立刻转 `AWARD`，再 award 得 +100。

### 四、每日签到类补全

- 神奇鱼塘「赚饲料中」的「领饲料」= `play.sign.in{playId=101}`。POND 报告首行直接给结论。
- 游戏中心「点击签到」= `mini.game.sign.in{playId=4}` + `play.sign.in.home{playId=4}` 双打。

### 五、抗平台限流

渠道清单会随机回 `TASK_PLATFORM_ERROR::任务服务繁忙`（同一秒 PC 侧直调成功、引擎内失败，
属平台并发判重）。`channelTasks()` 改 3 轮重试、间隔 2s，第 3 轮退化成空 body。

### 六、其他

- `allowBackup` 关闭：配置都在 `/sdcard/Android/data/<包名>/`，本来就不进 autoBackup。
- 发行前审计（源码 + APK 内 dex/arsc/assets）关键字集 0 命中。

### 本版收口基线（2026-11-12 实测）

| 模块 | 状态 |
|---|---|
| 渠道游戏任务 | 27/27 COMPLETE，`claimableCount=0` |
| 中央游戏任务 | 62/62 COMPLETE |
| 神奇鱼塘 | 23/23 COMPLETE，AWARD=0 |
| 496 会员任务 | AWARD=0（余 13 项为三方外跳，非可领取） |
| 游戏币余额 | 10050 → 16250（+6200） |

覆盖安装即可，签名未变（SHA-1 `4bd43e08…`），LSPosed 勾选状态保留。

---

### [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) `✅ 正式版` `v1.19.8`

发布时间：2026-11-11（4 小时前）｜ [查看 Release](https://github.com/appshubcc/Bettbox/releases/tag/v1.19.8)

- 更新 Mihomo 内核至 v1.19.34 正式版
- 新增多平台可选 lite 精简版本(注意，精简版本不含以下内核组件: easytier，tailscale，zerotier，gVisor，fake_tcp)
- 修复扫码页相机权限请求问题 by Catapult291
- Linux 端支持通过 GTK icon theme 解析本地进程图标 by VillagerTom
- 新增订阅配置合并功能，支持多订阅合并统一处理 by AIsouler
- 新增托管脚本与内置分流预设 (支持完全自定义)，更完善的规则处理
- 替换平台图标为内置路由 SVG 矢量图标库，内置图标集 by aaANDkk
- 仪表盘与配置列表支持多种订阅流量用量显示 (包含代理集显示)
- 新增 Android 系统桌面原生小组件 (多规格可选)，多处细节UI改善
- 工具箱新增流量统计功能 (支持按订阅、应用、域名等多维度分析，也可通过点击首页流量统计进入)
- 工具箱以及首页网络检测新增专业 IP 风险数值 (可选自动开启或关闭)
- 预防极端场景下恢复错误备份可能导致的崩溃问题
- 节点列表新增批量操作菜单与长按&右键操作弹窗
- 核心运行时重构，优化多节点同配置下的常驻RSS占用
- 新增通用轻量键值存储组件，用于工具箱等数据的持久化
- 优化桌面端的 IPC 通信与进程管控，改进托盘原生菜单交互
- 优化 Android 冷启动逻辑、改善 VPN 状态同步与组件刷新机制
- 优化 Android 端快捷勾选包名，可快速指定进程包名附加规则
- 优化多平台桌面端 TUN 模式下的 IPv6 处理与联动逻辑
- 完整移出原DNS覆写页面选项
- 覆写规则仅支持配置附加模式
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

### [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) `✅ 正式版` `250`

发布时间：2026-11-11（6 小时前）｜ [查看 Release](https://github.com/hicccc77/WeFlow/releases/tag/250)

## 本 Release 没有任何实际意义，仅记录这些出现在 ISSUE 和各大平台的蠢货，WeFlow无限期停止更新

# 不服的就来这底下跟我对峙，拿出你的勇气和证据

# 又菜又蠢还爱叫

<img width="2198" height="1654" alt="image" src="https://github.com/user-attachments/assets/fadae086-02f2-4392-926d-eb75f87811a3" />

你的AI已经很明显的告诉你内部校验失败会随机替换消息，以此警示你们这群拿开源软件倒卖的狗东西，而你不光不偷偷藏起来还大声招摇，哎呀哎呀你们竟然还敢改数据！

我的天呐真是蠢到家了，但我并不想用什么难听的话来形容这些人，毕竟能干出这种事情的可能你这辈子也就这样了（）连赚钱都不知道怎么赚只能靠**偷**别人的成果，甚至还诋毁原作者的方式来获取你那点可怜的钱，我很替你感到惋惜

至于你说的云控更是让我想笑，如果你回退到 78c4576 以及任何一个分支里任何一个commit，你都能清晰的在开放的源代码中看到上传了什么字段，见（electron\services\cloudControlService.ts）内有所有上传操作，wcdb_api中的上报也取决于你的设置，你大可以设置禁止上传，你甚至可以在 #589 看到其他用户关于数据收集的反馈，只能说你就是纯粹的为了你的利益而不择手段，所以这一类项目闭源是对的，开源就是给你们这群蠢比可乘之机，让你们去欺骗不知道开源的用户

<img width="1304" height="1742" alt="image" src="https://github.com/user-attachments/assets/0546bc97-a0c6-4c9a-8207-31c429fa8fe1" />

<img width="1296" height="1738" alt="image" src="https://github.com/user-attachments/assets/7cccd151-304f-4e9f-b394-cb318e0c993f" />

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `52c0c87`

发布时间：2026-11-11（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/52c0c87204cf3c4f0340d5fa658d64a8853f4242)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) `📝 提交` `5b2aaf0`

发布时间：2026-11-11（3 小时前）｜ [查看提交](https://github.com/cmliu/edgetunnel/commit/5b2aaf0daf7fa1b126170877f64dd8d2e34c2746)

*（原文，翻译暂不可用）*

Merge pull request #1880 from cmliu/beta2.1

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `e3991d7`

发布时间：2026-11-11（6 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/e3991d7c2a35b1ab8f00762fdb9a1de2294711de)

*（原文，翻译暂不可用）*

20261111

---

### [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) `🧪 测试版` `autogpt-platform-beta-v0.11.2`

发布时间：2026-11-11（5 小时前）｜ [查看 Release](https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.11.2)

*（原文，翻译暂不可用）*

#  Release `autogpt-platform-beta-v0.11.2`

**Date:** January 2025

---

##  What's New?

### New Features
- **#16308** - Plan-first trial: starter tasks and experts on the paywall, hire step removed, team hired on trial start, Home starts with ranked tasks owned by experts (by @itsababseh)
- **#16650** - Add Wix to the MCP catalog (by @ntindle)
- **#16654** - Otto replies on the brain dump's not-enough screen (by @itsababseh)
- **#15459** - Self-serve account deletion with an optional exit question (by @itsababseh)
- **#16698** - Send a PostHog event whenever a usage limit refuses or pauses work (SECRT-3411) (by @kcze)
- **#16269** - Continue with Microsoft, with the Microsoft 365 offer as a movable onboarding step (by @ntindle)
- **#16348** - Add in-app feedback prompts (by @0ubbe)
- **#16461** - Limit how many E2B sandboxes run at once, per deployment and per account (by @Pwuts)
- **#16689** - Open a new Expert's chat from its card and the sidebar, and create and start in one click (by @itsababseh)
- **#16702** - Set the plan tier on the PostHog person (SECRT-3411) (by @kcze)
- **#15454** - Let the HubSpot blocks sign in with HubSpot OAuth (by @Bentlybro)
- **#15487** - Erase closed accounts after #15459's 14 days, keeping a ban record (erase-account CLI and job) (by @kcze)

### Enhancements
- **#16700** - Add Meta Muse Ember model support (by @ntindle)
- **#16699** - Add Claude Fable 5.2 support (by @ntindle)
- **#15761** - Overlap independent skill reads in copilot (by @ntindle)
- **#16685** - Verify OAuth client secrets off the event loop for better performance (by @ntindle)

### UI/UX Improvements
- **#16697** - Show a block's approval card in the live chat and name the Expert on Home (by @itsababseh)

### Bug Fixes
- **#16655** - Leave the model unset in generated workflows unless the user names one (by @kcze)
- **#15081** - Record why OAuth refreshes fail, stop replaying dead tokens, name missing scopes (by @Bentlybro)
- **#16216*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.11-8630.75822b7`

发布时间：2026-11-11（4 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.11-8630.75822b7)

*（原文，翻译暂不可用）*

Source commit: 75822b7e88d12552ee60c44785f644171d691142

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.1.1` | 正式版 | 2026-11-11 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-11 | 2 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.3` | 正式版 | 2026-11-11 | 3 小时前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 3 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-11 | 4 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.11-8630.75822b7` | 正式版 | 2026-11-11 | 4 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.10.0` | 正式版 | 2026-11-11 | 4 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.2` | 测试版 | 2026-11-11 | 5 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-11 | 6 小时前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 6 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-11 | 6 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.1-released` | 正式版 | 2026-11-11 | 8 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-11 | 9 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-11 | 9 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.7.0` | 正式版 | 2026-11-11 | 9 小时前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.9` | 正式版 | 2026-11-11 | 10 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-11 | 10 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v44` | 正式版 | 2026-11-11 | 10 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-11 | 12 小时前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 12 小时前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 12 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-11 | 13 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.1.4` | 正式版 | 2026-11-11 | 14 小时前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 15 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.5` | 正式版 | 2026-11-11 | 15 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.21` | 正式版 | 2026-11-11 | 15 小时前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-11 | 16 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-11 | 16 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7-beta1` | 测试版 | 2026-11-11 | 16 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.4` | 测试版 | 2026-11-11 | 18 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-11 | 20 小时前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 20 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-11 | 22 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-10 | 23 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611102234` | 正式版 | 2026-11-10 | 23 小时前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3131` | 测试版 | 2026-11-10 | 1 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 1 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 1 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 1 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-10 | 1 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-09_22-34` | 正式版 | 2026-11-09 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 2 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.11` | 正式版 | 2026-11-09 | 2 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.1` | 正式版 | 2026-11-09 | 2 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 2 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 2 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-979e175` | 测试版 | 2026-11-08 | 3 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-08 | 3 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.326` | 正式版 | 2026-11-08 | 3 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 3 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2-alpha.1` | 测试版 | 2026-11-08 | 3 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 3 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-08 | 3 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `16-1.16` | 正式版 | 2026-11-08 | 3 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 3 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 3 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 4 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.16` | 正式版 | 2026-11-07 | 4 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 4 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 4 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `74-12.41.0-prod.01` | 正式版 | 2026-11-07 | 4 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 4 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 4 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 4 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 5 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-06 | 5 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 5 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 5 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 5 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0` | 正式版 | 2026-11-06 | 5 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 5 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 6 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 6 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 7 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 7 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 7 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 7 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 8 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 8 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 8 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 8 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 8 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 8 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 8 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 8 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 9 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 9 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 10 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 10 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 10 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 10 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 10 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 10 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 11 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 11 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 12 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 13 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 15 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 15 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 16 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 16 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 16 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 17 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 17 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 18 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 18 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 20 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 22 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 24 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 26 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 27 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 27 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 28 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 29 天前 |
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
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20260914-1520` | 正式版 | 2026-09-14 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-09-14 | 1 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 1 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 2 个月前 |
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
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 7 个月前 |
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