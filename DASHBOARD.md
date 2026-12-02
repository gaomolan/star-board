# ⭐ Star 动态看板

> 生成时间：2026-12-02 12:07:53 UTC ｜ 共 226 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（31）

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `064d26a`

发布时间：2026-12-02（15 分钟前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/064d26adb4b17d25081c16bbfbf0b685e18fa3ad)

*（原文，翻译暂不可用）*

Housekeeping

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `skill-v4.13.0`

发布时间：2026-12-01（13 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.13.0)

- **更安全地保存报告。** 审核和批评将报告的详细信息写入文件而不是命令行，因此页面文本永远不会到达您的 shell。感谢@MehdiDilypse 的报告。

- **记住的评论。** 评论列出了每个发现，当您再次评论同一页面时，它会显示自上次运行以来发生的更改。

<details><summary>查看原文</summary>

- **Safer saved reports.** Audit and critique write a report's details to a file instead of the command line, so page text never reaches your shell. Thanks to @MehdiDilypse for reporting it.

- **Critiques that remember.** A critique lists every finding, and when you critique the same page again it shows what changed since the last run.

</details>

---

### [leemysw/yovoice](https://github.com/leemysw/yovoice) `✅ 正式版` `v0.10.0`

发布时间：2026-12-01（22 小时前）｜ [查看 Release](https://github.com/leemysw/yovoice/releases/tag/v0.10.0)

## [0.10.0] - 2026-12-01

### 英语

- 新语音模型 CosyVoice 3 (0.5B, Q8 2.26 GB)：克隆中文、英语、日语、韩语、德语、西班牙语、法语、意大利语、俄语和粤语的参考语音。添加参考文字记录以更接近原文，或编写诸如“请用广东话表达。”之类的传递指令来改变方言、情感或节奏。速度位于​​“高级”下。
- 推理引擎升级至audio.cpp v0.9.7（CosyVoice 3 所需）。 Linux 版本再次在 Ubuntu 24.04 和其他具有 glibc 2.38 或更高版本的系统上运行，并且“.deb”现在声明了该要求，因此“apt”预先拒绝旧系统。单击“设置”>“推理引擎”中的“升级到 v0.9.7”；已下载的模型无需再次下载。
- 模型下载排队：在下载另一个模型时单击“下载”会将其添加到队列中，并且可以暂停或取消排队的下载。
- 报告问题：应用程序或引擎意外停止后，yovoice 会在下次启动时报告该问题。设置 › 日志 › 报告问题导出包含引擎错误输出和系统崩溃报告的诊断包，并打开预先填写的 GitHub 问题。
- macOS 和 Windows 通过每个版本发布的小文件而不是 GitHub API 检查更新，因此达到 GitHub 每小时限制的共享网络不再无法更新。
- 新的人工智能服务OpenCode Zen（按需付费）和OpenCode Go（订阅）；模型列表仅显示网关指定时所选协议可以调用的模型。
- 歌词未对齐的歌曲在播放器栏中显示对齐歌词；如果对齐模型丢失，则会打开“设置”来下载它。
- Windows：标题栏、菜单和本机对话框遵循活动主题，包括深色主题和系统外观更改，并且启动时不会出现白色闪烁。
- 修复：转录到 MIDI 现在表示未识别任何音符，而不是报告无法读取的 MIDI 文件。

### 简体中文

- 新增语音模型 CosyVoice 3（0.5B，Q8 2.26 GB）：克隆参考音色，支持中、英、日、韩、德、西、法、意、对照和粤

<details><summary>查看原文</summary>

## [0.10.0] - 2026-12-01

### English

- New voice model CosyVoice 3 (0.5B, Q8 2.26 GB): clones a reference voice in Chinese, English, Japanese, Korean, German, Spanish, French, Italian, Russian and Cantonese. Add the reference transcript to stay closer to the original, or write a delivery instruction such as "请用广东话表达。" to change dialect, emotion or pace. Speed is under Advanced.
- Inference engine upgraded to audio.cpp v0.9.7 (required by CosyVoice 3). The Linux build works again on Ubuntu 24.04 and other systems with glibc 2.38 or later, and the `.deb` now declares that requirement so `apt` refuses older systems up front. Click Upgrade to v0.9.7 in Settings › Inference engine; downloaded models do not need downloading again.
- Model downloads queue up: clicking Download while another model is downloading adds it to the queue, and queued downloads can be paused or cancelled.
- Report a problem: after the app or engine stops unexpectedly, yovoice offers to report it on next launch. Settings › Logs › Report a problem exports a diagnostics package with the engine's error output and system crash reports, and opens a pre-filled GitHub issue.
- macOS and Windows check for updates through a small file published with each release instead of the GitHub API, so shared networks that hit GitHub's hourly limit no longer fail to update.
- New AI services OpenCode Zen (pay as you go) and OpenCode Go (subscription); the model list only shows models the selected protocol can call when the gateway says so.
- Songs with unaligned lyrics show Align lyrics in the player bar; if the alignment model is missing, it opens Settings to download it.
- Windows: the title bar, menus and native dialogs follow the active theme, including dark themes and system appearance changes, and launch without a white flash.
- Fixes: Transcribe to MIDI now says no notes were recognized instead of reporting an unreadable MIDI file.

### 简体中文

- 新增语音模型 CosyVoice 3（0.5B，Q8 2.26 GB）：克隆参考音色，支持中、英、日、韩、德、西、法、意、俄语和粤

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `a4af5ac`

发布时间：2026-12-02（29 分钟前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/a4af5ac64660284ed91c29a45bc66125fadf2b98)

AGENTS.md：按措辞删正文的规则要测同样措辞的正文句子

---

### [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) `✅ 正式版` `backup-2026-12-01_22-36`

发布时间：2026-12-01（13 小时前）｜ [查看 Release](https://github.com/HenryChiao/MIHOMO_YAMLS/releases/tag/backup-2026-12-01_22-36)

*（原文，翻译暂不可用）*

##  Auto Backup
>  **Time:** 2026-12-01_22-36
>  **This release contains configs from:** THEYAMLS, THEINI, THEOPENCLASH

###  YAML 配置目录 (THEYAMLS)
| Path | Size |
| :--- | :--- |
| `Smart_Mode/echs-top/mihomo_smart.yaml` | 15.1 KB |
| `Smart_Mode/liandu2024/clash-all-fallback-smart.yaml` | 18.2 KB |
| `Smart_Mode/liandu2024/clash-all-smart.yaml` | 15.1 KB |
| `Smart_Mode/liandu2024/clash-fallback-smart-std.yaml` | 17.7 KB |
| `Smart_Mode/HenryChiao/MihomoSmartAIO.yaml` | 30.2 KB |
| `Smart_Mode/HenryChiao/MihomoSmartProMax.yaml` | 23.6 KB |
| `Smart_Mode/HenryChiao/MihomoSmartProPlus.yaml` | 24.1 KB |
| `Smart_Mode/HenryChiao/THESmart.yaml` | 37.3 KB |
| `Smart_Mode/edison/OneSmartProMCX.yaml` | 37.9 KB |
| `Smart_Mode/qichiyuhub/smart.yaml` | 13.7 KB |
| `Smart_Mode/666OS/OneSmart_Config.yaml` | 20.1 KB |
| `Smart_Mode/666OS/OneSmart_Lite_Config.yaml` | 12.4 KB |
| `Mobile_Modules/AkashaProxy/config.yaml` | 32.6 KB |
| `Mobile_Modules/ClashMix/config.yaml` | 5.6 KB |
| `Mobile_Modules/Surfing/config.yaml` | 18.9 KB |
| `Mobile_Modules/BoxProxy/config.yaml` | 4.2 KB |
| `Official_Examples/Metacubex/geox_config.yaml` | 5.1 KB |
| `Official_Examples/Metacubex/rule-set_config.yaml` | 7.7 KB |
| `General_Config/YiXuanZX/mihomo.yaml` | 6.2 KB |
| `General_Config/SHICHUNHUI88/Clash-Airport.yaml` | 17.5 KB |
| `General_Config/SHICHUNHUI88/us_la.yaml` | 18.5 KB |
| `General_Config/lvbibir/mihomo.yaml` | 15.7 KB |
| `General_Config/bgpeer/Clashmi-fx.yaml` | 19.6 KB |
| `General_Config/bgpeer/Clashmi.yaml` | 20.3 KB |
| `General_Config/echs-top/mihomo.yaml` | 14.6 KB |
| `General_Config/liandu2024/clash-all-fallback.yaml` | 17.2 KB |
| `General_Config/liandu2024/clash-fallback-all.yaml` | 18.6 KB |
| `General_Config/liandu2024/clash-fallback-dialer.yaml` | 16.3 KB |
| `General_Config/liandu2024/clash-fallback-std.yaml` | 17.3 KB |
| `General_Config/liandu2024/clash-fallback.yaml` | 15.9 KB |
| `General_Config/sfssup/mihomo.yaml` | 23.1 KB |
| `General_Config/HenryChiao/Mihomo

---

### [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) `✅ 正式版` `v3.0.0`

发布时间：2026-12-01（21 小时前）｜ [查看 Release](https://github.com/soranerai/vpnhide_next/releases/tag/v3.0.0)

### 添加
- 为严格的接口索引转储、网桥、邻居、统计数据和 ethtool 探针添加了极端诊断。
- 添加了极端套接字和 netlink 接口索引诊断。

### 已更改
- kmod：为接口索引、ioctl、套接字、路由、网桥和 ethtool 探针添加 QEMU 回归覆盖，具有可见和缺失的接口控制以及针对不支持的 API 的显式跳过。从 5.10 到 6.18 的八个 Android GKI 配置文件完成了扩展套件，没有失败或内核崩溃；模块元数据设置为 3.0.0 (versionCode 30000)。
- kpatch：在 QEMU 中为 GKI 和旧内核运行共享接口索引回归套件，带有 fwmark 和 IPv6 任播装置、目标/非目标控制和显式不支持的 API 跳过。所有八个 GKI 和四个旧配置文件均完成了受支持的检查，没有失败或内核恐慌；树内模块元数据设置为 3.0.0 (versionCode 30000)。
- kpatch：扩展路由、流量控制、套接字、统计、netconf 和严格转储​​挂钩的结构注入器测试，包括重复的应用程序和特定于内核的清理和锁定路径。 QEMU 运行程序可以使用缓存的 Alpine 包来提供 Python 和网络工具，而无需通过来宾网络安装它们。

### 已修复
- 在 TCP_INFO VPN 检测检查中忽略接收 MSS。
- kmod：防止点和严格转储​​接口索引探针通过 RTM_GETADDR、RTM_GETADDRLABEL、RTM_GETNEIGH、RTM_GETMDB、桥 FDB 查找和流量控制 qdisc、类和过滤器查询暴露隐藏设备。过滤 ethtool generic-netlink 设备转储并保留可见接口和缺失索引控件。
- kmod：对 RTM_GETSTATS 和 IPv4/IPv6 RTM_GETNETCONF 隐藏 VPN 接口，包括转储、点查询和带有空统计掩码的请求。还可以过滤 IPv6 多播和任播地址转储，并为隐藏接口返回与内核版本相应的错误。
- kmod：标准化 ioctl 接口

<details><summary>查看原文</summary>

### Added
- Added extreme diagnostics for strict interface-index dumps, bridge, neighbour, statistics, and ethtool probes.
- Added extreme socket and netlink interface-index diagnostics.

### Changed
- kmod: add QEMU regression coverage for interface-index, ioctl, socket, routing, bridge and ethtool probes, with visible and missing interface controls and explicit skips for unsupported APIs. The eight Android GKI profiles from 5.10 through 6.18 completed the expanded suite without failures or kernel panics; module metadata is set to 3.0.0 (versionCode 30000).
- kpatch: run the shared interface-index regression suite in QEMU for both GKI and legacy kernels, with fwmark and IPv6 anycast fixtures, target/non-target controls and explicit unsupported-API skips. All eight GKI and four legacy profiles completed their supported checks without failures or kernel panics; the in-tree module metadata is set to 3.0.0 (versionCode 30000).
- kpatch: extend structural-injector tests for route, traffic-control, socket, statistics, netconf and strict-dump hooks, including repeated application and kernel-specific cleanup and locking paths. The QEMU runner can use cached Alpine packages to provide Python and networking tools without installing them over the guest network.

### Fixed
- Ignore receive MSS in the TCP_INFO VPN detection check.
- kmod: prevent point and strict-dump interface-index probes from exposing hidden devices through RTM_GETADDR, RTM_GETADDRLABEL, RTM_GETNEIGH, RTM_GETMDB, bridge FDB lookups and traffic-control qdisc, class and filter queries. Filter ethtool generic-netlink device dumps and preserve the visible-interface and missing-index controls.
- kmod: hide VPN interfaces from RTM_GETSTATS and IPv4/IPv6 RTM_GETNETCONF, including dumps, point queries and requests with an empty statistics mask. Filter IPv6 multicast and anycast address dumps as well, and return the kernel-version-appropriate error for a hidden interface.
- kmod: normalize ioctl interface

</details>

---

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.77`

发布时间：2026-12-01（20 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.77)

*（原文，翻译暂不可用）*

上一发行版 v1.5.76。

**本版改「做任务赚游戏币」的渠道任务：把分层任务链接上，把「去闲鱼币频道逛一逛」换成真正的协议接口。**

### 一、查询带协议版本，分层任务才下发

`mtop.taobao.idle.mini.game.task.channel.query` 的请求体加 `taskProtocolVersion=2`。不带这个字段，服务端只回单层老任务，「消了还想消 / 夜市消不停」的分层链整条看不到。

同一账号同一分钟对比：v1 清单只有 `消了还想消玩1关`、`夜市消不停玩1关`（level，已完成）；v2 清单换成 `消除20次`（action/eliminate_group/20），做完再解锁 `消除30次`（30）、`玩1关`（level/1），每层 300 游戏币。

### 二、分层字段必须原样回传

`detail.query / complete / award` 三个接口统一带 `activityId / taskStage / taskPeriod / taskBusinessDate / taskPeriodType`，缺任一回 `TASK_LAYER_UNAVAILABLE::分层任务暂不可用`。代码里集中在一个 `copyLayer()` 里补，不再散落。

### 三、「去闲鱼币频道逛一逛」换接口

旧实现是 `revisit.complete` 轮询三个 sourceId（zhurukou / TASK_RECOMMEND / desktop_shortcut）+ 不行再起 WebView 发 CLK 埋点。实测这两个都不翻状态：`revisit` 回 `result:true` 但任务仍 `ACCEPTED`。

真实入口是 `mtop.taobao.idle.mini.game.task.channel.complete`，App 点「去完成」那一瞬间由频道页 JSAPI 发出，先于 H5 首屏：

```json
{"reportId":"click-1796138542334-fbe504xtbct","taskId":"1047273460"}
```

回包 `{"completed":true,"currentValue":1,"targetValue":1,"taskStatus":"AWARD"}`。服务端按 taskId 幂等，复打回 `idempotent:true`，所以首发没回就重发一次。命中后直接 `task.award`，实测 `rewardAmount=100`。整条 WebView 链已删除。

### 四、一轮连推三层

渠道任务块包进 `for (pass < 3)`：每层做完立即重拉清单，有新任务就继续，本轮没有新增领奖就退出，不空转。

### 验证（有线设备 4c21710a，2026-12-01）

```text
stage2 1047278078 消了还想消消除30次  complete → AWARD → award 300  COMPLETE
stage2 1047274265 夜市消不停消除30次  complete → AWARD → award 300  COMPLETE
stage3 1047273486 消了还想消玩1关     complete → AWARD → award 300  COMPLETE
stage3 1047271099 夜市消不停玩1关     complete → AWARD → award 300  COMPLETE
channel_click 1047273460 去闲鱼币频道逛一逛  channel.complete → AWARD → award 100  COMPLETE
```

余额 40450 → 42250，当天六层任务合计 +1800 游戏币。模块侧请求体已确认带版本：

```text
2026-12-01 23:42:46.525 {"fishAdCode":"500107","gps":"29.524282,106.471321","taskProtocolVersion":2}
```

`compat_gate` 通过（存量 77 条未变动）；`release_audit` 源码 + APK 双扫 CLEAN。

### 安装

覆盖安装即可，签名未变，LSPosed 勾选状态保留。`versionName 1.5.77` / `versionCode 58`。

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.11`

发布时间：2026-12-01（16 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.11)

**简体中文** · English

# EditHere 0.14.11

English

- 修复桌面端复制粘贴或拖放图片时误报「图片尺寸超出限制」的问题：拆分未知格式、无法读取、尺寸超限与文件体积超限四类错误，支持按内容优先识别与扩展名格式提示，并在解码前后执行硬限额校验与合理提升 Qt 6 图像分配上限。
- 工作台对浏览器可解码但原生解码拒绝的图片格式支持单次 PNG 转码导入，并在剪贴板文件导入安全失败时自动回退原生剪贴板位图读取。
- 补齐 C++ 与前端工作台回归测试、翻译文件及发版清单校验。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.11

简体中文

- Fixed desktop image paste and drag-and-drop falsely reporting "Image dimensions exceed the limit": separated unknown format, unreadable image, dimension limit, and file size limit errors; added content-first format detection with extension hint fallback, pre- and post-decode hard limit enforcement, and an updated Qt 6 image allocation limit.
- Desktop workbench now transcodes browser-decodable images to PNG once on explicit native decode rejection, and safely falls back to native clipboard bitmap paste when clipboard file import fails cleanly.
- Added C++ and frontend workbench regression tests, updated translations, and verified packaging invariants.

* test: set explicit language for update source regression
* release: EditHere 0.14.7
* release: EditHere 0.14.8
* release: EditHere 0.14.10
* Fix desktop image import limit errors and release 0.14.11

</details>

---

### [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) `📝 提交` `614c73c`

发布时间：2026-12-02（6 小时前）｜ [查看提交](https://github.com/bilibili/Index-Translate/commit/614c73cba3889a62defbab6c1a816bb00f7b17b2)

*（原文，翻译暂不可用）*

Merge pull request #35 from Bhanubathini2002/fix/max-tokens-4096-19

---

### [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) `✅ 正式版` `v4.30.0`

发布时间：2026-12-01（19 小时前）｜ [查看 Release](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.0)

## [4.30.0] - 2026-12-01

### 升级说明

- 升级前建议备份数据与配置。本版涉及对话存储、Agent、会话设置、工具/技能设置和按钮回调的数据存储迁移。升级后如果回退到旧版本，会出现对话内容消失（但并未丢失，升级回 v4.30.0 即可恢复）等问题。
- 按照计划，AstrBot 在 v4.30.0 开始强制要求解释器版本 >= Python 3.12。(#11469)
- MCP 工具名称统一为 `mcp__<server>__<tool>` 以防止和其他 tool 冲突。如果您之前修改了 MCP Tool 的权限、启停状态等配置，可能需要在升级后重新配置。(#11408, #11460)

### Agent 相关主要更新

- 重构 Agent 的会话存储方式为事件溯源，以减少重复上下文写入和部分写放大，优化存储性能。(#10077, #11158, #11162)
- 引入新的 Agent 运行时模型。插件可通过 `ctx.agent.run_turn()` 唤起 Agent turn。 (#10934, #10936, #11052, #11148, #11153)
- 重构子代理为具有独立上下文的后台任务，支持通用与专用 Agent、追加指令和结果回传。入口由侧边栏移至 **配置文件 → AI → 能力 → 子代理**，按配置文件管理。 (#11053)
- 将自定义规则与会话管理统一至 **配置文件 → 管理会话配置映射**，支持基础配置与字段覆盖、批量编辑和恢复继承；模型指令与页面共用同一份设置。 (#11097)
- 移除默认的工具调用提示词。 (#11152)
- 新增 Windows AppContainer 本机沙盒，支持工作区隔离、代码执行与联网控制。 (#10466)
- 完善运行中追加输入（Steering）的保存与继续执行。 (#11141)
- AstrBot 管理员可编辑当前群组内的未来任务。 (#11242)
- 优化上下文压缩算法，按完整用户轮次截断上下文，保留相应工具调用与结果、系统消息和当前任务，避免拆断历史。 (#11316)
- 修复子代理在 `skills_like` 模式下拿到不可执行工具的问题，保留主 Agent 选定的运行时工具。 (#11335, #11408)
- 修复使用 `/reset` 重置会话后重复发送分段回复的问题。 (#11373)

### 管理面板与 ChatUI 主要更新

- 新增系统语言设置，位于 **配置文件 → 平台与消息 → 通用 → 系统语言**。机器人的相关系统回复的语言将会随之切换。（也提供了 `await ctx.get_locales()` 接口供插件进行国际化） (#11254)
- 优化管理面板的 UI 效果。(#11107, #11090, #11102)
- 追踪页展示实际某个 UMO 路由到的实际配置文件名称。 (#11483)
- 新增首次启动的配置引导。(#10329)
- ChatUI 支持语音转写为可编辑草稿，也可直接录制并发送语音消息。(#11170)
- ChatUI 的模型配置页增加「对话 / 语音转文字 / 文字转语音」分类入口。 (#11170)
- 将聊天推理侧栏改为消息内可折叠的运行详情，分组展示思考、工具调用与中间回复。(#11166)
- 优化 ChatUI 的断网、刷新等情况的恢复稳定性。刷新或重连可恢复正在执行的对话并保留后续回复。(#11166, #11282)
- 修复切换聊天会话时欢迎页闪现的问题。 (#11182)
- **欢迎页 → 总览**：展示每日用量、系统资源及机器人异常。 (#11100)
- 支持在外观设置中将 ChatUI 入口放入侧边栏。在 **设置 → 外观**中设置。放入侧栏后，打开 ChatUI 会有双侧栏效果。(#11090, #11192)
- 升级 Markdown 渲染，按需加载聊天与语法高亮资源。 (#11138)
- 修复 Firefox 浏览器中聊天历史滚动跳动的问题。 (#11036)
- 修复编辑模型配置时预览与能力标识不一致的问题。 (#10792)
- ChatUI 优化显示错误卡片，展示模型配置、连接及运行错误。 (#11259)
- 按钮回调数据库读写移至工作线程，避免阻塞各平台事件循环，并清理过期回调；修复分块上传清理产生未等待协程的问题。 (#11282)
- ChatUI 侧栏可拖动调整宽度，双击恢复默认；修正侧栏分隔线在工具栏下方的位置。 (#11485, #11489)
- 双击 ChatUI 顶栏对话标题可原地重命名；模型按钮

<details><summary>查看原文</summary>

## English

**Back up your data and configuration before upgrading. This release migrates conversation storage, Agents, session settings, tool/skill settings, and button callback storage. Downgrading requires restoring a pre-upgrade backup.**

### Upgrade notes

- As planned, AstrBot requires Python 3.12 or later starting with v4.30.0. (#11469)
- MCP tools now use the naming scheme `mcp__<server>__<tool>` to avoid conflicts with other tools. If you previously customized MCP tool permissions, enabled/disabled states, or related settings, you may need to configure them again after upgrading. (#11408, #11460)

### Agent highlights

- Rebuild Agent conversation storage around event sourcing to reduce duplicate context writes and some write amplification, improving storage performance. (#10077, #11158, #11162)
- Introduce a new Agent runtime model. Plugins can invoke an Agent turn through `ctx.agent.run_turn()`. (#10934, #10936, #11052, #11148, #11153)
- Rebuild subagents as background tasks with independent context, supporting general-purpose and specialized Agents, follow-up instructions, and result delivery. Move management from the sidebar to **Config → AI → Capabilities → Subagents**, with per-profile settings. (#11053)
- Merge Custom Rules and Session Management into **Config → Manage session mappings**, supporting base profiles, field overrides, batch editing, and restored inheritance. Model commands and the editor share the same settings. (#11097)
- Remove the default tool-call instructions. (#11152)
- Add a native Windows AppContainer sandbox with workspace isolation, code execution, and network controls. (#10466)
- Improve persistence and continuation of inputs added during execution (Steering). (#11141)
- Allow AstrBot administrators to edit upcoming tasks in the current group. (#11242)
- Improve context compression by truncating complete user turns, retaining their tool calls and results, system messages, and the current task without splitting h

</details>

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `🧪 测试版` `v7.4.6.7-beta`

发布时间：2026-12-02（4 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.6.7-beta)

---

## 更改/更新内容

- 修复：通过选定的代理路由 Windows Mini Apps (7217e326)
- 杂务：准备版本7.4.6.6 (6aad51e7)
- 修复：删除紧邻指针下方保存的 GIF (b25b1a4b)

<details><summary>查看原文</summary>

---

## Changes / 更新内容

- fix: Route Windows Mini Apps through the selected proxy (7217e326)
- chore: Prepare version 7.4.6.6 (6aad51e7)
- fix: Remove saved GIFs immediately under the pointer (b25b1a4b)

</details>

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.15.7`

发布时间：2026-12-02（3 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.15.7)

*（原文，翻译暂不可用）*

Douzy 最新版 / Latest Douzy release

Douzy Desktop 0.15.7

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- **本版未签名**，首次启动会被系统拦截，这是预期行为：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：每次升级后 macOS 都可能询问是否允许 Douzy 访问「douyin-downloader-desktop Safe Storage」，
    请选「始终允许」。误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
d920aa53411110441cf108efbcd435670485bff02dd99948bb6abb10a76caa77  Douzy-x64.dmg
0087d3780198aa299e628ae7acc6167b6d8340a0fa4742f7aada777cdb734e8e  Douzy-Setup.exe
```

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.1.0-build.9`

发布时间：2026-12-02（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.1.0-build.9)

*（原文，翻译暂不可用）*

## 2.1.0 — Desktop build 9

### Features

- The updater can now offer upgrades for legacy stable desktop installations. (#2612)

### Fixes

- Quick Panel placement is more reliable on supported Linux X11 and Wayland desktops, including cursor-based positioning. (#2613)
- Narrow history grid layouts now keep item previews in a floating drawer, making it easier to browse and close details in small windows. (#2609)
- Page titles now align consistently across desktop screens. (#2608)

<details>
<summary>中文变更日志</summary>

### 新功能

- 更新器现在可以为旧版稳定渠道桌面安装提供升级到新版本的选项。 (#2612)

### 修复

- 在支持的 Linux X11 和 Wayland 桌面环境中，快捷面板的定位更加可靠，也能更准确地跟随光标打开。 (#2613)
- 在较窄窗口的历史网格布局中，预览内容现在会显示在浮动抽屉里，浏览和关闭详情更方便。 (#2609)
- 桌面各页面的标题现在保持一致的对齐位置。 (#2608)

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/57dea72f02ea3e4170d7010af7a6575578e73fe1

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.1.0-build.7` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `57dea72f02ea3e4170d7010af7a6575578e73fe1`.
Locked CLI manifest SHA-256: `63b08b599d89e712ab6acb164697e4b5aacb742f202903b6fcc7b10da787f85d`.

---

### [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) `✅ 正式版` `v2.3.10`

发布时间：2026-12-02（9 小时前）｜ [查看 Release](https://github.com/x554960766/wechat-mp-tools/releases/tag/v2.3.10)

*（原文，翻译暂不可用）*

* feat: support JSON Feed 1.1 output via ?format=json
* feat: 支持文章列表分批缓冲拉取并修复短页误判

## New Contributors
* @zichen18ss made their first contribution in https://github.com/x554960766/wechat-mp-tools/pull/53

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.3.0-released`

发布时间：2026-12-01（21 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.3.0-released)

## 4.3.0

- **增强 Flash 原生 PDF 解析**：基于逐页伪置信度自动回落，样本中约 7% 的页面使用布局模型，以较小的额外性能开销显著提升困难页面的解析精度。
- **PDF 小页面自适应渲染**：根据页面尺寸自动提高渲染分辨率，改善小幅面文档的识别效果。
- **改善表格解析**：优化表格结构与单元格文本恢复，自动处理换行文本拼接，支持保留原生粗体、斜体样式。
- **优化 WebUI**：新增原文与解析结果的双向滚动联动，支持启动时配置转换并发数。
- **新增命令行更新提示**：后台检查并提示新稳定版，不阻塞命令执行，支持按需关闭。

**依赖更新**：DocVortex 最低版本提升至 `0.7.2`。

<details><summary>查看原文</summary>

## 4.3.0

- **Improve Flash native PDF parsing**: Automatically fall back to a layout model based on per-page pseudo-confidence. About 7% of pages in the sample set use the layout model, significantly improving accuracy on difficult pages with little additional overhead.
- **Adaptive rendering for small PDF pages**: Automatically increase rendering resolution based on page dimensions to improve recognition of small-format documents.
- **Improve table parsing**: Refine table structure and cell text recovery, automatically join text across line breaks, and preserve native bold and italic styles.
- **Improve WebUI**: Add bidirectional scroll synchronization between source documents and parsed results, with conversion concurrency configurable at startup.
- **Add CLI update notifications**: Check for new stable releases in the background without blocking command execution. Notifications can be disabled.

**Dependency update**: Raise the minimum DocVortex version to `0.7.2`.

升级 / Upgrade

```bash
pip install -U "mineru==4.3.0"
```

完整变更 / Full changes

</details>

---

### [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) `🧪 测试版` `4.3.0-rc04`

发布时间：2026-12-01（18 小时前）｜ [查看 Release](https://github.com/T8RIN/ImageToolbox/releases/tag/4.3.0-rc04)

* 添加了随机化元数据的功能，而不是在删除 EXIF 工具中删除 #3384
* 添加了将多个图像传递到屏幕截图框架工具的功能
* 添加了启用放大镜中心点并选择其颜色的功能#3390
* 添加了在某些 PDF 工具中批量处理文件的功能 #3394
* 添加了实时编辑 SVG 文件的工具#3396
* #3402 为拼贴制作工具添加了 50 种帧过渡样式
* 添加了在设置中设置自定义 Hugging Face 主机的功能#3410
* 通过 #3389 改进了照片马赛克工具的输出质量
* 修复了媒体拖动处理程序的回归问题

<details><summary>查看原文</summary>

* Added ability to randomize metadata instead of deleting in Delete EXIF tool by #3384
* Added ability to pass multiple images to Screenshot Framing tool
* Added ability to enable Magnifier center dot and choose its color by #3390
* Added ability to batch process files in some PDF tools by #3394
* Added tool to live edit SVG files by #3396
* Added 50 frame transition styles to collage maker by #3402
* Added ability to set custom Hugging Face host in settings by #3410
* Improved photomosaic tool output quality by #3389
* Fixed regression with media drag handler

</details>

---

### [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) `✅ 正式版` `v1.20.3`

发布时间：2026-12-01（19 小时前）｜ [查看 Release](https://github.com/appshubcc/Bettbox/releases/tag/v1.20.3)

- 新增 Tailscale、ZeroTier、EasyTier 组网节点支持，包含节点生命周期与状态管理、组网分流规则配置（仅Standard版本）
- 工具箱新增路由追踪（MTR）工具
- 预加载部分页面历史记录以提升页面打开流畅性
- 进程规则现支持同时配置多个应用包名
- 支持记住已编辑的规则种子，并保持内置规则组成员顺序不变
- 覆写脚本缓存改为按脚本内容作为键值，避免缓存误命中
- Android 端使用 FFI 替代原有双引擎方案，并移除 Android 16升级兼容方案
- 优化 Android 端流量轮询与低内存通知
- 扩展托管模式中的公共 DNS 识别与匹配范围
- 新增可选的订阅请求 HWID 请求头支持（#689）
- 优化俄语翻译（#688），新增贡献者 LancelotRar（#680），并在 `.fvmrc` 中固定 Flutter 版本（#685）
- 仪表盘主题切换按钮移除自动状态，简化明暗切换
- 编辑器代码折叠新增触觉反馈，关于页面打开贡献者墙时自动居中
- 更新 Mihomo 内核至主线版本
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

### [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) `✅ 正式版` `2.0.2`

发布时间：2026-12-02（5 小时前）｜ [查看 Release](https://github.com/Kyant0/AndroidLiquidGlass/releases/tag/2.0.2)

- 将 Compose 更新至 1.13.0
- 修复不均匀圆角矩形的 SDF (#134 by @zy2755)
- 使用扩展 sRGB 进行“RuntimeShader”颜色统一

<details><summary>查看原文</summary>

- Update Compose to 1.13.0
- Fix SDF of uneven rounded rectangles (#134 by @zy2755)
- Use extended sRGB for `RuntimeShader` color uniforms

</details>

---

### [z-mio/ParseHub](https://github.com/z-mio/ParseHub) `✅ 正式版` `v2.4.6`

发布时间：2026-12-01（21 小时前）｜ [查看 Release](https://github.com/z-mio/ParseHub/releases/tag/v2.4.6)

* feat: 兼容独立回答链接

---

### [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) `✅ 正式版` `v1.2.0`

发布时间：2026-12-02（5 小时前）｜ [查看 Release](https://github.com/hicccc77/WeFlow/releases/tag/v1.2.0)

*（原文，翻译暂不可用）*

WeFlow Windows x64 v1.2.0

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `00b37bc`

发布时间：2026-12-02（2 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/00b37bc4c2172b3d17711c878a03be15f10a2da5)

*（原文，翻译暂不可用）*

容量搬迁 4 个区块（2026-02-14 ~ 2026-02-17）入分册

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.34`

发布时间：2026-12-02（6 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.34)

- Agent 工具调用默认使用「完全授权」，由 Studio 自动放行审批。支持交互审批的单聊可在输入框的盾牌菜单切换为「运行前审批」，设置按会话保存并从下一轮生效。 (#3939)
- Studio Plugin SDK 支持声明和读取审批模式，插件 Agent 可接入相同的会话审批设置。 (#3939)
- 修复继续对话或压缩上下文时，无效的工具调用参数可能中断请求的问题。Studio 会跳过无效的调用及其结果，保留其余消息和有效调用。模型网关处理原生 Chat Completions 请求时，会指出无效参数所在的字段。 (#3938)
- 图生视频支持 MiniMax H3。选择该模型后，可将一张图片作为首帧生成 2K 视频。 (#3934)
- 修复 Hermes 会话晚到的自动标题无法同步的问题。标题生成后会更新对应会话，并保留用户手动设置的标题。 (#3935)
- 历史记录搜索现在包含已归档的会话。可按标题、预览、消息内容或工具名称查找，打开结果后会话仍保持归档。 (#3936)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `8176500`

发布时间：2026-12-02（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/81765009b258751227d30ae7c89f5d477b05909f)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202612012236`

发布时间：2026-12-01（13 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202612012236)

*（无更新说明）*

---

### [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) `✅ 正式版` `v3.0.3-pro`

发布时间：2026-12-02（2 小时前）｜ [查看 Release](https://github.com/hsliuping/TradingAgents-CN/releases/tag/v3.0.3-pro)

# TradingAgents-CN Pro v3.0.3

## 本版更新

### 新增
- 新增 X6.AI 聚合网关厂家与模型目录（一个 Key 直连 Claude、GPT、Gemini、Grok 及国产主流模型 100+，注册送 8 折、9 折优惠券）
- 新增分厂家 LLM 限流配置（rate_limit_per_minute），可对单个厂家限制每分钟请求数
- 用户引导页重构：推荐模型信息全面更新（火山方舟、DeepSeek、X6.AI、智谱等），精简冗余信息

### 修复
- 修复 Windows 安装后前端白屏问题（静态资源 MIME 类型处理，感谢 @cordinizy 通过 PR #824 贡献）
- 修复 macOS 首次启动指引：新版 macOS 右键菜单已无「打开」选项，改为终端拖入方式执行
- 修复安装包内缺少初始厂家/模型数据的问题（全新安装即可见全部厂家与模型目录）

## macOS 使用说明

1. 下载后解压 `tar.gz` 到任意目录
2. 首次运行：打开「终端」，输入 `sh ` 后将「启动.command」拖入终端窗口，回车执行（或执行 `xattr -cr <解压目录>` 后双击「启动.command」）
3. 启动完成后浏览器访问 http://127.0.0.1:8002
4. 管理后台初始密码见包内「使用说明.txt」
5. 停止服务：同样方式运行「停止.command」

## 完整变更

见 Pro 仓库 v3.0 分支提交历史。

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `40600f6`

发布时间：2026-12-01（20 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/40600f6cc3813d96463a2a5846251811203b742b)

*（原文，翻译暂不可用）*

20261201

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `894f96e`

发布时间：2026-12-01（13 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/894f96eb4825083a0659bfe37f34e30a4fcdcc06)

*（原文，翻译暂不可用）*

Update 2026/12/02

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `320f0fb`

发布时间：2026-12-02（11 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/320f0fb013e696625033d11d4f03dc8b559fe88f)

*（原文，翻译暂不可用）*

2026-12-02

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.01.1-release`

发布时间：2026-12-01（20 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.01.1-release)

*（原文，翻译暂不可用）*

### 更新内容

- fix: 修复飞书机器人Agent模式自动选项保存无效的问题 (ef6ea43)

**完整变更**: v2026.11.30.2-release...v2026.12.01.1-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.2-8806.g0fc1551`

发布时间：2026-12-02（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.2-8806.g0fc1551)

源提交：0fc15519ee0dcf29a69cca3bde889555a8d5a709

<details><summary>查看原文</summary>

Source commit: 0fc15519ee0dcf29a69cca3bde889555a8d5a709

</details>

---

### [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) `✅ 正式版` `26.12.1-1`

发布时间：2026-12-01（20 小时前）｜ [查看 Release](https://github.com/Openwrt-Passwall/openwrt-passwall/releases/tag/26.12.1-1)

*（原文，翻译暂不可用）*

## :mega: 获取其他软件包 / How to Get Other Packages

### 方式 1：添加软件源 / Method 1: Add Software Source
 * 请按照 openwrt-passwall-build 仓库的说明，将其提供的软件源添加到设备中，然后直接使用包管理器安装。
  Follow the instructions in the openwrt-passwall-build repository to add the provided software source to your device, then install directly using the package manager.

---
## :rocket: 配套固件与工具 / Firmwares & Tools

### :fire: OpenWrtAction —— 集成 Passwall 的 CI 固件 / Ready-to-use firmware with Passwall
* 集成官方 OpenWrt 25.12、ImmortalWrt 25.12、Lean (Snapshot) 固件，支持 x86、R2S、R2C、R4S、R5S、R5C、H66K、H68K、H69K、R66S、R68S 等设备，刷入即用。
  Firmware built on official OpenWrt 25.12, ImmortalWrt 25.12 and Lean (Snapshot), supporting x86, R2S, R2C, R4S, R5S, R5C, H66K, H68K, H69K, R66S, R68S and more.
* 支持 GitHub 一键更新：直接从 GitHub Releases 在线升级固件，无需手动下载和刷写。
  Supports one-click GitHub update: upgrade the firmware online straight from GitHub Releases, no manual download or flashing needed.

### :package: Are-u-ok —— iStoreOS .run 更新包 / iStoreOS .run update packages
* 为 iStoreOS 提供 .run 格式更新包，无需重刷固件，上传执行即可安装/升级。
  Provides .run update packages for iStoreOS — no reflashing needed, just upload and run.

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-02 | 15 分钟前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-02 | 29 分钟前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.1.0-build.9` | 测试版 | 2026-12-02 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.2-8806.g0fc1551` | 正式版 | 2026-12-02 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-02 | 2 小时前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-02 | 2 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 3 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.6.7-beta` | 测试版 | 2026-12-02 | 4 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32` | 正式版 | 2026-12-02 | 4 小时前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.0` | 正式版 | 2026-12-02 | 5 小时前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 5 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 6 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.34` | 正式版 | 2026-12-02 | 6 小时前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 9 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-02 | 11 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-01 | 13 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612012236` | 正式版 | 2026-12-01 | 13 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-01_22-36` | 正式版 | 2026-12-01 | 13 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.13.0` | 正式版 | 2026-12-01 | 13 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.11` | 正式版 | 2026-12-01 | 16 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc04` | 测试版 | 2026-12-01 | 18 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0` | 正式版 | 2026-12-01 | 19 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 19 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 20 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.01.1-release` | 正式版 | 2026-12-01 | 20 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-01 | 20 小时前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 20 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.6` | 正式版 | 2026-12-01 | 21 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.0.0` | 正式版 | 2026-12-01 | 21 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 21 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 22 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 23 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.16` | 测试版 | 2026-12-01 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.9` | 正式版 | 2026-12-01 | 1 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.507` | 正式版 | 2026-12-01 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261201.46600519308.1.g5eb87e3054d1` | 测试版 | 2026-12-01 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2000` | 测试版 | 2026-12-01 | 1 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.12` | 正式版 | 2026-12-01 | 1 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `exact-v0.1.0-alpha.4` | 测试版 | 2026-11-30 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.8` | 正式版 | 2026-11-30 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.134` | 正式版 | 2026-11-30 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-30 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-30 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 1 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-11-30 | 2 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 2 天前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-30 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 2 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.332` | 正式版 | 2026-11-29 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.5` | 正式版 | 2026-11-29 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-29 | 3 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 3 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.2` | 正式版 | 2026-11-28 | 3 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 4 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 4 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 5 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 5 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 5 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 5 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.8` | 正式版 | 2026-11-27 | 5 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-27 | 5 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 5 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 5 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 5 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `124-1.2.4` | 正式版 | 2026-11-26 | 5 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 5 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 5 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 6 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 6 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 6 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 6 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 6 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 6 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 6 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 7 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 7 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 7 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 7 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 7 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 8 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 8 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 8 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 9 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 9 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 9 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 10 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 10 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 11 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 11 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 12 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 13 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 13 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 14 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 14 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 15 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 15 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 17 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 17 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 17 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 18 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 19 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 19 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 20 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 20 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 21 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 21 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 21 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 22 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 22 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 23 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 23 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 23 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 23 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 24 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 24 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 25 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 26 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 26 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 28 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 29 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 29 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 29 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 29 天前 |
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
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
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