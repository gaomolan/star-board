# ⭐ Star 动态看板

> 生成时间：2026-11-11 07:25:36 UTC ｜ 共 214 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `2697657`

发布时间：2026-11-11（4 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/269765738daf6b15316fa69e504087a73f54738b)

同步引擎

---

### [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) `📝 提交` `e84678a`

发布时间：2026-11-11（1 小时前）｜ [查看提交](https://github.com/jhihhe/Doula-Douyin-LSPosed/commit/e84678af8084f9773ab2ce00f892e88df65b6935)

*（原文，翻译暂不可用）*

Update project information for Doula 1.1.4

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.6.5`

发布时间：2026-11-11（30 分钟前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.6.5)

## 特点

- **八个短事件，两个角色键和`bathe_together`选择**（#511，文档#512）
  - 新的短类型：`bird_encounter`、`ex_want_back`、`want_to_quit_job`、`pondering_life`、`streaking`（亲密度≥3且与浪漫兼容，如`strip`）、`want_to_see_sea`、`want_hot_spring`、`want_sauna`。
  - 角色键“hygienic”（布尔值）：“true”使洗澡类型的可能性增加三倍，“false”使洗澡类型的可能性增加三分之一。
  - 角色键“受雇”（“自由”/“兼职”/“全职”，缺席则为“兼职”）：缩放工作类型 ×⅓ / ×1 / ×3； “自由”的角色永远不想辞去工作。
  - **`bathe_together` 生活选择。** 一旦两人浪漫，化学反应处于第 2 级（“卫生：真实”）或第 3 级（未设置），并且最新 7 个判断回合中的 3 个是温暖的，她就会要求用户与她一起洗澡。 “卫生：虚假”的角色从不询问。接受即可举办 30 分钟的“一起沐浴”活动；化学下降下降一级；接受或忽略后有 7 天的冷却时间。该询问独立于“sleep_together”。
- **股票、交易、迷路、习惯事件和“just_have_sex”**（#513，文档#514）
  - 新的短类型：“watching_stocks”（现代设置）、“trading”和“got_lost”，仅在旅行（包括“traveling_together”）正在进行时绘制。
  - 仅针对“酗酒”、“吸烟”或“吸毒”习惯为“真实”的角色绘制“饮酒”、“吸烟”和“吸烟大麻”，当放纵程度较高时，可能性是其三倍。
  - **行为更改：** 现在仅针对“sex_addict: true”角色绘制“having_sex”。新的 `just_have_sex` (rung ≥ 3) 是一般类型，任何一个都以 `is_virgin` 结尾。
  -“自慰”：仅限“sex_addict：true”角色，梯级≥3。
- **`outdoorsy`，`missed_ride`，以及结束事件的接受**（#516，文档#517）
  - 每种事件类型都发生在室外、中性或室内。角色键“outdoorsy”（“outdoor”/“neutral”/“indoor”，缺席时读取“neutral”）将她一侧的类型权衡三次，其他

<details><summary>查看原文</summary>

## Features

- **Eight short events, two persona keys and the `bathe_together` choice** (#511, docs #512)
  - New short kinds: `bird_encounter`, `ex_wants_back`, `want_to_quit_job`, `pondering_life`, `streaking` (intimacy rung ≥ 3 and romance-compatible, as `strip`), `want_to_see_sea`, `want_hot_spring`, `want_sauna`.
  - Persona key `hygienic` (boolean): `true` makes the bathing kinds three times as likely, `false` a third as likely.
  - Persona key `employed` (`free` / `part_time` / `full_time`, absent reads `part_time`): scales the work kinds ×⅓ / ×1 / ×3; a `free` persona never wants to quit her job.
  - **`bathe_together` life choice.** She asks the user to take a bath with her once the pair is romance-compatible, chemistry is at tier 2 (`hygienic: true`) or 3 (unset), and 3 of the newest 7 judged turns are warm. A `hygienic: false` persona never asks. Accepting places a 30-minute `bathing_together` event; declining drops chemistry one tier; a 7-day cooldown follows an accept or an ignore. The ask is independent of `sleep_together`.
- **Stocks, trading, getting lost, habit events and `just_have_sex`** (#513, docs #514)
  - New short kinds: `watching_stocks` (modern setting), `trading`, and `got_lost`, which is drawn only while a trip is under way, including `traveling_together`.
  - `drinking`, `smoking` and `smoking_weed` are drawn only for a persona whose `alcoholic`, `smoking` or `drug` habit is `true`, three times as likely when indulgence is high.
  - **Behaviour change:** `having_sex` is now drawn only for a `sex_addict: true` persona. The new `just_have_sex` (rung ≥ 3) is the general kind, and either one ends `is_virgin`.
  - `masturbating`: `sex_addict: true` personas only, rung ≥ 3.
- **`outdoorsy`, `missed_ride`, and an accept that ends the incident** (#516, docs #517)
  - Every incident kind is outdoor, neutral or indoor. Persona key `outdoorsy` (`outdoor` / `neutral` / `indoor`, absent reads `neutral`) weighs her side's kinds three times and the oth

</details>

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `6281495`

发布时间：2026-11-11（6 小时前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/62814950d30401ba5861beca67e6382b9fa112b6)

*（原文，翻译暂不可用）*

feat(switch): add reviewed whole-machine egress mode (WHOLE-EGRESS-20261111)

---

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.1`

发布时间：2026-11-11（4 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.1)

v1.3.1 → v1.5.1 更新日志

**新增**
· 神奇鱼塘全自动：新增「自动赚饲料」「自动投喂」，打开闲鱼自动完成鱼塘任务、领取奖励、投喂动物，饲料余额自动投完为止
· 赚游戏币任务：新增「赚闲鱼币提现 → 赚游戏币任务」，打开闲鱼自动完成签到、入口浏览与游戏任务并领取奖励
· 自动兑换：游戏积分攒满后自动兑换支付宝现金红包（每日一次，10 点后生效）
· 背包道具：新增至尊大转盘自动使用，逐张抽取奖励
· 任务页「去完成」类浏览任务自动真实完成，无需手动

**优化**
· 浏览、视频、搜索类任务完成效率与稳定性提升
· 全部账号侧数据改为运行时动态获取，多用户使用更安全

**修复**
· 兑换商店页偶发卡死无响应
· 部分奖励显示成功但实际未到账
· 7 天圈数挑战奖励漏领
· 每日任务次数限制与设计不符

---

安装说明：覆盖安装即可，配置保留。装完请在 LSPosed 里启用新版模块，再重新打开闲鱼。

---

### [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) `📝 提交` `438a8d3`

发布时间：2026-11-11（1 小时前）｜ [查看提交](https://github.com/Cyrene963/hermes-patches/commit/438a8d329c376b100d2f8c11e21e0c92b045f7b9)

*（原文，翻译暂不可用）*

ci: restore

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-11（4 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `🧪 测试版` `v1.6.7-beta1`

发布时间：2026-11-11（1 小时前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.7-beta1)

## 简体中文

本测试版基于 1.6.6，新增 MIUI 和澎湃 OS 私有操作支持、权限修改标记和应用内通知，并修复权限写入及后端连接问题。可从 1.6.6 直接覆盖安装升级。

### 新增与改进

- 支持读取和修改 MIUI、澎湃 OS 的私有操作（#10）。应用详情页显示设备上报的私有操作及对应中文名称，其中支持安全中心询问弹窗的四项操作可设为“询问”。
- 新增权限修改标记（#26）。AppOpsNext 在本机记录成功的权限修改，保存首次修改前的模式、修改后的模式及修改时间。
  - 权限仍保持 AppOpsNext 设置的模式时，详情页显示“经 AppOpsNext 修改”。
  - 当前设置与记录不一致时，显示 AppOpsNext 上次设置的模式，并提供“恢复此前设置”和“保留当前设置”选项。
  - 排序菜单新增“经 AppOpsNext 修改”，仅显示有修改记录的应用，并按最近修改时间排序。在单项权限页面中，仅显示该权限有修改记录的应用。
  - 此版本安装前的修改不在记录范围内。应用卸载或重新安装后，原有记录不再适用。修改记录不包含在备份中。
- 新增应用内通知。“应用”页顶栏的铃铛显示待处理数量。通知页集中列出与 AppOpsNext 上次设置不一致的权限，支持逐项恢复、全部恢复或保留当前设置，同时显示最近的新装应用规则结果和设置守护记录。
  - AppOpsNext 启动、返回前台或修改记录变化时，会检查记录中涉及的应用和权限。应用未运行时不执行检查。
- 修改其他用户空间中的权限时，如果因缺少运行时权限而无法设为“允许”或“仅前台”，会提示先授予系统权限。
- 返回 AppOpsNext 时，页面直接刷新内容，不再重新显示加载状态。切换页面或旋转屏幕后，保留列表位置、搜索内容和已打开的对话框。
- 优化批量修改和列表排序：批量修改的记录合并保存，应用列表排序改为在后台线程执行。
- 完善写入失败的诊断日志，记录失败阶段、作用域及读取到的权限模式。

### 修复

- 修复部分应用需要多次操作才能设为“忽略”的问题。系统拒绝包级写入后，可能保留一条与默认值相同的记录，此前会将其误判为恢复失败。
- 修复单次读取失败后，后续读取持续使用较慢命令行方式的问题。此前，读取仅安装在其他用户空间中的应用，或套用包含本机不支持操作的模板时，可能触发此问题。
- 修复后端拒绝请求后连接断开的问题。导入备份时，自动丢弃名称不合法的模板规则和守护规则。
- 修复实时设置守护在部分操作注册失败后不再重试的问题。
- 修复 UserService 后端连接超时后，后台任务无法重新连接的问题。
- 修复同一应用的图标在部分页面显示模糊的问题。

<details><summary>查看原文</summary>

## English

This beta builds on 1.6.6. It adds support for MIUI and HyperOS private operations, permission change marks and in-app notifications. It also fixes permission write and backend connection problems. You can install it over 1.6.6.

### New and improved

- Added support for MIUI and HyperOS private operations (#10). The app detail page lists the private operations that the device reports, with a label for each. You can select the Ask mode for the four operations that the security center asks about.
- Added permission change marks (#26). AppOpsNext keeps a local record of each permission change that it wrote and verified. The record holds the mode before the first change, the mode after the change and the time.
  - On the app detail page, a permission that still has the mode AppOpsNext set shows Changed by AppOpsNext.
  - When the current setting is different from the record, the page shows the mode that AppOpsNext last set. It offers Restore previous setting and Keep current setting.
  - The sort menu has a new entry, Changed by AppOpsNext. It lists only the apps that AppOpsNext changed, with the latest change first. On a permission page, it keeps only the apps changed for that permission.
  - Changes made before this version have no record. After an app is removed or installed again, its records no longer apply. Backups do not include the records.
- Added in-app notifications. The bell on the top bar of the Apps page shows the number of items to handle. The Notifications page lists the permissions whose current setting is different from the one AppOpsNext last set. You can restore one item or all items, or keep the current setting. The page also shows the recent new app rule results and Setting guard events.
  - AppOpsNext compares the settings when it opens, when it returns to the foreground and when the records change. It reads only the apps and permissions in the records. It does not compare while it is closed.
- In another user, AppOpsNext shows the Gr

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-11（5 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) `✅ 正式版` `v2.3.7`

发布时间：2026-11-11（5 小时前）｜ [查看 Release](https://github.com/x554960766/wechat-mp-tools/releases/tag/v2.3.7)

Release v2.3.7: 同步 weread_web 二级内存防抖缓存、短链解析增强与长轮询自愈

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.3-beta.4`

发布时间：2026-11-11（3 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.3-beta.4)

## 有所闻 NewsNook v1.9.3-beta.4

### 订阅与信源盯梢
- 新增本地优先的信源盯梢：无需云端账号即可关注源、后台检查更新。
- Android 后台 RSS 检查（Job + Alarm），支持最短约 5 分钟间隔。
- 有更新时推送通知，并提供全局未读收件入口。
- 盯梢更新流复用首页信息流组件，封面与编辑式占位与主列表对齐。

### 其它
- 补充盯梢调度、通知与封面一致性相关测试与说明文档。
- 版本号 1.9.3-beta.4

**完整变更记录**：https://github.com/t59688/newsnook/compare/v1.9.3-beta.3...v1.9.3-beta.4

* feat: backendless watched sources with Android background checks

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `d3c0778`

发布时间：2026-11-11（12 分钟前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/d3c0778adf293f1dbba473cf9a81b68d748f2754)

*（原文，翻译暂不可用）*

添加 Mole 和 Pake 的桌面 App (#1785)

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.21`

发布时间：2026-11-11（43 分钟前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.21)

# Studio v0.8.21

日期：2026-11-11

1. BOT 协作完成、手动停止或失败后，在发起聊天中保留记录卡片，点击即可查看各 BOT 的原始可见回复；桌面卡片与聊天左对齐，手机布局自适应 (#3746)
2. 消息与协作卡片随会话一并恢复，支持统一分页和更早的协作记录；详情按实际执行轮次读取，仅显示当前账号、当前发起会话有权查看的内容，并遵循清空与删除历史的边界 (#3746)
3. 阅读旧历史时，切换 BOT、重新连接和后台刷新保留阅读窗口；新回复与卡片更新合并，回到底部时重新加载最新内容，并限制历史缓存大小 (#3746)
4. 将任务列表移入设置的“任务”标签页，保留原有任务操作和“协作”标签页，移除聊天顶部对应入口 (#3746)
5. 为新版 App 提供可选的统一时间线及配套缓存协议，未启用的客户端继续使用原有消息分页；App 端配套更新单独发布 (#3746)
6. 修复 OpenAI 兼容语音转写服务成功返回空文本或纯空白时误报 502 的问题，现按空转写成功返回；缺失或非法文本、上游 HTTP 错误和连接失败仍正常报错 (#3753)

涉及 PR：#3746、#3753；发版准备：#3767。

---

### [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) `✅ 正式版` `v1.19.34`

发布时间：2026-11-11（25 分钟前）｜ [查看 Release](https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.34)

* 2d1a22e3 壮举：支持多用户使用 Shadowsocks 监听器 (#3383) by @Romanov Caesar
* f1f640b1 feat：添加 Snell 版本 6 支持（出站 + 入站）(#3410) by @YONG
* ff179c43 feat：将 ss 密码生成功能添加到命令行工具 (#3372) by @Zephyruso

## 错误与修复
* 478af2a5 修复：tun 的自动路由规则，作者：@wwqgtxx
* 5b79f3c3 修复：tfo-go 无法在 go1.26.9+ 和 go1.27.2+ 上运行，作者：@wwqgtxx
* 6780eeeb 修复：防止 SOCKS 域长度算术溢出（#3359），作者：@SaladDay
* 69c16319 修复：保留 @Gtio 随 HTTP 代理的 CONNECT 响应到达的字节 (#3382)
* 9002a4fe 修复：easytier 排出未使用的主机数据包以防止数据平面停顿 (#3400) by @Chikage0o0
* b6a15182 修复：@wwqgtxx 的 PROCESS_MEMORY_COUNTERS 的 i386 结构定义
* c3bdf779 修复：跳过 DecryptBytes 中的空年龄密钥 (#3450) by @Sloan Gray
* ca8d7c41 修复：@wwqgtxx 底层连接写入错误时 ssh 客户端不会关闭
* de439c88 修复：在 @wwqgtxx 读取上游之前耗尽缓存数据
* e9b9a1a8 修复：使用 v2ray-http-upgrade (#3415) 将 httpupgrade 共享链接转换为 ws，作者：@Aleksey Fedorov

## 维护
* 0455d0d2 杂务：通过@MiaM1ku 修改嵌入式 easytier-go 核心，以保持客户内存远离 Go 堆（#3454）
* 91e85eeb 杂务：允许 mieru 入站主动关闭空闲 TCP 连接 (#3354) by @enfein
* 94666818 琐事：@wwqgtxx 的代码清理
* f7ec2b9a 杂务：由 @wwqgtxx 将 utls 更新为基于 go1.26

<details><summary>查看原文</summary>

* 2d1a22e3 feat: support multiple users for shadowsocks listener (#3383) by @Romanov Caesar
* f1f640b1 feat: add Snell version 6 support (outbound + inbound) (#3410) by @YONG
* ff179c43 feat: add ss-password generation functionality to the command line tool (#3372) by @Zephyruso

## BUG & Fix
* 478af2a5 fix: auto route rules for tun by @wwqgtxx
* 5b79f3c3 fix: tfo-go not working on go1.26.9+ and go1.27.2+ by @wwqgtxx
* 6780eeeb fix: prevent SOCKS domain length arithmetic overflow (#3359) by @SaladDay
* 69c16319 fix: keep bytes that arrive with the HTTP proxy's CONNECT response (#3382) by @Gtio
* 9002a4fe fix: easytier drain unused host packets to prevent data-plane stalls (#3400) by @Chikage0o0
* b6a15182 fix: i386 struct define of PROCESS_MEMORY_COUNTERS by @wwqgtxx
* c3bdf779 fix: skip empty age secret key in DecryptBytes (#3450) by @Sloan Gray
* ca8d7c41 fix: ssh clients do not close when underlying connection writing errors by @wwqgtxx
* de439c88 fix: drain cached data before reading upstream by @wwqgtxx
* e9b9a1a8 fix: convert httpupgrade share links to ws with v2ray-http-upgrade (#3415) by @Aleksey Fedorov

## Maintenance
* 0455d0d2 chore: bump embedded easytier-go core to keep guest memory off the Go heap (#3454) by @MiaM1ku
* 91e85eeb chore: allow mieru inbound to actively close idle TCP connection (#3354) by @enfein
* 94666818 chore: code cleanup by @wwqgtxx
* f7ec2b9a chore: update utls to go1.26-based by @wwqgtxx

</details>

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `9496389`

发布时间：2026-11-11（1 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/94963893537edea3ec44cd72befbff1489b07258)

*（原文，翻译暂不可用）*

20261111

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.11-8624.e58c57e`

发布时间：2026-11-11（3 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.11-8624.e58c57e)

源提交：e58c57ee228da65ec182cb47719d4506496a0edd

<details><summary>查看原文</summary>

Source commit: e58c57ee228da65ec182cb47719d4506496a0edd

</details>

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-11 | 12 分钟前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 25 分钟前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.5` | 正式版 | 2026-11-11 | 30 分钟前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.21` | 正式版 | 2026-11-11 | 43 分钟前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-11 | 1 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-11 | 1 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7-beta1` | 测试版 | 2026-11-11 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-11 | 1 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.4` | 测试版 | 2026-11-11 | 3 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.11-8624.e58c57e` | 正式版 | 2026-11-11 | 3 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-11 | 4 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.1` | 正式版 | 2026-11-11 | 4 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-11 | 4 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-11 | 5 小时前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 5 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-11 | 6 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-11 | 7 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-10 | 8 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611102234` | 正式版 | 2026-11-10 | 8 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-10 | 11 小时前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 14 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 15 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3131` | 测试版 | 2026-11-10 | 15 小时前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.1` | 正式版 | 2026-11-10 | 15 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.9.0` | 正式版 | 2026-11-10 | 17 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 18 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 18 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.0-released` | 正式版 | 2026-11-10 | 19 小时前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 20 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 20 小时前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 20 小时前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 22 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-10 | 22 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 23 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 1 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.1.3` | 正式版 | 2026-11-10 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-09_22-34` | 正式版 | 2026-11-09 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.8.2` | 正式版 | 2026-11-09 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.11` | 正式版 | 2026-11-09 | 1 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.1` | 正式版 | 2026-11-09 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.6.0` | 正式版 | 2026-11-09 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 1 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 2 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-979e175` | 测试版 | 2026-11-08 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-08 | 2 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.326` | 正式版 | 2026-11-08 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-08 | 2 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 2 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2-alpha.1` | 测试版 | 2026-11-08 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-08 | 2 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 2 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-08 | 2 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `16-1.16` | 正式版 | 2026-11-08 | 3 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 3 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 3 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 3 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.16` | 正式版 | 2026-11-07 | 3 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 3 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 3 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `74-12.41.0-prod.01` | 正式版 | 2026-11-07 | 3 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v42` | 正式版 | 2026-11-07 | 4 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 4 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 4 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 4 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8-pre1` | 测试版 | 2026-11-06 | 4 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 4 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-06 | 4 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 4 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 5 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0` | 正式版 | 2026-11-06 | 5 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 5 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.1` | 测试版 | 2026-11-06 | 5 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.8` | 正式版 | 2026-11-05 | 5 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 5 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 6 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 6 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 6 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 6 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 7 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 7 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 7 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 7 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 7 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 7 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 8 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 8 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 8 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 8 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 9 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 9 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 9 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 9 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 9 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 10 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 10 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 10 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 11 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 12 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 12 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 14 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 14 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 14 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 15 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 15 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 16 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 16 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 17 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 18 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 18 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 19 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 21 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 24 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 26 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 26 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 27 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 27 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 28 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 1 个月前 |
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
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 2 个月前 |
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