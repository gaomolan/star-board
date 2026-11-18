# ⭐ Star 动态看板

> 生成时间：2026-11-18 09:34:18 UTC ｜ 共 216 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（18）

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `a21b728`

发布时间：2026-11-18（41 分钟前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/a21b7288676113f7f7b183bcd75ccd0accfe3b51)

*（原文，翻译暂不可用）*

Add 102 Qure Color icons

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `4c6e9e1`

发布时间：2026-11-18（4 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/4c6e9e17068d16ef883124f51acd0e5aeb265ec2)

同步引擎

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `d31e8e3`

发布时间：2026-11-18（5 小时前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/d31e8e379ccf685f70090b6d37ce23bee15b897e)

fix(issue):解决用户非明确要求的Agent不确定性 fixes#32

---

### [uxgnod/yaf](https://github.com/uxgnod/yaf) `✅ 正式版` `v0.4.1`

发布时间：2026-11-18（6 小时前）｜ [查看 Release](https://github.com/uxgnod/yaf/releases/tag/v0.4.1)

*（原文，翻译暂不可用）*

> [!IMPORTANT]
> **强烈建议在 2026-11-20 前升级 / Recommended upgrade before November 20, 2026**
>
> Cloudflare 将于 **2026 年 11 月 20 日** 正式下线 `@cf/qwen/qwen3-30b-a3b-fp8`（`yaf` v0.2.0–v0.4.0 洞察功能的默认免费模型）。到期后继续请求该模型会直接返回 `HTTP 410 Gone (code 5028)`，导致洞察报告生成失败。
>
> Cloudflare is retiring `@cf/qwen/qwen3-30b-a3b-fp8` on **November 20, 2026**, after which requests to it will fail with `HTTP 410 Gone` (`5028`).

### 更新内容 / What's Changed

- **可选 Workers AI 洞察模型与废弃提醒（Selectable Workers AI insight model）**：
  - 在 **设置 › 洞察与搜索 › 洞察模型** 中点击「更换模型」，可从当前可用的免费套餐模型（如 `@cf/qwen/qwen3.8-27b`、`@cf/google/gemma-4-26b-a4b-it`、`@cf/zai-org/glm-4.7-flash`、`@cf/moonshotai/kimi-k2.5` 等）或 Paid 套餐模型（`@cf/deepseek-ai/deepseek-v4.1-flash-1017`、`@cf/zai-org/glm-5.3`）中选择，并支持按需开关思考模式（`enable_thinking`）。
  - **新老用户策略**：全新安装或首次启用洞察的用户默认使用 `@cf/qwen/qwen3.8-27b`（思考模式关闭）；已有存量洞察计划的老用户保持原有配置不变，并在侧栏、洞察页与设置页给出明确的下线提醒，由用户自行确认切换。
- **洞察报告增强（Insights improvements）**：
  - 报告正文（摘要、要点、追问）支持完整 Markdown 渲染（引用块、列表、行内代码与代码块）；
  - 每条笔记召回的相关历史笔记提升至 20 条，并由代码统计高频标签与未勾选待办直接提供给模型。
- **摘抄引用块渲染与标签识别优化（Excerpt quotes & tag linking）**：
  - Markdown 引用块（`>`）渲染为带悬挂引号与衬线字体的摘抄卡片，尾行以 `— ` 或 `——` 开头时自动作为右下角来源行展示；
  - 正文中的 `#tag` 仅在属于该 memo 的真实标签时才渲染为可点击链接（避免代码或正文中的 `#include` 等误匹配）。
- **文档与 CI**：
  - 中英文 README 补充 16 张功能演示截图与目录；新增 GitHub Actions 类型检查与构建工作流。

### 升级说明 / Upgrade Notes

- **Migrations**: none（无需执行数据库迁移）
- **Resources**: none（无新增 Cloudflare 资源）
- **Secrets**: none（无新增 Secret）
- **Action required（已开启洞察功能的存量用户）**：升级部署 `v0.4.1` 后，请打开 **设置 › 洞察与搜索 › 洞察模型**，点击 **更换模型**，从 `@cf/qwen/qwen3-30b-a3b-fp8` 切换至 **`Qwen 3.8 27B`** 或 **`Gemma 4 26B A4B`** 并保存。
- **升级步骤 / Upgrade procedure**: docs/AGENT-UPGRADE.md

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `77-12.44.0-prod.01`

发布时间：2026-11-18（5 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/77-12.44.0-prod.01)

*（原文，翻译暂不可用）*

XTQ 77 · X 12.44.0-prod.01

适配 X 12.44.0-prod.01。<br>
Supports X 12.44.0-prod.01.

从浏览历史打开帖子后，返回直接恢复历史列表及滚动位置，修复手势返回时的首页闪现。<br>
Returning from a post opened in Browsing History restores the list and scroll position without flashing the Home timeline.

修复自动翻译后回复原文开头多出被回复用户名的问题。<br>
Removes the extra reply-recipient username from the start of the original text shown with automatic translations.

修复头像原图下载失败。使用自定义命名或目录保存图片时直接下载。<br>
Fixes original avatar downloads. Images save directly with custom filenames or folders.

支持将已结束的未加密、连续 MPEG-TS 直播回放下载为 .ts 文件。<br>
Adds .ts downloads for ended broadcasts with continuous unencrypted MPEG-TS replays.

更新可选的媒体下载弹窗样式。<br>
Refreshes the optional media download dialog.

每次 X 更新后，我都会重新适配和实测。每一颗 Star 都是对我的鼓励！<br>
I adapt and test XTQ after each X update. Every Star is meaningful encouragement!

https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.72`

发布时间：2026-11-18（6 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.72)

上一发行版 v1.5.71。本版是 11 月 18 日两份用户日志的针对性修复，改动全部以「不影响正常用户」为前提：

**修复**
- 赚游戏币：服务端近期对任务明细查询/完成上报新增 appkey 校验，部分任务明细不带该参数导致「明细查询失败」——现在从闲鱼自己的请求里自动学习每个任务的 appkey 并在上报时补齐；学不到的任务保持原有行为，不硬编码任何值
- 地图掷骰：报「位置不一致」（LOCATION_NOT_MATCH）时自动重新拉取地图状态再重试（前进骰最多 5 次、背包骰最多 3 次），该错误不消耗骰子，不再因此中断跑批
- 冷启动首轮任务：少数安卓 16 机型刚打开闲鱼自动跑任务时撞上网络通道未就绪窗口导致首轮全败——首轮现在会等通道确认可用后再开跑（最多顺延 90 秒），通道正常时行为与原来完全一致，其他机型零感知

**新增**
- 关于页「支持一下」：查看并保存赞赏码到相册

**安装**
覆盖安装即可，签名未变，LSPosed 勾选状态保留。

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-18（41 分钟前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.13.6`

发布时间：2026-11-18（7 分钟前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.13.6)

**简体中文** · English

0.13.6 改善了 Windows 编辑器的窗口操作，并修复了新建批注时保存提示可能看不到的问题。

- **最大化时保留任务栏（#77）**。Windows 编辑器右上角的窗口按钮现在用于最大化和还原。需要沉浸式全屏时可按 `F11`，也可按 `Esc` 退出全屏。
- **恢复窗口后再询问是否保存（#78）**。编辑器最小化时按 `Alt + Shift + 1` 新建批注，会先恢复窗口，再让你选择保存、放弃或取消。取消会保留现有图片和批注。

---

<details><summary>查看原文</summary>

## English

0.13.6 improves the Windows editor’s window controls and makes the save prompt visible when starting a new annotation from a minimized window.

- **Keep the taskbar visible when maximized (#77).** The Windows editor’s top-right window control now maximizes or restores the window. Press `F11` for full screen or `Esc` to exit it.
- **Restore the editor before prompting to save (#78).** Pressing `Alt + Shift + 1` while minimized restores the editor, then offers to save, discard, or cancel if there are unsaved changes. Cancel keeps your current image and annotations.

* fix: Windows 窗口最大化与新建批注唤醒（0.13.6）

</details>

---

### [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) `🧪 测试版` `v4.30.0-beta.1`

发布时间：2026-11-18（4 小时前）｜ [查看 Release](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.0-beta.1)

## [4.30.0-beta.1] - 2026-11-18

**本版本为 Beta 测试版，可能存在不稳定或兼容性问题，建议先在测试环境验证。本次涉及对话数据库、Agent 配置和会话设置迁移。升级前请备份数据与配置；回退旧版需同时恢复升级前备份。**

### 自 v4.30.0-alpha.1 以来的更新

- 用户追加指令（Steering）时，自动将等待中的工具调用移至后台任务，前台继续处理新输入。 (#11142)
- 修复 QQ 官方群聊流式回复被合并的问题。 (#11229)
- QQ 官方适配器支持获取私聊用户名字，群聊显示名称优先使用群内用户昵称。 (#11184)
- 插件 Views 能力升级：ChatUI 新增分页工作台与常驻插件视图，支持从「＋」打开视图、拖动调整宽度、全屏以及按会话恢复标签页和布局。 (#11218)
- 插件 Views 能力升级：插件可在聊天消息内展示交互式 HTML 组件，通过命令、消息处理器或模型工具创建，并处理用户操作；其他平台保留文本回退。 (#11179)
- 插件 Views 能力升级：插件视图统一在 `metadata.yaml` 的 `views` 中声明。 (#11218)
- ChatUI 支持语音转写为可编辑草稿；ChatUI 内模型配置页上方增加「对话 / 语音转文字 / 文字转语音」分类入口。 (#11170)
- 将聊天推理侧栏改为消息内可折叠的运行详情，分组展示思考、工具调用与中间回复；后端持续运行时，刷新或重连可恢复正在执行的对话并保留后续回复。 (#11166)
- 支持 Gemini 4 系列的推理强度配置，完善预览模型和请求参数兼容性。 (#11219)
- 减少上下文 Token 估算与截断的重复计算，合并会话元数据与幂等性查询，优化性能。 (#11167, #11199)
- 定时任务和后台任务唤醒时，仅通过显式消息工具发送通知，避免额外自动发送完成摘要。 (#11198)
- 保留 OpenRouter 非流式回复中的推理详情。 (#11168)
- 修复 Gemini 历史消息中的 URL 音频处理，并保留 SDK 3.4 下的自定义 User-Agent。 (#11143, #11196)
- DashScope TTS 支持 Qwen-Audio-TTS。 (#10495)
- System One 布尔判断支持可选的真假判定条件，修复部分兼容端点连接测试返回 HTTP 400 的问题。 (#11062)
- 修复切换聊天会话时欢迎页闪现的问题，并移除已弃用的 VoceChat 图标引用。 (#11182, #11186)
- 测试配置与本地 AstrBot 数据隔离，完善 Windows 数据库清理，并在项目交付测试中显式禁用 Git 签名。 (#11231, #11222)
- 更新插件开发文档中的 QQ 群信息。 (#11178)

### alpha.1 主要更新

- 将会话后端迁移到事件溯源方式，减少重复上下文写入和部分写放大，优化存储性能；增量保存消息与工具调用，完善执行中断后的历史处理。 (#10077, #11158, #11162)
- 引入新的 Agent 运行时模型。插件可通过 `ctx.agent.run_turn()` 唤起 Agent turn。 (#10934, #10936, #11052, #11148, #11153)
- 重构子代理为具有独立上下文的后台任务，支持通用与专用 Agent、追加指令和结果回传。入口由侧边栏移至 **配置文件 → AI → 能力 → 子代理**，按配置文件管理。 (#11053)
- 将自定义规则与会话管理统一至 **配置文件 → 管理会话配置映射**，支持基础配置与字段覆盖、批量编辑和恢复继承；模型指令与页面共用同一份设置。 (#11097)
- 新增 Windows AppContainer 本机沙盒，支持工作区隔离、代码执行与联网控制。 (#10466)
- 新增 DeepSeek 语音识别与语音合成提供商。 (#11118)
- 新增 OpenAI Decisions 判断模型，支持选择、布尔判断与评分。 (#10968)
- **欢迎页 → 总览**：展示每日用量、系统资源及机器人异常。 (#11100)
- 支持在外观设置中将聊天入口放入侧边栏。 (#11090)
- 升级 Markdown 渲染，按需加载聊天与语法高亮资源。 (#11138)
- 插件配置支持可折叠分组，并可声明默认收起状态。 (#11067)
- 插件页面可获取当前主题颜色及其变化。 (#11046)
- 重

---

### [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) `📝 提交` `af24cae`

发布时间：2026-11-18（7 小时前）｜ [查看提交](https://github.com/freestylefly/awesome-gpt-image-2/commit/af24cae98d95cc308260b1d637fb1227f9a6e5ca)

*（原文，翻译暂不可用）*

docs: refresh APIXO sponsor assets and copy

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-18（5 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `3227f94`

发布时间：2026-11-18（5 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/3227f945f33b0d53245f9f06820873d23c2feab0)

添加 动动乐园 (#1865)

---

### [KaringX/clashmi](https://github.com/KaringX/clashmi) `🧪 测试版` `v1.0.33.1902`

发布时间：2026-11-18（6 小时前）｜ [查看 Release](https://github.com/KaringX/clashmi/releases/tag/v1.0.33.1902)

*（原文，翻译暂不可用）*

1. Update core

ios appstore: https://apps.apple.com/us/app/clash-mi/id6744321968

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `0126b30`

发布时间：2026-11-18（31 分钟前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/0126b300308f359813b217980aa4b638fe5753b9)

更新免费查档王社工库

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `52e26c4`

发布时间：2026-11-18（0 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/52e26c4052b093d8bdaebb166b97d4080beabba5)

*（原文，翻译暂不可用）*

feat(rules): add direct domain ygdj17.com by Rule-Bot (from Rule-Bot Client)

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `a6e1a66`

发布时间：2026-11-18（2 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/a6e1a66319242331d7f2c3d692fbb474f3107a87)

*（原文，翻译暂不可用）*

20261118

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.18-8678.e910c76`

发布时间：2026-11-18（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.18-8678.e910c76)

*（原文，翻译暂不可用）*

Source commit: e910c76a44025e6ff7338fa14bd373477ae8c5f9

---

### [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) `✅ 正式版` `v2.5.3`

发布时间：2026-11-18（43 分钟前）｜ [查看 Release](https://github.com/ZCShou/GoGoGo/releases/tag/v2.5.3)

- 新增收藏重命名：长按选中一条位置或线路收藏，即可通过菜单修改名称，并同步更新历史记录。
- 优化收藏管理：位置与线路统一展示，显示收藏数量，改善搜索、多选及返回操作体验。
- 新增线路往复播放，可在单次、往复和循环模式之间切换，主界面与悬浮摇杆同步显示播放模式。
- 播放控制面板支持折叠与展开，减少地图遮挡。
- 调整地图搜索：输入完成后点击键盘搜索键提交，减少输入过程中的重复请求；完善额度不足、服务不可用等提示。
- 优化页面切换，避免切换到其他标签后地图被反复销毁和重建。
- 完善分身创建与重建流程：各定制使用独立签名，保留创建草稿，改善权限校验、更新引导及删除提示。
- 登录和注册增加协议勾选确认，优化人机验证加载体验，退出登录增加二次确认。
- 统一工具栏、空状态和页面间距，改善消息中心与反馈记录的刷新和加载提示。

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-18 | 0 分钟前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.6` | 正式版 | 2026-11-18 | 7 分钟前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-18 | 31 分钟前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-18 | 41 分钟前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-18 | 41 分钟前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 43 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.18-8678.e910c76` | 正式版 | 2026-11-18 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-18 | 2 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 4 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-18 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-18 | 5 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `77-12.44.0-prod.01` | 正式版 | 2026-11-18 | 5 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-18 | 5 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-18 | 5 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1902` | 测试版 | 2026-11-18 | 6 小时前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 6 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.72` | 正式版 | 2026-11-18 | 6 小时前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-18 | 7 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-18 | 9 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.28` | 正式版 | 2026-11-17 | 10 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-17 | 10 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611172234` | 正式版 | 2026-11-17 | 10 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-17_22-34` | 正式版 | 2026-11-17 | 11 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.3` | 测试版 | 2026-11-17 | 14 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v52` | 正式版 | 2026-11-17 | 16 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-17 | 16 小时前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 17 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-17 | 19 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `121-1.2.1` | 正式版 | 2026-11-17 | 19 小时前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 21 小时前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.14.8` | 正式版 | 2026-11-17 | 22 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.328` | 正式版 | 2026-11-17 | 23 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 1 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.14.0` | 正式版 | 2026-11-17 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.1` | 正式版 | 2026-11-17 | 1 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.8` | 正式版 | 2026-11-17 | 1 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.12.0` | 正式版 | 2026-11-16 | 1 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 1 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 1 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.16.3-release` | 正式版 | 2026-11-16 | 1 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3.4-beta` | 测试版 | 2026-11-16 | 1 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-16 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-16 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc01` | 测试版 | 2026-11-16 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-16 | 2 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-7673e73` | 正式版 | 2026-11-16 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-16 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.19` | 正式版 | 2026-11-16 | 2 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `cli-v4.9.2` | 正式版 | 2026-11-16 | 2 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 2 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 2 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.3` | 测试版 | 2026-11-15 | 3 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 3 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.6` | 测试版 | 2026-11-15 | 3 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 3 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 3 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 3 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 4 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 4 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 4 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 4 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 5 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 5 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 5 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 5 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 5 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 5 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 5 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 5 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 5 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 6 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 6 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 6 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 6 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 6 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 6 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 6 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 7 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 7 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 7 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 7 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 7 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 8 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 8 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 8 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 9 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 9 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 9 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 9 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 9 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 10 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 10 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 10 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 11 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 11 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 11 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 12 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 12 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 12 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 13 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 14 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 14 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 14 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 14 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 14 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 15 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 15 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 15 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 16 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 16 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 16 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 17 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 17 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 19 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 19 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 22 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 22 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 23 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 25 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 25 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 26 天前 |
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
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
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
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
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