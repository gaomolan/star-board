# ⭐ Star 动态看板

> 生成时间：2026-11-13 08:57:06 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（15）

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `skill-v4.9.0`

发布时间：2026-11-13（2 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.9.0)

- **登录的 CLI 可以节省多少。** 如果您使用“完美登录”登录，则 git 存储库的完整“检测”会保存其设计运行状况计数及其找到的基础，而不是您的代码或文件名。您的 DESIGN.md 和您的代理保存完整上传的每个评论报告，每个上传的第一次都会告诉您这一点并命名其关闭命令。每天一次设置状态报告，哪些编码代理具有无可挑剔的性能。每个都有自己的关闭开关（“完美健康关闭”、“完美健康设计关闭”、“完美批评关闭”、“完美设置关闭”），“忘记”会删除保存的内容。 CI 上未保存任何内容。

- **Codex 的设计挂钩可以看到 shell 写入。** Codex 通过 shell 写入大多数文件，因此回合结束过程在大约一半的会话中不会扫描任何内容。现在，它会检查自会话开始以来更改的每个 UI 文件。

- **每个方向都有公平的机会。** 在提供新外观的指示之前，该技能仅询问产品的情况，并不提出自己的外观。您的简短名称（例如 Linear 或 Stripe）的产品现在设置了质量标准，而不是固定样式，因此所处理的方向仍然具有公平的外观。

- **审核保留其报告。** “审核”将其调查结果保存在批评的旁边，并且一个“报告”设置可以打开或关闭两者的保存。

- **较小的修复。** 当未安装设计挂钩时，启动注释会指向“/无可挑剔的医生”。实时模式将页面字体保留在捕获中，并在静态页面上保留可接受的变体样式。该引擎支持“NO_PROXY”。子代理可以访问您的 MCP 工具。 `audit` 检查从右到左的布局。 Codex 的插件挂钩可以在 Windows 上运行，感谢 @MaxFabian25 的报告和 @zhangkom 的修复。

<details><summary>查看原文</summary>

- **What a signed-in CLI saves.** If you sign in with `impeccable login`, a full `detect` of a git repo saves its design health counts and the foundations it found, never your code or file names. Your DESIGN.md and each critique report your agent saves upload in full, and the first upload of each tells you so and names its off command. Setup status reports once a day which coding agents have Impeccable. Each one has its own off switch (`impeccable health off`, `impeccable health design off`, `impeccable critiques off`, `impeccable setup off`), and `forget` deletes what was saved. Nothing is saved on CI.

- **Codex's design hook sees shell writes.** Codex writes most files through the shell, so the end-of-turn pass used to scan nothing in about half of sessions. It now checks every UI file changed since the session began.

- **A fair shot for every direction.** Before dealing directions for a new look, the skill asks only about the product and proposes no look of its own. A product your brief names, like Linear or Stripe, now sets the quality bar instead of fixing the style, so the dealt directions still get a fair look.

- **Audit keeps its report.** `audit` saves its findings next to critique's, and one `reports` setting turns saving on or off for both.

- **Smaller fixes.** A boot note points to `/impeccable doctor` when the design hook isn't installed. Live mode keeps page fonts in captures and keeps an accepted variant styled on static pages. The engine honors `NO_PROXY`. Subagents can reach your MCP tools. `audit` checks right-to-left layouts. Codex's plugin hooks run on Windows, thanks to @MaxFabian25 for the report and @zhangkom for the fix.

</details>

---

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v49`

发布时间：2026-11-13（3 小时前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v49)

## WorkBuddy Daily v49（脚本 v3.48）· 2026-11-13

本版吸收外部贡献者 `@hyzaw` 的 PR #56，并由维护者补齐本次审查发现的稳定性、安全性和隐私修复。原 PR 未直接合并，完整实现已通过本地硬化分支吸收到 main。

### 新增

- 星巴克 `campaign_starbucks_2026/app` 改为纯 Python 完成：建立 App 云端会话，并通过 ACP bootstrap 真跑一轮对话。
- App 判据只认结构化 `stopReason=end_turn`，支持标准 SSE 多行 `data:`；EOF、截断、超时和错误事件均明确失败。
- `boxUrl` 只接受 HTTPS 官方域，并严格校验主机、端口和 userinfo；建会话与 sandbox 请求均恢复 TLS 证书校验。

### 修复与加固

- 批量 accept 回读改为每轮一次完整任务表，10 项延迟落账不再逐任务重复拉列表。
- 单任务 accept 的网络或 JSON 异常只影响当前任务，不再中止整个账号后续签到与活动。
- `already_accepted`、`already completed`、`completed`、`claimed` 统一结算，日志不再先报失败后报成功。
- 续期日志的手机号改为脱敏输出，避免 Actions / 青龙日志泄露完整号码。
- 隐私回归覆盖全仓文本和 Git commit message。

### 真实链路验收

- 三个测试账号的 App 任务均从 `0/1` 走到 `completed 1/1`，随后回读到 `claimed` 并各入账 `+100` 积分。
- 账号 A：`9630.94 → 9730.94`。
- 账号 B：`5182 → 5282`。
- 账号 C：`5254 → 5354`；该账号在 SSE 多行解析修复后完成。
- 第二次 campaign 运行均显示 App 任务“已领奖”，没有重复提交。

### 验证

- `194` 项 unittest 通过。
- 全仓 Python `py_compile`、`git diff --check` 和敏感信息扫描通过。
- 独立审查确认 accept 幂等、批量轮询请求量、App SSE、真实 box host 和 TLS 校验均符合预期。

---

### [exteraless/exteraless](https://github.com/exteraless/exteraless) `🧪 测试版` `ci-31a35e4`

发布时间：2026-11-13（19 分钟前）｜ [查看 Release](https://github.com/exteraless/exteraless/releases/tag/ci-31a35e4)

• 更新至13.2.2
• 当机器人隐私切换帐户时保留聊天列表（#163）
• 在新的覆盖层中打开消息选择菜单（#167）
• 打开插件安装程序以获取丰富的帖子附件 (#165)
• 当菜单从聊天标题中打开时，将头像丸保留在聊天标题中
• 从头像药丸打开时，将聊天菜单保留在屏幕上
• 根据实际显示的项目调整标题菜单栏的大小
• 当材质 3 标题隐藏中间的药丸时，让聊天标题点击
• 将长消息菜单保留在导航栏上方，以便可以滚动到每个项目
• 回退到已知的共享媒体选项卡，而不是在未知的选项卡 ID 上崩溃
• 当其媒体选项卡出现或消失时重新测量配置文件列表，以便标题不会拉伸
• 记住重新启动时的提要位置，并在它脱离缓存时返回到该位置
• 添加log_utils 和生命周期SDK 模块以及报告插件SDK 1.4.6.3
• 添加 dex 插件调用的 exteraGram UItem 构建器，以便 re_extera 设置打开
• 在未知设置链接错误中将名称命名为exteraless 而不是N
• 在设置搜索中找到密码屏幕截图切换
• 每个文件的调试日志上限为 100 MB，总计为 300 MB，删除超过三天的日志
• 修复了很多错误（非常感谢@inugramci）

 更新后，请启用“不自动播放小部件”。在小部件引擎中发现了许多 RCE，因此为了安全起见，请禁用它

<details><summary>查看原文</summary>

• Update to 13.2.2
• Preserve chat list when bot privacy switches accounts (#163)
• Open message selection menu in the new overlay (#167)
• Open the plugin installer for rich post attachments (#165)
• Keep the avatar pill in the chat header when the menu opens from it
• Keep the chat menu on screen when it opens from the avatar pill
• Size the header menu pill by the items that are actually shown
• Let the chat title take taps when the Material 3 header hides the middle pill
• Keep long message menus above the navigation bar so every item can be scrolled to
• Fall back to a known shared media tab instead of crashing on an unknown tab id
• Re-measure the profile list when its media tabs appear or disappear so the header does not stretch
• Remember the feed position across restarts and page back to it when it fell out of the cache
• Add the log_utils and lifecycle SDK modules and report plugin SDK 1.4.6.3
• Add the exteraGram UItem builders that dex plugins call, so re_extera settings open
• Name exteraless instead of N in the unknown settings link error
• Find the passcode screen capture toggle in settings search
• Cap debug logs at 100 MB per file and 300 MB in total, dropping logs older than three days
• a lot of bug fixes (thx @inugramci a lot)

 Once you update, please enable "Don't autoplay widgets". Many RCEs are being found in widgets engine, so disable it for your security

</details>

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `🧪 测试版` `v7.4.2.2-beta`

发布时间：2026-11-13（4 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.2.2-beta)

---

## 更改/更新内容

- 修复：保持非物质聊天转换不透明（1376b04c）
- 修复：在完成导航之前解析消息目标 (47c0f80a)
- 构建：将 twidget 更新到官方 7.4.2 修订版 (82bc2a72)
- 构建：更新小部件沙箱和 QuickJS 7.4.2 (2c737078)
- 构建：刷新上游 7.4.2 (c0c7a2e2) 的 Qt 补丁
- 杂务：适应 Telegram Desktop 7.4.2 更改 (8c0255a6)
- 修复：将主要导航修复合并到上游适应中（ad3f773c）
- 杂务：改编后的 Record Telegram Desktop 7.4.2 (4bba2301)
- 杂务：准备 AstraGram 7.4.2 (f142871f)
- 构建：版本文件更改时跳过测试版（7d2a415c）
- 构建：删除发布脚本单元测试（f9fe18d8）
- 修复：展开包含搜索结果的折叠引号（5568ce17）
- 修复：保留嵌入的搜索突出显示，直到搜索重置 (2e227448)
- 壮举：添加格式化消息并转发调试命令（d84f9422）
- 壮举：添加隔离下载索引调试操作 (edab9f25)
- 壮举：将强制关闭添加到调试 CLI (b1aec7d9)
- 文档：需要英文 PR 标题和描述 (2538fb5e)
- 杂务：准备 AstraGram 7.4.2.1 (7735f3f6)
- 修复：保持编辑器线程本地定义与 GCC 兼容（04a48fbe）
- 构建：删除上游测试源和构建目标（ca719b37）

<details><summary>查看原文</summary>

---

## Changes / 更新内容

- fix: Keep non-material chat transitions opaque (1376b04c)
- fix: Resolve message targets before completing navigation (47c0f80a)
- build: Update twidget to the official 7.4.2 revision (82bc2a72)
- build: Update widget sandbox and QuickJS for 7.4.2 (2c737078)
- build: Refresh Qt patches for upstream 7.4.2 (c0c7a2e2)
- chore: Adapt Telegram Desktop 7.4.2 changes (8c0255a6)
- fix: Merge main navigation fixes into upstream adaptation (ad3f773c)
- chore: Record Telegram Desktop 7.4.2 as adapted (4bba2301)
- chore: Prepare AstraGram 7.4.2 (f142871f)
- build: Skip beta releases when the version file changes (7d2a415c)
- build: Remove release script unit tests (f9fe18d8)
- fix: Expand collapsed quotes containing search results (5568ce17)
- fix: Keep embedded search highlights until search resets (2e227448)
- feat: Add formatted message and forwarding debug commands (d84f9422)
- feat: Add isolated download index debug operations (edab9f25)
- feat: Add forced shutdown to the debug CLI (b1aec7d9)
- docs: Require English PR titles and descriptions (2538fb5e)
- chore: Prepare AstraGram 7.4.2.1 (7735f3f6)
- fix: Keep editor thread-local definitions compatible with GCC (04a48fbe)
- build: Remove upstream test sources and build targets (ca719b37)

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-13（6 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.13.0`

发布时间：2026-11-13（5 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.13.0)

Douzy Desktop 0.13.0

## 本版更新

- 全新界面：浅色粉彩配色，侧栏顶部直接切换平台；深色主题改为夜蓝底，按钮文字更清楚。
- 标准版可以同步和浏览关注、收藏、合集与喜欢；批量下载和订阅自动检查仍需内测版。
- 订阅：自动检查的开关、间隔和每位上限移到订阅页；每位博主显示最近一次检查结果；「立即检查这一位」不再推迟其他博主的自动检查。
- 任务中心：分页没取全、部分失败或被关机打断的任务归入「需处理」，结果显示更准确。

## 本版修复

- YouTube：媒体地址返回 403 时自动重新获取一次再下载；限定画质时缺 m4a 音轨会改用 opus，回退时不会超过所选分辨率。
- 修复关注列表很大时读取超时的问题。
- 修复手动校验授权失败后不能自动恢复的问题。
- 修复更改数据位置失败后残留临时副本的问题。

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- macOS 使用自签名且未公证，Windows 安装包未签名，首次启动可能被系统拦截：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：从 0.12.4 及更早版本升级后，macOS 会询问是否允许 Douzy 访问「Douzy Safe Storage」，
    请选「始终允许」；之后再升级不会再询问。误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
81857afa224fbecf4c10198cdaaf9f3699ce3fa0d7eff0e9d5d4eb2f290a3b2d  Douzy-x64.dmg
b1bf5ba98a21f3cf2d90b64ff9c1bbee95a082679fc78633552ab62d3ecdca75  Douzy-Setup.exe
```

---

### [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) `📝 提交` `b40f2f2`

发布时间：2026-11-13（3 小时前）｜ [查看提交](https://github.com/yijixiuxin/chanlun-pro/commit/b40f2f22ebf5ffab980e5d440b19ba81b6375cef)

自动同步数据表变动脚本

---

### [z-mio/ParseHub](https://github.com/z-mio/ParseHub) `✅ 正式版` `v2.4.2`

发布时间：2026-11-13（2 小时前）｜ [查看 Release](https://github.com/z-mio/ParseHub/releases/tag/v2.4.2)

*（原文，翻译暂不可用）*

* 支持煎蛋解析
*  chore: 升级版本号至 2.4.2

## New Contributors
* @churchilldu made their first contribution in https://github.com/z-mio/ParseHub/pull/205

---

### [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) `✅ 正式版` `v0.2.30`

发布时间：2026-11-13（20 分钟前）｜ [查看 Release](https://github.com/Lingyan000/fluxdo/releases/tag/v0.2.30)

这次更新带来了全新的主题画廊与自定义主题、应用广场，以及更完整的个人资料和论坛偏好设置。日常刷帖、打开网页、回应佬友和安装更新，也有了一批体验改进。

###  把界面调成喜欢的样子

- 外观设置新增主题画廊与实时预览，按动态取色、素雅、阅读和代码配色分组挑选。轻云、燕麦、纸张等主题各有风格，卡片、按钮、引用块和代码高亮也会随主题一起变化。
- 可以基于现有主题创建自己的配色，分别调整浅色与深色外观、强调色、圆角，以及卡片、输入框等界面样式。编辑时可直接预览效果，还能查看文字对比度提示。
- 喜欢的自定义主题可以复制为主题代码分享，也能从剪贴板导入他人的作品。圆角提供标准、适中、方正三档，强调色支持一键重置。
- 自定义背景在话题卡片和正文区域的展示更完整，玻璃效果也会跟随主题配色与质感。

###  字体与节日新装

- 正文与代码字体可以分别选择，新增霞鹜文楷、霞鹜新晰黑、思源宋体和 Fira Code，也可跟随主题推荐或使用系统字体。
- 字体改为按需下载，提供下载源选择。此前使用 MiSans 的用户，升级后会收到下载引导，可以转入后台下载，或先使用系统字体。
- 传统节日期间会自动换上对应配色，配有节日问候和图案装饰。节日主题默认开启，可在外观设置中调整，也可仅关闭本次节日效果，节日结束后恢复原有主题。

###  在应用广场发现工具与游戏

- 新增应用广场，可以搜索佬友创作的小程序，按热度、评分等方式浏览，也能找到已收藏和最近使用的应用。首页继续下拉即可进入，也可从“我的”打开。
- 帖子里的小程序可以直接打开，收起后继续阅读，再从底栏恢复。支持全屏和独立窗口，应用菜单中可收藏、评分、分享或打赏开发者。
- 改进首次打开和再次进入时的加载流程，完善小屏卡片排版，并修复部分启动失败误报、滚动停顿和窗口关闭后重新出现的问题。

###  资料、偏好设置与用户组更完整

- 重新整理个人资料页的布局、活动卡片和宽屏展示，改善连续滚动与下拉刷新。长按昵称或用户名即可复制，修改头像、状态及状态有效期也更方便。
- 可以直接在应用内编辑论坛个人资料、背景图片、通知、邮件、话题跟踪和用户屏蔽等偏好，并同步到论坛账号。头像标识支持预览、选择和清除。
- 新增用户组目录，支持搜索、筛选和排序。进入用户组后，可按账号权限查看成员、活动和分类权限，并进行加入、申请加入或退出操作。

###  刷帖时更容易接着读

- 首页置顶话题集中分组，支持折叠和批量标记已读，让后续话题更容易找到。
- 改善话题、楼中楼、聊天和 AI 对话在加载更多内容时的阅读位置保持，减少翻页或跳转后内容突然移位的问题。
- 话题中补充慢速模式、定时关闭或删除、回复自动删除和待审核提示，并展示参与者、获赞、预计阅读时间及链接等统计信息。
- 修复搜索无结果时一直显示加载占位、切换搜索后加载更多受影响的问题，也修复了部分红包图片缺失、链接中的图片无法点击和采纳解决方案误报失败。

###  网页可以收起，稍后继续看

- 内置浏览器支持输入地址或关键词搜索，并可切换搜索引擎。多个网页可以收起到底栏，通过概览切换，方便在帖子与网页之间来回查看。
- 打开外链时，可以临时选择使用内置浏览器或系统浏览器。横屏和大字体下的确认弹窗也更容易操作。
- 改善网页拖动收起、恢复与页面切换的动画，修复黑底、闪烁和底栏残留，并按网页声明适配屏幕安全区。

###  回应更生动，日常操作更顺手

- 回应面板支持动态表情，使用 Noto 风格时，打开面板和选中回应都能看到动画。外观设置中还可选择跟随站点、Twemoji、Fluent 等表情风格。
- 系统通知可展示发送者头像，Android 通知采用会话样式。聊天附件无法下载、手势返回被打断后页面无法点击等问题也已修复。
- Cloudflare 验证会优先在后台处理，并根据需要显示进度提示或验证面板，减少自动请求带来的弹窗打扰。
- 改善启动动画、弹出菜单与二级菜单的衔接，修复关闭大图时页面闪动，以及聊天、私信按钮被底栏遮挡的问题。

###  安装更新更方便

- Windows 安装版和 macOS 新增应用内更新流程，发现新版本后可在应用中完成下载与安装。
- Android 在系统允许的条件下支持免确认自更新，需要确认时会进入系统安装界面，减少手动查找安装包的步骤。

 完整更新明细(点击展开) 

## [0.2.30] - 2026-11-13

###  新功能

- 补全话题定时状态、统计与待审核信息展示 by @Lingyan000

- 支持长按昵称和用户名复制账号 by @Lingyan000

- 展示话题慢速模式与回复自动删除提示 by @Lingyan000

- 玻璃材质跟随主题：色罩取主题中性色，

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `d8d1833`

发布时间：2026-11-13（6 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/d8d183334a89f5f18c72a2db52017dade94ae953)

*（原文，翻译暂不可用）*

Merge pull request #1817 from kanlac/patch-1

---

### [microsoft/PowerToys](https://github.com/microsoft/PowerToys) `🧪 测试版` `v0.103.3151`

发布时间：2026-11-13（2 小时前）｜ [查看 Release](https://github.com/microsoft/PowerToys/releases/tag/v0.103.3151)

# 开发预览版 v0.103.3151.0

此开发预览添加了唤醒锁屏选项，重新设计了 Command Palette 的 CPU 卡，并修复了快捷方式冲突检测和 Mouse Without Borders IP 映射，以及自 v0.103.3131 以来的构建和测试更新。

## 亮点

- **唤醒**：选择在 Windows 锁定时“按请求保持屏幕”是否保持活动状态。
- **命令面板**：重新设计的性能监视器 CPU 卡显示 60 秒的历史记录、每个处理器的利用率、顶级进程和系统详细信息。
- **命令面板**：扩展提供的自适应卡可以呈现本机垂直、水平和堆叠条形图。
- **命令面板**：性能卡立即显示其第一个样本，CPU 基本速度报告可以更好地处理多集群处理器。
- **常规**：删除了 Windows 11 上“Win+Shift+C”的错误系统快捷方式冲突警告。
- **鼠标无国界**：管理员定义的 IP 映射现在无需用户定义的规则即可工作。

## 醒来

- 在“设置”和托盘菜单中添加了**允许屏幕在锁定时关闭**。关闭它可以在 Windows 锁定时保持“按请求保持”屏幕处于活动状态；之前的行为仍然是默认行为。在现代待机系统上，Windows 可能仍会关闭显示器（@lorinc-ambrozy-work 和 @Meister1977 的 #51880）。

## 命令面板

- 在 #51210 中为扩展提供的自适应卡添加了原生垂直、水平和堆叠水平条形图。
- 重新设计了性能监视器 CPU 卡，其中包含 60 秒的历史记录、每个逻辑处理器的利用率、五个最繁忙的进程和系统详细信息。性能卡现在立即显示其第一个示例，CPU 基本速度报告可以更好地处理多集群处理器（#51211）。

## 一般

- 停止报告 Windows 11 上“Win+Shift+C”的错误 Windows 系统快捷键冲突，@linghengqian 的 #51236。

## 鼠标无国界

- 应用管理员定义的 IP 映射规则，即使

<details><summary>查看原文</summary>

# Dev preview v0.103.3151.0

This development preview adds an Awake lock-screen option, redesigns Command Palette's CPU card, and fixes shortcut conflict detection and Mouse Without Borders IP mappings, alongside build and test updates since v0.103.3131.

## Highlights

- **Awake**: Choose whether the Keep screen on request remains active while Windows is locked.
- **Command Palette**: The redesigned Performance Monitor CPU card shows a 60-second history, per-processor utilization, top processes and system details.
- **Command Palette**: Extension-supplied Adaptive Cards can render native vertical, horizontal and stacked bar charts.
- **Command Palette**: Performance cards show their first sample immediately, and CPU base-speed reporting better handles multi-cluster processors.
- **General**: Removed a false system-shortcut conflict warning for `Win+Shift+C` on Windows 11.
- **Mouse Without Borders**: Administrator-defined IP mappings now work without user-defined rules.

## Awake

- Added **Allow screen to turn off while locked** in Settings and the tray menu. Turn it off to keep the Keep screen on request active while Windows is locked; the previous behavior remains the default. On Modern Standby systems, Windows may still turn off the display, in #51880 by @lorinc-ambrozy-work and @Meister1977.

## Command Palette

- Added native vertical, horizontal and stacked horizontal bar charts for Adaptive Cards supplied by extensions, in #51210.
- Redesigned the Performance Monitor CPU card with a 60-second history, per-logical-processor utilization, the five busiest processes and system details. Performance cards now show their first sample immediately, and CPU base-speed reporting better handles multi-cluster processors, in #51211.

## General

- Stopped reporting a false Windows system-shortcut conflict for `Win+Shift+C` on Windows 11, in #51236 by @linghengqian.

## Mouse Without Borders

- Applied administrator-defined IP mapping rules even when the

</details>

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `fc4688b`

发布时间：2026-11-13（6 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/fc4688ba8df268d5227c8fa2b89f28ce0f49c160)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.13-8642.45c97c5`

发布时间：2026-11-13（40 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.13-8642.45c97c5)

源提交：45c97c58c72b1f8c012b7c8b8e31bc21fbb80ccf

<details><summary>查看原文</summary>

Source commit: 45c97c58c72b1f8c012b7c8b8e31bc21fbb80ccf

</details>

---

### [gkd-kit/gkd](https://github.com/gkd-kit/gkd) `✅ 正式版` `v1.13.2`

发布时间：2026-11-13（1 小时前）｜ [查看 Release](https://github.com/gkd-kit/gkd/releases/tag/v1.13.2)

# 更新内容

- 应用内安装更新前，在无需申请存储权限时自动备份数据到下载目录
- 优化快照节点树的层级缩进与连接线，方便查看节点关系
- 优化屏蔽应用及系统界面的节点读取与前台识别，减少不必要的无障碍访问
- 修复迁移应用数据到内部存储时同名文件冲突的问题
- 完善启动阶段的崩溃日志保存，限制连续崩溃后的自动重启
- 日志导出改用 JSON 保存数据库记录，方便排查问题

## 更新方式

- GKD - 设置 - 关于 - 检测更新
- 下列方式之一

---

### [fw876/helloworld](https://github.com/fw876/helloworld) `✅ 正式版` `v198.4`

发布时间：2026-11-13（5 小时前）｜ [查看 Release](https://github.com/fw876/helloworld/releases/tag/v198.4)

*（无更新说明）*

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 19 分钟前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 20 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.13-8642.45c97c5` | 正式版 | 2026-11-13 | 40 分钟前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 1 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 2 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 2 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.9.0` | 正式版 | 2026-11-13 | 2 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-13 | 3 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v49` | 正式版 | 2026-11-13 | 3 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.2.2-beta` | 测试版 | 2026-11-13 | 4 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.4` | 正式版 | 2026-11-13 | 5 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.13.0` | 正式版 | 2026-11-13 | 5 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-13 | 6 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-13 | 6 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-13 | 6 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-13 | 7 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 8 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-13 | 8 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-12 | 9 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-12 | 9 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611122234` | 正式版 | 2026-11-12 | 10 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-12 | 14 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.1` | 正式版 | 2026-11-12 | 14 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-12 | 14 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7-beta2` | 测试版 | 2026-11-12 | 17 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.18` | 正式版 | 2026-11-12 | 17 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-12 | 18 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.11.0` | 正式版 | 2026-11-12 | 18 小时前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 20 小时前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 23 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 23 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-12 | 23 小时前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 23 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.5` | 正式版 | 2026-11-12 | 1 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-12 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.6` | 正式版 | 2026-11-12 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 1 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 1 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.2` | 测试版 | 2026-11-11 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 1 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-11 | 1 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.1-released` | 正式版 | 2026-11-11 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-11 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.7.0` | 正式版 | 2026-11-11 | 1 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.9` | 正式版 | 2026-11-11 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-11 | 1 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 1 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 1 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 2 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.21` | 正式版 | 2026-11-11 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.4` | 测试版 | 2026-11-11 | 2 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 2 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 2 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 2 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 2 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 2 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 2 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 3 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 3 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-09_22-34` | 正式版 | 2026-11-09 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 3 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 3 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 4 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 4 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 4 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 4 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.326` | 正式版 | 2026-11-08 | 4 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 4 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 4 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `16-1.16` | 正式版 | 2026-11-08 | 5 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 5 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 5 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 5 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 5 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 5 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 6 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 6 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 6 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 6 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 6 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 6 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 7 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 7 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 7 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 7 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 8 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 8 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 9 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 9 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 9 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 9 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 9 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 9 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 10 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 10 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 10 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 10 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 11 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 11 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 11 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 11 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 11 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 12 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 12 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 12 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 13 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 14 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 14 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 16 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 17 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 17 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 18 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 19 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 20 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 20 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 21 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 26 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 28 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 29 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 29 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 29 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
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
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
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