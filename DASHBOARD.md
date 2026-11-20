# ⭐ Star 动态看板

> 生成时间：2026-11-20 07:56:43 UTC ｜ 共 220 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（17）

### [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) `✅ 正式版` `v0.15.4`

发布时间：2026-11-20（5 小时前）｜ [查看 Release](https://github.com/drdon1234/Hentai-Park/releases/tag/v0.15.4)

## 中文

### 改进
- 酒馆会话进入主页“继续看”，可直接恢复对应对话，删除会话时同步移除历史条目。
- 酒馆域页按创作与导入、管理分组显示操作入口。
- Windows 安装程序和便携包随移动端版本同步发布。

### 修复
- 修复吃瓜域在线与离线图库中放大图片后横拖提前翻页、双指缩放受阻的问题。
- 修复文章列表遗漏原站封面模糊效果，以及离线图片解码失败后重试反复读取坏缓存的问题。
- 改善附件较多的离线文章的打开和续传性能。

<details><summary>查看原文</summary>

## English

### Improvements
- Resume individual Tavern conversations from Continue on the home page. Deleting a conversation also removes its history entry.
- Tavern actions are grouped into creation and import tools and management tools.
- Windows installers and portable packages now ship alongside mobile releases.

### Fixes
- Fixed premature page turns and interrupted pinch gestures while panning zoomed images in online and offline article galleries.
- Fixed missing source-requested cover blur in article lists and repeated use of damaged cached images when retrying offline downloads.
- Improved opening and resuming downloads of offline articles with many attachments.

</details>

---

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.20`

发布时间：2026-11-20（4 小时前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.20)

本版新增 `dsh-task-board-ssh`（任务看板的 SSH 远程执行提供方）并并入聚合家族，同时让 `dsh-ssh` 发布 `dshSsh` 服务并支持受管密钥引用；四个卫星仓（皮肤中心、宠物、社区插件索引、预设中心）与主仓统一发布 `0.4.20`。

> **卫星仓与主仓同版本发布**：`@linxin666/dsh-client-ui-skin-center`、`@linxin666/dsh-pet`、`@linxin666/dsh-client-ui-community-plugins` 与 `@linxin666/dsh-client-ui-preset-center` 均已发布 `0.4.20`，聚合包对它们的依赖范围同步更新至 `^0.4.20`。皮肤中心修复了子路径反向代理下的请求路径，社区插件索引新增六个插件。

> **兼容性**：没有破坏性变更。`dsh.engines.dsh` 与 `@deepseek-ai/dsh` 对等依赖下限仍是 `>=0.2.2-rc.3`；包名、导出面、已持久化标识与线协议均未改。`dsh-task-board-ssh` 是新增家族行，经 `@linxin666/dsh-web-all` 升级的用户会自动获得它，未安装 `dsh-ssh` 时它只在看板中提示未挂载，不改变既有看板行为。

### 新功能与架构调整

- [ssh] 发布 `dshSsh` cordis 服务供同级插件复用，并为主机增加受管密钥引用（#2069）
- [task-board-ssh] 新增 SSH 远程执行提供方：在创建对话框中固定远程目标、按主机运行卡片、原地与 git 两种工作区策略、远程运行详情与卡片主机标记
- [task-board] 扩展契约新增启动拦截接缝、提供方自带新卡片分区，Host 服务携带扩展注册表日志位
- [plugin-manager] 内置插件列表支持搜索与分页
- [liangshen] 空闲命名空间延迟回收，不额外重建缓存
- [satellites] 对齐四个卫星仓 `0.4.20` 并按最新钉版重建市场产物

### 修复

- [security] 代理接口按 Host 信任规则放行（#2073）
- [liangshen] 修复原生过滤并新增 `keepSections`（#2072 #2071）
- [task-board] 复用会话时跳过已归档会话（#2068）；无法确认持有者的陈旧账本锁现在会被回收；详情操作栏在矮视口内不再溢出；成功的外部运行按结论而非错误展示
- [i18n] 补全 Codex 本地化并回退到英文（#2075）
- [web-all] compat 移动契约与官方抽屉判定保持一致
- [browser-view] 面板保持可达并清除裸准入拒绝提示
- [diagrams] mermaid 围栏在两种渲染器横幅形态下均能正确识别
- [ssh] sshd 日志通道在子进程存活期间保持打开；稳定 `dshSsh` 在无关设置编辑下的提供
- [task-board-ssh] 拒绝会被 git 当作选项解析的来源与卡片地址，替换而非改写已安装的启动器，修复取消流程与空日志问题

### 其他改动

- [docs] 更新 READMEs、包文档与 `dsh-market` SEO 元数据，`publish-prep` 纳入 `dsh-task-board-ssh`
- [task-board-github] 精简同步设置文案并压缩仓库行
- [lib] 随版本号 `0.4.20` 重建 `dsh-market` 与 `dsh-web-all` 提交产物

<details><summary>查看原文</summary>

<details>
<summary>English</summary>

This release adds `dsh-task-board-ssh` (the task board's SSH remote-execution provider) to the aggregate family, makes `dsh-ssh` publish the `dshSsh` service with managed key references, and ships `0.4.20` together across the four satellite repositories (skin center, pet, community plugin index, preset center) and the main monorepo.

> **Satellites ship at the same version**: `@linxin666/dsh-client-ui-skin-center`, `@linxin666/dsh-pet`, `@linxin666/dsh-client-ui-community-plugins` and `@linxin666/dsh-client-ui-preset-center` are all published at `0.4.20`, and the aggregate's dependency ranges move to `^0.4.20`. Skin Center fixes request paths behind sub-path reverse proxies and the community index gains six plugins.

> **Compatibility**: no breaking changes. The `dsh.engines.dsh` and `@deepseek-ai/dsh` peer floor stays `>=0.2.2-rc.3`; package names, export surfaces, persisted identifiers and the wire protocol are unchanged. `dsh-task-board-ssh` is a new family row that `@linxin666/dsh-web-all` users receive automatically; without `dsh-ssh` it only reports "not mounted" on the board and leaves existing board behaviour untouched.

### Features and architecture

- [ssh] Publish the `dshSsh` cordis service for sibling plugins and add managed key references for hosts (#2069)
- [task-board-ssh] New SSH remote-execution provider: pin the remote target from the create dialog, run cards on their host, in-place and git workspace strategies, remote-run detail seat and host chip
- [task-board] The extension contract gains a launch intercept seam and provider-contributed new-card sections; the Host service carries the extension registry logging seat
- [plugin-manager] Search and pagination for the built-in plugin list
- [liangshen] Deferred idle namespace reclaim without extra cache rebuilds
- [satellites] Align the four satellites to `0.4.20` and rebuild the market artifacts at the latest pins

### Fixes

- [security] Honor Host trust for p

</details>

---

### [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) `✅ 正式版` `v2.5.14`

发布时间：2026-11-20（1 小时前）｜ [查看 Release](https://github.com/coolpace/V2EX_Polish/releases/tag/v2.5.14)

*（无更新说明）*

---

### [morluto/rea](https://github.com/morluto/rea) `✅ 正式版` `rea-agents-6.10.1`

发布时间：2026-11-20（2 小时前）｜ [查看 Release](https://github.com/morluto/rea/releases/tag/rea-agents-6.10.1)

## 6.10.1 (2026-11-20)

### 错误修复

* **kuna:** 使用一个常数来表示串行作业计数 (#12735) (3e3faf2)

<details><summary>查看原文</summary>

## 6.10.1 (2026-11-20)

### Bug Fixes

* **kuna:** use one constant for the serial job count (#12735) (3e3faf2)

</details>

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-20（1 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.329`

发布时间：2026-11-20（2 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.329)

# Monica Android 1.0.329 · 千石抚子（SengokuNadeko）

## 中文

- 验证器页面合并验证器与通行密钥扫码入口，按协议自动分流；相册使用相同规则。拒绝不支持的二维码，识别到多个有效码时提示只对准一个；扫描框移除灰色外边框和内部填色，仅保留绿色四角。通行密钥交由支持 FIDO 扫码的系统组件处理。

- 修复折叠屏适配后普通手机横屏退回整页单列的问题：可用宽度足够时，密码、卡包等页面恢复列表与详情双列，不再受窗口高度限制；窄屏和铰链避让保留。

- 移除时间线页面、操作记录及备份选项，保留回收站和密码历史。数据库保持版本 85；已安装未发布 86 的开发版本可通过保留数据迁移回到 85，原有业务表和加密数据不重建。

- 折叠屏与大屏布局按当前窗口切换：中等宽度使用侧边导航，宽屏列表与详情分栏；缩回窄屏保留正在查看和编辑的内容。登录、设置和独立内容页限制阅读宽度，矮窗口与大字号可滚动，避开系统报告的分隔铰链。

- 安全分析移除顶部细进度条，评分位置采用更大的变形图形：分析中显示省略号，完成后显示评分；窄屏和大字号下文字自动换到下方。

- 设置搜索与界面共用设置定义，新增设置自动加入搜索；补齐 HyperOS 兼容、默认填充库、导航和预览开关等遗漏项。搜索保留原有身份验证，条件项定位到父入口，不自动修改设置，也不收录用户数据。

- 补齐密码库页面的多密码项目显示：普通列表、层级列表及概览按项目展示，搜索仍覆盖每条密码，选择操作保留全部项目成员。

- 修复多密码项目在「始终展开」和「仅本地」视图中显示为多个同名卡片的问题。同一项目的多条密码显示为一张卡片，独立项目仍分别显示，已有数据保持不变。
- 在密码列表搜索时，没有匹配项的文件夹快捷入口会平滑收起，下方结果随之上移。清空搜索后，快捷入口和列表平滑回到原位。
- 设置中的「版本与链接」沿用检查更新弹窗的背景模糊，显示内部代号，并按屏宽和字体大小排列项目链接。

- 修复 Monica 本地多密码和批量创建失败后重试会多出项目的问题。每次纯本地创建的密码与字段一起保存；同时保存到两个本地文件夹时，各副本在重开编辑后仍保留自己的项目标识。已有项目不会自动去重。
- F-Droid 版更新检测与详情统一使用 F-Droid 官方接口和应用页面，按仓库推荐的已上架版本码判断更新；移除 GitHub 发行说明请求，接口失败显示检测失败，更新说明从 F-Droid 应用页面查看。普通版保留 GitHub 更新流程。
- 修复 Bitwarden 密码条目生成的验证码在没有文件夹时误显示于 Monica 本地筛选的问题；保留来源记录标识、修订及待同步状态，验证码沿原有 Bitwarden 账号与文件夹筛选显示。

<details><summary>查看原文</summary>

## English

- Unify authenticator and passkey scanning in the authenticator page, with protocol-based routing for camera and gallery. Reject unsupported codes and ask for one code when multiple valid results are detected. The scanner uses four green corners without a grey border or inner fill. Passkey requests are handed to a compatible system FIDO handler.

- Fix phone landscape falling back to a stretched single list after the foldable update. Password, wallet and other list/detail pages keep two panes when the usable width allows, regardless of window height; narrow-window and hinge avoidance behavior is retained.

- Remove the activity timeline, event recording and its backup option; keep the recycle bin and password history. Keep database schema 85, with a non-destructive migration from unreleased schema-86 development installs. Existing business tables and encrypted data are retained.

- Foldable and large-screen layouts follow the current window: medium windows use a navigation rail, expanded windows show list and detail panes, and shrinking keeps the current item and draft. Login, settings and standalone content use readable widths, short windows and large text scroll, and content avoids reported separating hinges.

- Security Analysis replaces the thin top progress bar with a larger morphing indicator in the score card. It shows an ellipsis while checking and the score when finished, with stacked text on narrow screens or at large font sizes.

- Settings search shares definitions with settings controls, so new settings are included automatically. HyperOS, default fill sources, navigation and preview options are now searchable. Existing identity checks remain; conditional settings locate their parent entry, and search neither changes settings nor indexes user data.

- Multi-password projects now also keep one entry in vault lists and overview. Search covers every password, and selection includes all project members.

- Fixed multi-password projects appearing

</details>

---

### [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) `📝 提交` `5bc437d`

发布时间：2026-11-20（1 小时前）｜ [查看提交](https://github.com/bilibili/Index-Translate/commit/5bc437dffea3a7605604e70e6a459c44e6fea19f)

*（原文，翻译暂不可用）*

Merge pull request #33 from POPY0714/docs/nativelong-9b-v1.1

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.4.4`

发布时间：2026-11-20（6 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.4)

*（原文，翻译暂不可用）*

---

- Adapted to official Telegram Desktop 7.4.4

---

- 适配了官方 Telegram Desktop 7.4.4

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-20（4 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) `✅ 正式版` `v0.2.31`

发布时间：2026-11-20（2 小时前）｜ [查看 Release](https://github.com/Lingyan000/fluxdo/releases/tag/v0.2.31)

这次更新重做了话题页底栏，选楼、看时间线和回复都能在底栏完成。通知可以按分类浏览，原来的追觅换成了关注动态，私信和帖子回复的展示也做了调整。网络连接方面，新连接更快，修复了部分 Android 设备提示证书错误的问题。

###  全新话题底栏

- 在底栏上横向拖动即可选楼，松手后跳转。拖动时手指往上移，可以从按比例选楼切换到附近楼层或逐楼选择。停下时会显示目标楼层的日期和内容摘要。
- 底栏右侧显示当前楼层和日期，顶边用已读、未读两种颜色的分界标出阅读进度。手机上底栏贴在屏幕底部，宽屏时是悬浮卡片；离开顶部后，回到顶部按钮跟着底栏出现。
- 点楼层数打开时间线。时间线标出话题的起止日期、当前位置和上次读到的位置，左侧显示所选楼层的作者和摘要；拖动时手指离轨道越远，选楼越精细。
- 屏幕足够宽时，帖子右侧常驻时间线、回复入口、筛选和自选的快捷操作，目录移到左侧并贴着正文；点目录跳转后，所选章节保持高亮。
- 新增「底栏自动隐藏」开关：开启时向下阅读会收起底栏，向上滑重新出现。

###  在话题页直接回复

- 点底栏的回复入口，快捷回复面板从入口处展开，可以插入表情和最近用过的表情，也能显示字数和最低字数要求，按 Ctrl/Cmd + Enter 发送。有未发送的草稿时，回复入口会显示草稿摘要。
- 快捷回复可以展开为完整编辑器，已输入的内容会带过去，键盘不会收起。宽屏下，完整编辑器停靠在帖子列底部，可以调整高度或最小化。
- 新增「回复方式」设置，可选自动、总是快捷回复或总是完整编辑器。自动模式下，如果开启了富文本编辑器，并且是引用回复或草稿中有块级格式，会直接打开完整编辑器。
- 编辑页顶栏重新设计。编辑已有帖子时，关闭前会确认是否放弃修改；编辑器加载失败时也能正常退出。
- 编辑器可以把选中内容标记为 AI 代码块、AI 引用或 AI 折叠详情。

###  帖子回复与话题信息

- 父帖改用卡片显示；展开的回复用竖线串起各条回复的头像，末端是收起按钮。
- 话题统计改为一行常驻显示，点开参与者、获赞或链接，可以在底部弹层中查看完整列表，其中获赞列出获赞最多的回复。点浏览量可以查看近 30 天的每日浏览趋势。
- 已解决话题的横幅直接显示答案内容，较长的答案只显示开头。
- 话题标题、摘要、书签、搜索结果等位置的表情统一显示为图片，不再出现 :smile: 这样的原文。

###  通知与关注动态

- 通知页可以按回复、提及、获赞、回应、Boost、编辑、链接分类查看。「全部」可以筛选未读或已读，并按今天、昨天、本周和更早分组。每条通知先写谁做了什么，再显示你的原文。
- 通知面板分为全部、回复、获赞、私信、书签提醒和其他，各分类显示未读数，「全部已读」只标记当前分类。同时修复了未读总数和已读状态不同步的问题。
- 关注动态取代了追觅，显示你在论坛上关注的人发布的话题和回复。原追觅的点赞、回应、Boost 监控和后台提醒已经停止；旧名单保存在「我的关注」中，可以打开用户主页逐个重新关注。

###  私信

- 私信末尾显示相关消息。在你参与的双人私信中，可以跳转查看与对方的所有私信。
- 成员入口移到私信页头，支持搜索并一次邀请多个用户和群组，邀请失败的项会保留，方便重试。

###  交互细节

- 长按弹出的扇形菜单在屏幕任何位置都能完整展开，选中项高亮更明显，标签不再被手指挡住。
- 长按图片时，预览从图片原位浮起；空间足够时改为侧边菜单，也支持鼠标右键打开。图片查看器会提前准备相邻的图片，修复了渐变闪烁和拖动后跳位的问题。
- 用鼠标浏览帖子时，指向可放大的图片会显示放大镜光标，指向链接和按钮会显示手形。在触屏上可以双击选词、三击选段。
- 开启「M3E 组件风格」后，下拉刷新从下拉到加载都使用同一个图形。应用内的动画也会遵循系统的「减少动态效果」设置。

###  连接与稳定性

- Android 和 Windows 建立新连接更快，冷启动后的前几个请求也不用再重新建立连接。修复了部分 Android 设备提示证书错误、无法打开论坛的问题。
- 完成 Cloudflare 验证后，会等验证结果同步完成再继续之前的请求，减少验证通过后请求仍然失败的情况。
- 在 Android 上，内置浏览器的网页不再重复避让刘海和底部区域；工具栏收起、旋转屏幕或网页全屏时，页面边距也会随之调整。
- 玻璃效果的折射现在所有平台都支持，滚动时玻璃背后的画面不再一格一格地跳。在 Android 上，展开小程序侧栏时不再卡顿。
- 导出日志时，可以选择导出全部日志或只导出本次启动后的日志。

 完整更新明细(点击展开) 

## [0.2.31] - 2026-11-20

###  新功能

- 支持为引用、代码和折叠详

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `4cae338`

发布时间：2026-11-20（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/4cae338af3181a2edc3606686fc7643c2581e428)

添加 微言松弛休闲（游戏版面）

---

### [KaringX/clashmi](https://github.com/KaringX/clashmi) `🧪 测试版` `v1.0.33.1904`

发布时间：2026-11-20（3 小时前）｜ [查看 Release](https://github.com/KaringX/clashmi/releases/tag/v1.0.33.1904)

1. Android：修复 VPN 状态可能不一致的问题 #619
2.更新地理资源
3. 改进请求（例如自动更新的请求），确保仅在 VPN 连接后发出请求；更新请求现在通过混合端口路由

iOS应用商店：https://apps.apple.com/us/app/clash-mi/id6744321968

<details><summary>查看原文</summary>

1. Android: Fixed an issue where VPN status could become inconsistent #619
2. Updated geo-resources
3. Improved requests (such as those for automatic updates) by ensuring they are only made after the VPN is connected; update requests are now routed through the mixed port

ios appstore: https://apps.apple.com/us/app/clash-mi/id6744321968

</details>

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.29`

发布时间：2026-11-20（7 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.29)

# Studio 0.8.29

本版基于 `3fac62347eeb7157f54a0f69977aa5324b94d0a3`，上一正式版为 `v0.8.28`。

- 聊天中的审批和澄清提交后会收到确认。Studio 右上角可处理账号关联的各个 Profile 的聊天审批、澄清及工作流审批，并在重新连接后刷新待处理请求。 (#3886)
- 插件中心新增第三方插件风险提示。启用时会提示确认，安装、更新或切换来源时会显示可用的作者和仓库信息，并提示已启用的插件可能立即运行新版代码。 (#3879)
- Person 的后台任务结果会在所依赖的其他任务处理完后继续回传。Studio 重启后可恢复等待中的结果，重试时会避免重复回传。 (#3869)
- 修复 Agent 管理因单个插件状态检查卡住而无法加载的问题。新建单聊时，即使可用性还在检查或检查失败，仍可选择内置 Ekko。 (#3874)
- 修复群聊中 Agent 交接后可能无法使用已配置 Provider 的问题。Hermes 和 Ekko 接手时会按发起者账号和接收 Agent 的 Profile 查找模型。 (#3875)
- 审批 Hermes 记忆写入时，按当前 Profile 的记忆配置检查容量限制和启用状态。 (#3872)
- 修复 Hermes 执行进程已退出时，重新连接会话可能误报失败的问题。查询会话状态时也会避免启动已退出的进程。 (#3867)
- 修复 Hermes 通过 Amazon Bedrock 连接模型时，可能因 TLS 初始化顺序而无法建立 HTTPS 连接的问题。 (#3878)

本版经发版 PR #3887 合入。

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `812df28`

发布时间：2026-11-20（7 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/812df28ad888d19101bbcb562e9c224eb95bda7d)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `909f22f`

发布时间：2026-11-20（1 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/909f22faf56d4df39816c92fcd774c834958d568)

*（原文，翻译暂不可用）*

20261120

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `7ebe25b`

发布时间：2026-11-20（7 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/7ebe25b857a5493b809cc53c5e6cc7f9c8211338)

*（原文，翻译暂不可用）*

2026-11-20

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.20-8695.decd237`

发布时间：2026-11-20（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.20-8695.decd237)

源提交：decd2375d0ab1c9f8177de23dcd44a3887fe7181

<details><summary>查看原文</summary>

Source commit: decd2375d0ab1c9f8177de23dcd44a3887fe7181

</details>

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.20-8695.decd237` | 正式版 | 2026-11-20 | 1 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.14` | 正式版 | 2026-11-20 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-20 | 1 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 1 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-20 | 1 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.329` | 正式版 | 2026-11-20 | 2 小时前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 2 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.31` | 正式版 | 2026-11-20 | 2 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1904` | 测试版 | 2026-11-20 | 3 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.20` | 正式版 | 2026-11-20 | 4 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-20 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-20 | 4 小时前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 5 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 6 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.29` | 正式版 | 2026-11-20 | 7 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-20 | 7 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-20 | 7 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-19 | 8 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611192234` | 正式版 | 2026-11-19 | 9 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-19 | 11 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.4` | 测试版 | 2026-11-19 | 13 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 13 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc02` | 测试版 | 2026-11-19 | 14 小时前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.0` | 正式版 | 2026-11-19 | 15 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 17 小时前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 17 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v53` | 正式版 | 2026-11-19 | 17 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.19.1-release` | 正式版 | 2026-11-19 | 18 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 19 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.0` | 正式版 | 2026-11-19 | 20 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `18-1.18` | 正式版 | 2026-11-19 | 21 小时前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 23 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 1 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.4` | 正式版 | 2026-11-19 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.3` | 正式版 | 2026-11-19 | 1 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-19 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.13.0` | 正式版 | 2026-11-18 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.10.0` | 正式版 | 2026-11-18 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `122-1.2.2` | 正式版 | 2026-11-18 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.3` | 正式版 | 2026-11-18 | 1 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 1 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.4` | 正式版 | 2026-11-18 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.6` | 正式版 | 2026-11-18 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-18 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `77-12.44.0-prod.01` | 正式版 | 2026-11-18 | 2 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-18 | 2 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 2 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-18 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-17_22-34` | 正式版 | 2026-11-17 | 2 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 2 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 2 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 3 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 3 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 3 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 3 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-16 | 4 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-7673e73` | 正式版 | 2026-11-16 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-16 | 4 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 4 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 4 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 4 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 4 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 4 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 4 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.6` | 测试版 | 2026-11-15 | 5 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 5 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 5 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 5 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 5 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 6 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 6 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 6 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 7 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 7 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 7 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 7 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 7 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 7 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 8 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 8 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 8 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 8 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 8 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 8 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 9 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 9 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 9 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 9 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 9 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 10 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 10 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 10 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 11 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 11 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 11 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 11 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 11 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 12 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 12 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 12 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 12 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 13 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 14 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 14 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 14 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 15 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 16 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 16 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 16 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 17 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 17 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 17 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 18 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 18 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 18 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 19 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 19 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 21 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 21 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 23 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 24 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 25 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 27 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 27 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 28 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 1 个月前 |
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
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 9 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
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