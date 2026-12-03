# ⭐ Star 动态看板

> 生成时间：2026-12-03 15:29:09 UTC ｜ 共 229 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（35）

### [baocode-dev/baocode](https://github.com/baocode-dev/baocode) `✅ 正式版` `v2.0.13`

发布时间：2026-12-02（1 天前）｜ [查看 Release](https://github.com/baocode-dev/baocode/releases/tag/v2.0.13)

此版本在作曲家上方引入了一个停靠的实时计划栏、带有每次对话折叠内存的统一停靠面板几何形状、始终接受文件更改、SSH CLI 项目重新打开以及一轮 Windows、编辑器、Git 和聊天可靠性修复。

新
- 实时计划和待办事项卡：将代理的实时计划停靠在作曲家上，作为带有旋转环、步骤完成动画和明显的跳过/失败状态的紧凑进度条；将聊天流中最新的待办事项呈现为扩展卡，将较早的待办事项呈现为紧凑的里程碑。
- 作曲家码头和会话内存：统一作曲家上方的状态栏（32px 胶囊）和交互式面板（44px 圆形卡片），并在切换聊天时在内存中保留每个对话的面板展开/折叠状态和交互草稿。
- 文件更改和 CLI：添加右键菜单和始终接受文件更改设置，并支持从 CLI 重新打开保存的 SSH 项目。
- 反重力 SSH：在 SSH 帐户切换上显示带有徽标的屏蔽帐户切换分隔线，并为 SSH 会话同步 ~/.gemini OAuth 文件令牌。

改进
- 聊天和上游：将内核切换通知重新设计为紧凑的单色内联药丸，将后台任务延续折叠为单个回复，并在特色上游中列出子 API。

固定
- Windows 和编辑器：清除陈旧的 Win32 修改器状态和 IME 组合故障，捕捉编辑器和聊天行高度以及滚动偏移到设备像素，保存文件时保留显式行结束更改，并规范 LSP 文本编辑中的行结束。
- 聊天、侧边栏和稳定性：修复了可能导致主题切换时窗口变灰的重复使用行键，在删除最后一个对话后将项目保留在侧边栏中，从引用块复制原始内部 Markdown，允许来自操作系统临时目录的内联 Markdown 图像，保留 [1m] Claude 代码模型和上下文，并在加载早期的 BaoLink 消息时防止旋转循环。
- Git 和远程 SSH：禁用 d 的 Git 自动获取

<details><summary>查看原文</summary>

This release introduces a docked live plan bar above the composer, unified dock panel geometry with per-conversation fold memory, always-accept file changes, SSH CLI project reopening, and a round of Windows, editor, Git, and chat reliability fixes.

New
- Live plan & todo cards: docks the agent's live plan over the composer as a compact progress bar with a spinning ring, step completion animations, and distinct skipped/failed states; renders the latest todo in the chat stream as an expanded card and earlier ones as compact milestones.
- Composer dock & session memory: unifies status bars (32px capsules) and interactive panels (44px rounded cards) above the composer, and preserves each conversation's panel expand/collapse state and interaction drafts in memory when switching chats.
- File changes & CLI: adds a right-click menu and an always-accept setting for file changes, and supports reopening saved SSH projects from the CLI.
- Antigravity SSH: shows a masked account-switch divider with logo on SSH account switches and syncs ~/.gemini OAuth file tokens for SSH sessions.

Improved
- Chat & Upstreams: restyles the kernel switch notice as a compact monochrome inline pill, folds background task continuation turns into a single reply, and lists SubAPIs among featured upstreams.

Fixed
- Windows & Editor: clears stale Win32 modifier state and IME composing glitches, snaps editor and chat line heights and scroll offsets to device pixels, preserves explicit line-ending changes when saving files, and normalizes line endings in LSP text edits.
- Chat, Sidebar & Stability: fixes duplicate usage row keys that could grey out the window on theme switch, keeps projects in the sidebar after deleting their last conversation, copies raw inner markdown from quote blocks, allows inline markdown images from OS temp directories, preserves [1m] Claude Code models and context, and prevents a spin loop when loading earlier BaoLink messages.
- Git & Remote SSH: disables Git auto-fetch by d

</details>

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `2bf4e2d`

发布时间：2026-12-03（6 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/2bf4e2d7d261bfd10aa52a577920e017de73699c)

*（原文，翻译暂不可用）*

Update Domestic & Domestic CDN Hosts

---

### [DevriesL/wish](https://github.com/DevriesL/wish) `📝 提交` `91360b6`

发布时间：2026-12-03（5 小时前）｜ [查看提交](https://github.com/DevriesL/wish/commit/91360b6bcfb966d2fa0abbe21fbd1c8290cc526c)

*（原文，翻译暂不可用）*

Fix the first batch of reported issues

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `8bbbb83`

发布时间：2026-12-03（8 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/8bbbb834fbc105010f80ab5b8c5a348d4452a5c4)

*（原文，翻译暂不可用）*

Upgrade preview SVGs with iOS squircles, Tsukushi+GoogleSans font, and updated icons

---

### [StevenBlack/hosts](https://github.com/StevenBlack/hosts) `✅ 正式版` `3.16.135`

发布时间：2026-12-03（13 小时前）｜ [查看 Release](https://github.com/StevenBlack/hosts/releases/tag/3.16.135)

* 来自 personwhocares.org 和 KADhosts 的更新。 (c9d732b45)
* 合并来自 StevenBlack/dependabot/github_actions/github-actions-37e494ce1d 的拉取请求 #3313 (d0cf92594)
* 合并来自 StevenBlack/dependabot/npm_and_yarn/release-it-tw-21.1.3 (c38c672ae) 的拉取请求 #3312
* 通过 4 项更新更新 github-actions 组 (b56813f8d)
* 将发布要求从 ^21.1.1 更新为 ^21.1.3 (0b17f7c54)

<details><summary>查看原文</summary>

* Updates from someonewhocares.org and KADhosts. (c9d732b45)
* Merge pull request #3313 from StevenBlack/dependabot/github_actions/github-actions-37e494ce1d (d0cf92594)
* Merge pull request #3312 from StevenBlack/dependabot/npm_and_yarn/release-it-tw-21.1.3 (c38c672ae)
* Bump the github-actions group with 4 updates (b56813f8d)
* Update release-it requirement from ^21.1.1 to ^21.1.3 (0b17f7c54)

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.36`

发布时间：2026-12-03（10 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.36)

预构建的无可挑剔的引擎二进制文件（engine-v0.1.36）。启动器、npm shim 和完美安装会在第一次运行时下载它们。文档：https://impeccable.style

<details><summary>查看原文</summary>

Prebuilt impeccable engine binaries (engine-v0.1.36). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `b86cd84`

发布时间：2026-12-03（11 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/b86cd84256ad8453ea62e6eee2e292930ea4dae8)

同步引擎

---

### [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) `✅ 正式版` `v2.0.9`

发布时间：2026-12-03（42 分钟前）｜ [查看 Release](https://github.com/Hannah2227/douyin-favorite-MyLike/releases/tag/v2.0.9)

### 下载

- Windows 下载 `MyLike-2.0.9-win-x64-setup.exe`，安装会覆盖旧版，原数据目录自动沿用。
- macOS 用户可前往社区版本。
- iOS / Android 前往移动端项目。注意：移动端仅为播放器，需要从桌面端导入列表

有问题请务必反馈或者抖音私信我

---

### [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) `✅ 正式版` `125-1.2.5`

发布时间：2026-12-03（7 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/love.nairain.hook/releases/tag/125-1.2.5)

## Rain v1.2.5 - 2026-12-03

> [!IMPORTANT]
>从这个版本开始安装包仅提供 `arm64-v8a` 原生库。 
>

### 新增

- **萌娘百科**：新增国内版 `3.9.55` 和 Google Play 版 `3.9.51` 去广告适配，拦截开屏、插屏和横幅等广告。
- **外观设置**：悬浮底栏可在「主题风格」中选择「无」、Miuix 或「液态玻璃」。液态玻璃需要 Android 13 +，旧版本回退到 Miuix 样式。

### 优化

- **管理器**：调整模块状态卡的显示文字，统一玻璃顶栏，微调悬浮底栏尺寸，「应用」页支持按应用名或包名实时搜索。
- **酷安**：优化帖子和回复赞助卡片的识别与绑定，减少滚动时的反射开销。

### 修复

- **管理器**：修复 LSPosed 重新连接时旧连接回调可能导致连接状态异常的问题，并改善切换调试日志设置时的卡顿。
- **管理器**：修复快速连点导航入口时会导致崩溃的问题。
- **管理器**：已卸载但仍在 LSPosed 作用域内的应用会继续显示，方便撤销作用域。
- **宿主弹窗**：修复覆盖安装后，部分宿主进程无法读取模块资源、导致弹窗加载失败的问题。

---

### [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) `📝 提交` `ab13f58`

发布时间：2026-12-03（5 小时前）｜ [查看提交](https://github.com/jhihhe/Doula-Douyin-LSPosed/commit/ab13f58a581fda45c931534c7bf47754a73c08b8)

*（原文，翻译暂不可用）*

Publish Doula 2.2 release notes and downloads

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.19.0`

发布时间：2026-12-03（2 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.19.0)

### 安全

- Postgres 更喜欢为每个支持混合后量子密钥交换 (X25519MLKEM768) 的客户端，并且经典客户端仍然可以连接。使用“harden-host.sh”设置的主机的年龄为 1.3.2，可以将备份加密为后量子密钥。查看备份。
- 将“ws”、“minimatch”和“tar”更新为修复其已发布建议的版本。

### 添加

- 将机器人的网站登录信息保存在您自己的密码管理器中，而不是保管库中。配对一个在它旁边运行的小型网关，登录机器人会在正确的站点上填充这些登录信息，而无需密码到达模型。除非操作员设置“RAKAZO_CREDENTIAL_PROVIDER_ORIGINS”，否则关闭。请参阅外部凭据。
- 询问机器人您今天在配对的 Android 手机上的应用程序上花费了多少时间。在 Android 应用程序设置的“此手机”下启用“让机器人读取应用程序使用情况”。
- 机器人可以制作自己的个人资料图片。 “自定义”机器人样式会打开一个头像设计机器人，为您的所有机器人制作匹配集，而机器人头像工作室中的“生成”则提供了四个选项。
- 自托管服务器可以通过设置“WEB_PROVIDER”使用 Brave、Exa、Octen 或他们自己的 SearXNG 实例进行机器人的网络搜索。 DuckDuckGo 保持默认状态。请参阅集成。
- 操作员可以使用“admin.js computer delete <computer-id> --confirm”删除机器人不使用的云计算机。如果没有“--confirm”，它会显示要删除的内容。
- 自托管服务器可以通过“RAKAZO_BOT_MEMORY_MAX_KB”（未设置时为 4 KB）来提高机器人在内存中保留的数量。
- 在有人在未连接模型的情况下开始自有密钥计划的第二天，他们将获得一次性模型积分，以便他们可以先尝试他们的机器人。
- 当服务器落后最新版本两周或更长时间时，管理页面会发出警告，并提供升级指南的链接。
- 自托管诊断报告按故障类型显示作业队列运行状况和最后一天的失败运行。
- 聊天接受“.log”文件作为附件。

### 已更改

- 机器人在说任务完成之前打开他们发送或制作的文件

<details><summary>查看原文</summary>

### Security

- Postgres prefers the hybrid post-quantum key exchange (X25519MLKEM768) for every client that supports it, and classical clients still connect. Hosts set up with `harden-host.sh` get age 1.3.2, which can encrypt backups to post-quantum keys. See backups.
- Updated `ws`, `minimatch` and `tar` to releases that fix their published advisories.

### Added

- Keep a bot's website logins in your own password manager instead of the Vault. Pair a small gateway running next to it, and a login bot fills those logins on the right site without the password reaching the model. Off unless the operator sets `RAKAZO_CREDENTIAL_PROVIDER_ORIGINS`. See external credentials.
- Ask a bot how much time you spent in an app today on a paired Android phone. Turn on "Let bots read app usage" under "This phone" in the Android app's settings.
- Bots can make their own profile pictures. The "Custom" bot style opens an Avatar designer bot that makes a matching set for all your bots, and "Generate" in a bot's avatar studio offers four options of itself.
- Self-hosted servers can use Brave, Exa, Octen or their own SearXNG instance for bots' web search by setting `WEB_PROVIDER`. DuckDuckGo stays the default. See integrations.
- Operators can delete a cloud computer no bot uses with `admin.js computer delete <computer-id> --confirm`. Without `--confirm` it shows what it would delete.
- Self-hosted servers can raise how much a bot keeps in its memory with `RAKAZO_BOT_MEMORY_MAX_KB` (4 KB when unset).
- A day after someone starts an own-key plan without connecting a model, they get a one-time model credit so they can try their bots first.
- The admin page warns when the server is two weeks or more behind the newest release, with a link to the upgrade guide.
- The self-host diagnostics report shows job queue health and the last day's failed runs by kind of failure.
- Chat accepts `.log` files as attachments.

### Changed

- Bots open the files they send or make before saying a task is don

</details>

---

### [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) `✅ 正式版` `v3.0.1`

发布时间：2026-12-02（20 小时前）｜ [查看 Release](https://github.com/soranerai/vpnhide_next/releases/tag/v3.0.1)

### 已修复
- 防止重复的 SUSFS 路径注册耗尽规则限制并在长时间使用 VPN 后降低系统速度。通过 https://github.com/reF1nd

<details><summary>查看原文</summary>

### Fixed
- Prevent repeated SUSFS path registrations from exhausting the rule limit and slowing down the system after prolonged VPN use. By https://github.com/reF1nd

</details>

---

### [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) `📝 提交` `33fba81`

发布时间：2026-12-03（8 小时前）｜ [查看提交](https://github.com/Claude-Guardian/Claude-Guardian/commit/33fba8116784f8efe555904de9ca520b7aadf74e)

*（原文，翻译暂不可用）*

docs(skill-update): add fallback and rollback rules for update failures

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `81-12.48.1-prod.01`

发布时间：2026-12-03（9 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/81-12.48.1-prod.01)

*（原文，翻译暂不可用）*

- 适配 X 12.48.1-prod.01。<br>
  Supports X 12.48.1-prod.01.
- 修复 X 版本识别完成后自动翻译停止的问题。<br>
  Fix automatic translation stopping once the X version is resolved.

你的 Star 是我持续适配和更新 XTQ 的最大动力。每一颗 Star 都是对我的鼓励！<br>
Your Star is my biggest motivation to keep XTQ compatible and up to date. Every Star is meaningful encouragement!

https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) `✅ 正式版` `v1.4.6`

发布时间：2026-12-02（20 小时前）｜ [查看 Release](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.6)

# 开放健身房 1.4.6

圣诞节的那个。 openGym 会提供一份降临节日历，每周六都会有一份礼物，你可以像雪球一样摇晃雪花，而且该应用程序现在会告诉你更新后有什么新内容。 Under the tinsel: about 150 fixes and ideas from you, a lot of them for the watches.

## 亮点

- **降临节日历。** 从 12 月 1 日开始，每天一扇门，每周六一份礼物：5 日 openGym 的小妹妹 openNutrition 向您问好，12 日出现 2026 年圣诞节应用程序图标（仅适用于打开那扇门的人，并保留自己的门），19 日为您的连胜带来节日火焰，24 日表示感谢。错过了一天吗？门在等你。
- **Shake for snow.** In December, shake your phone and the snow goes wild like a snow globe, then drifts back down. Switch in Settings → Seasonal themes, and nothing moves with reduced motion.
- **新功能。** 更新后，应用程序会显示一次最重要的更改（设置→关于再次显示它们），并且 APK 会告诉您何时有新版本发布。
- **Dumbbells you own.** A workout opens on the bells your gym really has, so no more 30 kg when your rack stops at 28.
- **Type out a past workout.** Log it the way it sits in your notes, one exercise per line (idea from #1541, thanks @mtahle).
- **Your own warm-up ramp.** Set it once in Settings → Workout and every automatic warm-up follows it.
- **手表，一大轮。** 开始前的每日签到、锻炼总结奖牌、文件夹下的例行程序、连接标志、手腕上的最后三秒休息时间，以及针对 Apple Watch、Wear OS 和 Garmin 的许多修复（再次感谢 @cubetes，其中大部分内容）。
- **主页和统计数据由您安排。** 拿着一张卡片并拖动它，隐藏您不需要的内容，一天的两次锻炼都会显示。
- **New here?** The first workout asks which layout you like, and the language sits right on the first screen.
- **Stats that mean what they say.** Effort from your real ratings, strength levels at the day's body weight, one-sided sets

<details><summary>查看原文</summary>

# openGym 1.4.6

The Christmas one. openGym gets an advent calendar with a present every Saturday, snow you can shake like a snow globe, and the app now tells you what's new after an update. Under the tinsel: about 150 fixes and ideas from you, a lot of them for the watches.

## Highlights

- **Advent calendar.** From 1 December a door a day, and a present every Saturday: on the 5th openGym's little sister openNutrition says hello, on the 12th the Christmas 2026 app icon (only for whoever opens that door, and theirs to keep), on the 19th a festive flame for your streak, and on the 24th a thank-you. Missed a day? The door waits for you.
- **Shake for snow.** In December, shake your phone and the snow goes wild like a snow globe, then drifts back down. Switch in Settings → Seasonal themes, and nothing moves with reduced motion.
- **What's new.** After an update the app shows the top changes once (Settings → About has them again), and the APK tells you when a newer version is out.
- **Dumbbells you own.** A workout opens on the bells your gym really has, so no more 30 kg when your rack stops at 28.
- **Type out a past workout.** Log it the way it sits in your notes, one exercise per line (idea from #1541, thanks @mtahle).
- **Your own warm-up ramp.** Set it once in Settings → Workout and every automatic warm-up follows it.
- **The watches, a big round.** A daily check-in before you start, a medal for your workout summary, routines under their folders, a connection sign, the last three seconds of rest on your wrist, and many fixes for Apple Watch, Wear OS and Garmin (thanks @cubetes, again, for most of it).
- **Home and Stats are yours to arrange.** Hold a card and drag it, hide what you don't need, and two workouts on one day both show.
- **New here?** The first workout asks which layout you like, and the language sits right on the first screen.
- **Stats that mean what they say.** Effort from your real ratings, strength levels at the day's body weight, one-sided sets

</details>

---

### [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) `✅ 正式版` `v4.30.3`

发布时间：2026-12-03（50 分钟前）｜ [查看 Release](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.3)

## [4.30.3] - 2026-12-03

v4.30.0 中包含大量更新。如果你正在从 v4.30.0 之前的版本升级，建议先查看 v4.30.0 更新日志。

v4.30.0 introduced many updates. If you are upgrading from an earlier version, we recommend reading the v4.30.0 release notes first.

## v4.30.2 → v4.30.3

### 升级说明

- 模型参数入口由「模型配置 → 自定义请求体参数 → 修改」移至「模型配置 → 高级设置」；「思考强度」直接显示在模型配置主区域。(#11187)
- Gemini 提供商级别的「思考级别」移至各模型的「思考强度」。如果之前配置过该选项，请在相应模型中重新设置；未设置时使用模型默认值。(#11187)
- OpenAI Responses 模型的自定义请求参数若使用 `max_tokens`，请改为 `max_output_tokens`。NVIDIA 托管的 MiniMax M3 不再自动补充 `max_tokens`，如有需要请手动设置。(#11187)

### 改进

- 简化模型配置面板，可直接编辑思考强度、生成参数、上下文限制与自定义请求参数；优化移动端布局和配置项校验，保存时省略空的可选参数。(#11187)
- 新增中英文升级指南；CLI 启动的实例在 WebUI 更新时显示对应的包管理器升级命令与指南链接。(#11625, #11621)
- 完善插件视图文档，说明侧边栏标题的配置与显示方式。(#11623)

### 修复

- 修复 v4.30.0, v4.30.2 下启动桌面端时偶现的 “AstrBot 启动失败” 的问题。
- 修复 QQ 官方机器人发送 `At(qq="all")` 时被静默丢弃的问题，支持群聊和频道中的 `@全体成员`，私聊不输出该标记。(#11387)
- 修复插件配置尚未加载或加载失败时仍可保存的问题，避免发送空配置并触发不必要的插件重载。(#11593)
- 修复关闭电脑使用管理员限制后，普通成员可通过 `send_message_to_user` 向其他会话发送消息的问题；跨会话发送始终要求 AstrBot 管理员权限。(#11631)
- 修复插件平台适配器的 `logo_token` 出现在配置表单并被保存的问题，同时恢复其图标在统计、会话、追踪等页面的显示。(#11502)
- 完善 Anthropic API Key 校验与默认输出上限，修复 Gemini 请求参数兼容性，并保留配置的 MiniMax TTS 语速、音量和音调。(#11187)

### 维护

- 移除 EventBus 分发和生命周期启动测试中的时间依赖，提高测试稳定性。(#11627)

<details><summary>查看原文</summary>

## English

### Upgrade notes

- Move **Model configuration → Custom request body parameters → Modify** to **Model configuration → Advanced Settings**. **Reasoning Effort** now appears in the main model configuration area. (#11187)
- Move Gemini's provider-level **Thinking Level** to each model's **Reasoning Effort**. Reapply any previously configured value in the corresponding model; unset values use the model default. (#11187)
- If an OpenAI Responses model uses `max_tokens` in its custom request parameters, rename it to `max_output_tokens`. NVIDIA-hosted MiniMax M3 no longer receives an automatic `max_tokens` fallback; set it explicitly if needed. (#11187)

### Improvements

- Simplify model configuration with direct editing of reasoning effort, generation parameters, context limits, and custom request parameters. Improve mobile layouts and configuration validation, and omit empty optional parameters on save. (#11187)
- Add Chinese and English upgrade guides. For CLI-launched instances, show the appropriate package-manager upgrade command and guide link when an update is attempted in the WebUI. (#11625, #11621)
- Clarify how plugin view sidebar titles are configured and displayed. (#11623)

### Fixes

- Fix the intermittent “AstrBot failed to start” error when launching the desktop app in v4.30.0 and v4.30.2.
- Fix QQ Official silently discarding `At(qq="all")`. Support `@everyone` in groups and guild channels while omitting the marker in private messages. (#11387)
- Prevent saving plugin configuration before it loads or after a load failure, avoiding empty configuration submissions and unnecessary plugin reloads. (#11593)
- Always require AstrBot administrator privileges for cross-session `send_message_to_user` calls, even when the computer-use administrator restriction is disabled. (#11631)
- Keep plugin platform adapter `logo_token` values out of configuration forms and persisted settings, and restore adapter logos in statistics, conversations, traces, and oth

</details>

---

### [mason173/aira-browser](https://github.com/mason173/aira-browser) `✅ 正式版` `v4.9.11`

发布时间：2026-12-03（6 小时前）｜ [查看 Release](https://github.com/mason173/aira-browser/releases/tag/v4.9.11)

*（原文，翻译暂不可用）*

# Aira Community 4.9.11 (1000601)

这是 **Community 未签名 HAP**，包名 `org.aira.browser`。不是华为应用市场里的 Official 商店包（`com.aira.browser`）。

下载后需要你自己用 `org.aira.browser` 的 HarmonyOS 签名材料签名，再侧载安装。未签名包不能直接装到设备上。

## 安装

1. 用 DevEco Studio 打开本仓库的 `AiraBrowser/`，为 `org.aira.browser` 配置你自己的签名。
2. 对这个 HAP 签名（DevEco 或 HarmonyOS `hap-sign-tool`）。
3. 用 `hdc` 安装到已开启开发者调试的设备。

Community 默认没有官方云、华为账号、华为云空间和 IAP。本地浏览、WebDAV 和自建 Personal Server 可用。

## 产物

- 文件：`Aira-community-v4.9.11-1000601-default-unsigned.hap`
- 包名：`org.aira.browser`
- versionName：`4.9.11`
- versionCode：`1000601`
- SHA-256：`c6d7de3de1202c999e49ec6a6584b68e61d86e482c5cdb4fceff2fe833564429`

## 更新日志

### 4.9.11 (1000601)

2026-12-03

折叠屏切换时可以接着浏览，打开旧网站和路由器后台也更顺畅。

- 从外屏展开到内屏时，网页保持原来的阅读位置。
- 公网网站默认优先使用 HTTPS，局域网路由器按输入的协议打开。开启严格 HTTPS 模式后，回退到 HTTP 前会询问。
- 阻止外部应用跳转后，点击知乎等网站的链接会留在浏览器内。
- 在 Markdown 文档中可以离线查看 Mermaid 流程图等图表。

## Changelog

### 4.9.11 (1000601)

2026-12-03

Keep your place when unfolding your phone and reach older sites and router settings more reliably.

- Continue reading from the same position when switching from the cover screen to the inner screen.
- Public sites use HTTPS first. Local routers open with the protocol you enter. Turn on strict HTTPS mode to get a prompt before falling back to HTTP.
- When external apps are blocked, links to sites such as Zhihu open in the browser.
- View Mermaid diagrams offline in Markdown documents.

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-12-02（21 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `ios/v3.2.0-build.222`

发布时间：2026-12-03（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/ios/v3.2.0-build.222)

*（原文，翻译暂不可用）*

## 3.2.0 — iOS build 222

### Features

- Send content more easily with the redesigned Send To screen, including tap-to-send device tiles, multi-device selection, and clearer transfer progress in the app and on the Dynamic Island or Lock Screen. (#2652)
- Search history with horizontally scrolling filters for content type, date, source, and tags, and clear active filters directly from the results row. (#2651)

<details>
<summary>中文变更日志</summary>

### 新功能

- 全新「发送至」界面支持点击设备卡片直接发送、同时选择多个设备，并可在 App、灵动岛或锁定屏幕查看更清晰的传输进度。（#2652）
- 搜索历史记录时，筛选条件支持横向滚动，可按内容类型、日期、来源和标签筛选，并能直接在结果栏清除筛选条件。（#2651）

</details>

Changelog files · English · 中文

Source commit `136cc72c671cfe2077cc0fdb1e3962983e4db6b4`

`UniClipboard.ipa` is signed for App Store Connect distribution.

IPA SHA-256 `044d90122408f9b5533470660f0fa2a819ac9a6d5950e8049f6ab41fb105910f`

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `c112deb`

发布时间：2026-12-03（7 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/c112deb48df99603d58d601c15f82ebd3c6575b5)

perf: 合并重复逻辑，调整测试

---

### [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) `✅ 正式版` `3.0.6`

发布时间：2026-12-02（1 天前）｜ [查看 Release](https://github.com/Ajaxc/WeChatList/releases/tag/3.0.6)

"增加最新文章补采功能，可以一键补采排队中的号，并且采集已接入号的最新文章",
"增加多个公众号批量导出功能，支持同时导出多个公众号的文章",
"增加公众号登录状态显示，公众号前显示绿色表示已登录",
"导出速度配置中，增加慢速选项，慢速情况下不会影响系统性能和网速",
"优化常见问题中的描述和解决方案，更新使用说明"

---

### [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) `📝 提交` `dbf30e3`

发布时间：2026-12-03（5 小时前）｜ [查看提交](https://github.com/myikuns/jichangtz-tuijian/commit/dbf30e3fe7e5408954fbcda0f97872a63ee994fb)

*（原文，翻译暂不可用）*

Add files via upload

---

### [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) `✅ 正式版` `v1.2.1`

发布时间：2026-12-02（23 小时前）｜ [查看 Release](https://github.com/hicccc77/WeFlow/releases/tag/v1.2.1)

*（原文，翻译暂不可用）*

WeFlow Windows x64 v1.2.1

---

### [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) `🧪 测试版` `v0.2.33-beta.0`

发布时间：2026-12-03（3 小时前）｜ [查看 Release](https://github.com/Lingyan000/fluxdo/releases/tag/v0.2.33-beta.0)

## [0.2.33-beta.0] - 2026-12-03

###  新功能

- 支持在回复编辑器切换为链接话题回复并优化顶栏交互 by @Lingyan000

- 增强 OCR 段落选区、译图精准擦除、模型并行拉取与标点转换 by @Lingyan000

- 全面优化移动端富文本输入、模板往返、@ 提及与预览渲染体验 by @Lingyan000

###  修复

- 修复发版基线与增量检查误选同主版本预发布标签 by @Lingyan000

- 修复同话题楼层链接重复打开详情页 by @Lingyan000

- 修复 Windows WebView2 写入非 Secure Cookie 导致同步失败 by @Lingyan000

- 更新渲染子模块以修复选区拖动与滚动冲突 by @Lingyan000

- 修复慢拖控件时误触分页与返回 by @Lingyan000

- 修复手动打码画框触发全屏返回 by @Lingyan000

- 修复浏览器地址栏输入与搜索面板动效 by @Lingyan000

- 修复 connect 统计卡片冷启动并发请求触发连续 CF 挑战 by @Lingyan000

- 修复话题编辑器和回复弹框的安全区布局 by @Lingyan000

- 修复屏幕帧率设置重复显示 0 Hz by @Lingyan000

###  重构

- 使用原生 Scrollable 处理页面横向分页手势 by @Lingyan000

###  其他

- 发布 0.2.33-beta.0 by @Lingyan000

-  将我的页面入口更名为网页浏览和下载管理 by @Lingyan000

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `cd045e3`

发布时间：2026-12-03（1 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/cd045e3686762eb047d36f7cd4b394fa53be96ce)

更新 chinese-indie-dev skill：大批量运行节奏、深链/别名/合集规则、更新类 PR 作者核对、批量致谢脚本

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.36`

发布时间：2026-12-03（13 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.36)

- 新建或打开 BOT 对话时，可在附件按钮旁为这段对话选择执行智能体。它会接手新任务，并在任务启用验收时担任默认验收智能体。随时可切回「智能匹配」。 (#3955)
- 全局模式下，编程 Agent 单聊现在可以中途更换模型、恢复 Agent 默认模型，或调整模型支持的推理强度。下一条消息沿用原会话并应用新设置。插件 Agent 可按自身能力关闭这项功能。 (#3958)
- 恢复对话时，ZCode 会将模型和推理强度应用到当前会话。DSH 能识别旧会话保存的模型简称，Grok 会在下一轮使用新选择。 (#3958)
- 中英文项目首页更新了桌面端和手机端截图，新增 iOS、Android 下载入口，并说明如何通过局域网或云端扫码配对。 (#3956)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `0775c0a`

发布时间：2026-12-03（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/0775c0aa4a6283ba76b6b7385882c3562a41a805)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202612022237`

发布时间：2026-12-02（16 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202612022237)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `e8eae25`

发布时间：2026-12-02（1 天前）｜ [查看提交](https://github.com/adysec/tracker/commit/e8eae2564539ca6fa75a7570f8f108775d22b9a2)

*（原文，翻译暂不可用）*

20261202

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `71e1b74`

发布时间：2026-12-02（16 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/71e1b74deb6fbf3ed20cf8e37c39c3d90e2da24e)

*（原文，翻译暂不可用）*

Update 2026/12/03

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `8366f52`

发布时间：2026-12-03（15 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/8366f5260253da78a77fa83fe9b5f8e46bea8f78)

*（原文，翻译暂不可用）*

2026-12-03

---

### [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) `🧪 测试版` `autogpt-platform-beta-v0.12.2`

发布时间：2026-12-02（1 天前）｜ [查看 Release](https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.12.2)

*（原文，翻译暂不可用）*

##  What's New?

### New Features
- **#16861** - Otto drives the desktop browser through a fixed action set (by @kcze)
- **#17450** - Mobile chat actions, expert management, routine notices, native connects, settings and analytics (by @0ubbe)
- **#17641** - Choose where a chat runs from the composer (by @ntindle)
- **#17539** - Build the Local PC companion as a download that needs no Python (by @ntindle)
- **#17542** - Install the Local PC companion with one command (by @ntindle)
- **#17643** - Show the daemon's state on this computer, and allow it to be paused (by @ntindle)
- **#16363** - Post a daily alert listing API activity by accounts without a plan (by @Pwuts)
- **#17428** - Add Fireflies to the MCP catalog (by @ntindle)

### Enhancements
- **#15472** - Log OpenRouter generation provider and timing (by @ntindle)
- **#15536** - Add optional OpenRouter provider ordering for Claude (by @ntindle)
- **#15791** - Add opt-in Supabase session pooling (by @ntindle)

### UI/UX Improvements
- **#17386** - Move radius, shadow, layer and motion values into token files (token pipeline 1/13) (by @Abhi1992002)
- **#17387** - Fix colour leaks on roles, add a canary look and a checker for unattached styles (token pipeline 2/13) (by @Abhi1992002)
- **#17388** - Every shadow now comes from a named step in shape.css (token pipeline 3/13) (by @Abhi1992002)
- **#17389** - Named stacking layers and shell sizes now come from shape.css (token pipeline 4/13) (by @Abhi1992002)
- **#17390** - Pills read `--radius-pill`, circles keep `rounded-full` (token pipeline 5/13) (by @Abhi1992002)
- **#17391** - Framer Motion durations, easings and springs read the motion tokens (token pipeline 6/13) (by @Abhi1992002)
- **#17392** - `data-theme` is now the light/dark attribute, with a contrast test, ready for a second theme (token pipeline 7/13) (by @Abhi1992002)
- **#17393** - Text variants name a type role; weight, leading and the rest are props (token pipeline 8/13) (by @Ab

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.03.2-release`

发布时间：2026-12-03（4 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.03.2-release)

*（原文，翻译暂不可用）*

### 更新内容

- fix: 修正 FollowedFund 预加载关联名为 FundBasic (4539168)
- refactor: 继续拆分 data 根目录为 crawler/assistant/notify/sponsor 子包 (2365bf8)

**完整变更**: v2026.12.03.1-release...v2026.12.03.2-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.3-8811.gc2a37f8`

发布时间：2026-12-03（8 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.3-8811.gc2a37f8)

*（原文，翻译暂不可用）*

Source commit: c2a37f897abd122380cd5ccfc34a3be4e4ef1bf0

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `5adf118`

发布时间：2026-12-03（8 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/5adf1189309482b598c493143e9eabe7da3d510a)

*（原文，翻译暂不可用）*

Update all_in_one.sh

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 42 分钟前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 50 分钟前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `ios/v3.2.0-build.222` | 测试版 | 2026-12-03 | 1 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-03 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-03 | 2 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.19.0` | 正式版 | 2026-12-03 | 2 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.0` | 测试版 | 2026-12-03 | 3 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.03.2-release` | 正式版 | 2026-12-03 | 4 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-03 | 5 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 5 小时前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 5 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-03 | 6 小时前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 6 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 7 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.6` | 正式版 | 2026-12-03 | 7 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-03 | 7 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-03 | 8 小时前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-03 | 8 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-03 | 8 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.11.1` | 正式版 | 2026-12-03 | 8 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.3-8811.gc2a37f8` | 正式版 | 2026-12-03 | 8 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `81-12.48.1-prod.01` | 正式版 | 2026-12-03 | 9 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.64.0` | 正式版 | 2026-12-03 | 9 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.36` | 正式版 | 2026-12-03 | 10 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-03 | 11 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.36` | 正式版 | 2026-12-03 | 13 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 13 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-03 | 15 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-02 | 16 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612022237` | 正式版 | 2026-12-02 | 16 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.0.1` | 正式版 | 2026-12-02 | 20 小时前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 20 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-02 | 21 小时前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 23 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 1 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-02 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 1 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 1 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.4.6.7-beta` | 测试版 | 2026-12-02 | 1 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 1 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 1 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-01_22-36` | 正式版 | 2026-12-01 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.11` | 正式版 | 2026-12-01 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc04` | 测试版 | 2026-12-01 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 1 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.6` | 正式版 | 2026-12-01 | 2 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 2 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 2 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.16` | 测试版 | 2026-12-01 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.9` | 正式版 | 2026-12-01 | 2 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.507` | 正式版 | 2026-12-01 | 2 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1` | 测试版 | 2026-12-01 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2000` | 测试版 | 2026-12-01 | 2 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 2 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 2 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.8` | 正式版 | 2026-11-30 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 2 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 3 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.332` | 正式版 | 2026-11-29 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 4 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 4 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.2` | 正式版 | 2026-11-28 | 4 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 5 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 5 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 5 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 6 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 6 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 6 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 6 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 6 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 6 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 6 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 7 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 7 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 7 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 7 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 7 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 7 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 8 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 8 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 8 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 8 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 8 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 9 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 9 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 9 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 10 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 10 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 11 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 12 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 12 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 12 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 14 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 14 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 14 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 15 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 15 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 16 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 16 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 18 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 18 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 19 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 20 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 21 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 21 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 21 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 22 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 22 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 23 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 23 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 24 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 24 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 24 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 24 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 25 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 25 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 26 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 27 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 27 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 29 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 1 个月前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 个月前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 个月前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 个月前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 1 个月前 |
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
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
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
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 4 个月前 |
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