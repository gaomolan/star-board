# ⭐ Star 动态看板

> 生成时间：2026-11-26 13:25:54 UTC ｜ 共 225 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（29）

### [baocode-dev/baocode](https://github.com/baocode-dev/baocode) `✅ 正式版` `v2.0.9`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/baocode-dev/baocode/releases/tag/v2.0.9)

此版本在 Linux 上绘制了应用程序自己的标题，让 Antigravity 向您提问，不再需要其长命令来挂起，并折叠写在一行上的“<details>”。

新
- Linux：窗口顶部是应用程序自己的标题，与 Windows 相同；拖动其空白部分来移动窗口，双击可根据系统设置最大化或最小化。
- 反重力：它的问题以问题卡的形式出现在你面前，它的子代理也是如此。
- 反重力：它的步骤清单显示为任务，并且在回合中发送的消息立即发送给它，而不是等待回合结束。

改进
- 反重力：对 BaoCode 自己的 MCP 工具（浏览器、会话……）的调用显示它们返回的内容，而不是“（无输出）”，并且它通过“call_mcp_tool”调用的 MCP 工具显示并批准为 MCP 工具，而不是 Bash 命令。
- 写在一行上的 `<details><summary>...</summary>` 会折叠，就像整个写在一行上一样，它的 `</details>` 也会折叠；长篇回复不再被切入其中。

固定
- 反重力：长时间运行的命令和 MCP 调用不再因挂起而重新启动；如果它在 15 秒内没有执行 Stop，则其进程将结束，因此 Stop 仍然有效。

<details><summary>查看原文</summary>

This release draws the app's own header on Linux, lets Antigravity ask you questions and no longer takes its long commands for a hang, and folds a `<details>` written on one line.

New
- Linux: the top of the window is the app's own header, as on Windows; drag its empty part to move the window, and a double click maximizes or minimizes as the system is set.
- Antigravity: its questions come to you as question cards, its subagents' too.
- Antigravity: its checklist of steps shows as tasks, and a message sent mid-turn goes to it at once instead of waiting for the turn to end.

Improved
- Antigravity: calls to BaoCode's own MCP tools (browser, sessions…) show what they returned instead of "(no output)", and MCP tools it calls through `call_mcp_tool` are shown and approved as MCP tools, not as Bash commands.
- A `<details><summary>…</summary>` written on one line folds, as does one written whole on one line, its `</details>` too; a long reply is no longer cut inside one.

Fixed
- Antigravity: commands and MCP calls that run long are no longer taken for a hang and restarted; if it doesn't honor Stop within 15 seconds, its process is ended, so Stop still works.

</details>

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `03e8353`

发布时间：2026-11-26（4 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/03e8353579dee3d9dd47c3e253db7b81ccad6f3b)

*（原文，翻译暂不可用）*

Fix: Claude Presentation Artifact Geo-restriction

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.489`

发布时间：2026-11-26（2 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.489)

## 路由器更新

- 稳定带宽测速历史与节点评分统计：调整节点 DNS、证书校验开关或动态 IPv6 地址刷新不再清空已有测速历史，升级后自动继承原有历史记录。
- 优化按天带宽测速调度：测速窗口跨重启自动延续，未测过的新节点支持在窗口外限速补齐首测，减少后段订阅节点长期未被测速的情况。
- 优化 `sing-box` 与 `mihomo` 双内核的「节点评分」选路分层：下载带宽权重大于 0 且组内已有已测健康节点时，未测及近期测速失败节点不再抢占主力位置，仅在已测节点不可用时依次兜底。
- 同步更新面板节点评分与带宽调度说明文案（简/繁/英）。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `287ca45a`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `ce2c9bb`

发布时间：2026-11-26（8 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/ce2c9bbbedcf27c1c6219e83d93df233c2348802)

*（原文，翻译暂不可用）*

Add China_Taiwan(1) plum-blossom flag icon

---

### [laike9m/TheySay](https://github.com/laike9m/TheySay) `✅ 正式版` `v1.1.1`

发布时间：2026-11-26（5 小时前）｜ [查看 Release](https://github.com/laike9m/TheySay/releases/tag/v1.1.1)

### 他们说 v1.1.1

多列桌面仪表板，用于实时并排监控 Twitter / X 帐户、Threads 配置文件和 Discord 频道。

#### 功能和改进

- **独立的浅色/深色调色板、主题预设和系统主题模式**：
  - 浅色和深色模式现在存储独立的调色板（标题、聊天背景和消息气泡颜色）以及精选的主题预设、系统（“自动”）主题模式和本机操作系统标题栏同步。
- **首选项中可自定义的布局撤消/重做快捷方式**：
  - 在首选项→常规中添加了点击记录**布局快捷键（`布局快捷键`）**行，用于自定义布局撤消和重做快捷键（默认为`Cmd+Z`/`Ctrl+Z`和`Cmd+Shift+Z`/`Ctrl+Shift+Z`），具有修饰符/保留/重复验证、`Esc`取消、实时主进程同步、`localStorage`持久性、配置文件导出/导入和恢复默认值支持。
- **空网格区域上的快速添加 (`+`) 按钮**：
  - 未占用的网格区域现在显示一个微妙的居中“+”按钮，可直接在现场添加新面板，并具有自动聚焦手柄输入和完全撤消/重做和重新加载持久性。
- **推文嵌入和预览弹出窗口改进**：
  - 将推文嵌入点击处理切换为文本排除模型，以便单击或选择纯推文文本和空白卡片空间保持在原位，同时显式链接、个人资料、媒体和引用的卡片在浏览器中干净地打开。
  - 将 Discord、Threads 和后备消息预览弹出背景与配置的消息气泡颜色相匹配，并删除了多余的页脚分隔符。

#### 下载

- **macOS（Apple Silicon `arm64` 和 Intel `x64`，已签名并经过公证）**：` TheySay-1.1.1-arm64.dmg`、` TheySay-1.1.1-x64.dmg`
- **Windows（`x64` 安装程序和便携式）**：` TheySay-Setup-1.1.1.exe`、` TheySay-Portable-1.1.1.exe`
- **Linux（`x64` AppImage 和 Debian/Ubuntu）**：` TheySay-1.1.1.AppImage`、`eysay_1.1.1_amd64.deb`

<details><summary>查看原文</summary>

### TheySay v1.1.1

Multi-column desktop dashboard for monitoring Twitter / X accounts, Threads profiles, and Discord channels side by side in real time.

#### Features & Improvements

- **Independent Light / Dark Palettes, Theme Presets & System Theme Mode**:
  - Light and Dark modes now store independent palettes (header, chat background, and message bubble colors) alongside curated theme presets, System (`Auto`) theme mode, and native OS title bar synchronization.
- **Customizable Layout Undo / Redo Shortcuts in Preferences**:
  - Added a click-to-record **Layout Shortcuts (`布局快捷键`)** row in Preferences → General for customizing layout undo and redo shortcuts (defaulting to `Cmd+Z` / `Ctrl+Z` and `Cmd+Shift+Z` / `Ctrl+Shift+Z`), with modifier/reserved/duplicate validation, `Esc`-to-cancel, real-time main-process sync, `localStorage` persistence, Profile export/import, and Restore Defaults support.
- **Quick-Add (`+`) Button on Empty Grid Areas**:
  - Unoccupied grid areas now display a subtle centered `+` button to add a new panel directly on the spot with auto-focused handle input and full undo/redo & reload persistence.
- **Tweet Embed & Preview Popup Refinements**:
  - Switched tweet embed click handling to a text-exclusion model so clicking or selecting plain tweet text and blank card space stays in-place while explicit links, profiles, media, and quoted cards open cleanly in the browser.
  - Matched Discord, Threads, and fallback message preview popup backgrounds to the configured message bubble color and removed the redundant footer divider.

#### Downloads

- **macOS (Apple Silicon `arm64` & Intel `x64`, signed & notarized)**: `TheySay-1.1.1-arm64.dmg`, `TheySay-1.1.1-x64.dmg`
- **Windows (`x64` Installer & Portable)**: `TheySay-Setup-1.1.1.exe`, `TheySay-Portable-1.1.1.exe`
- **Linux (`x64` AppImage & Debian/Ubuntu)**: `TheySay-1.1.1.AppImage`, `theysay_1.1.1_amd64.deb`

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `97e1f93`

发布时间：2026-11-26（3 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/97e1f93260bbb98d317dbea9d817eb9b28bbd9e9)

同步引擎

---

### [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) `📝 提交` `7bdde10`

发布时间：2026-11-26（1 小时前）｜ [查看提交](https://github.com/jhihhe/Doula-Douyin-LSPosed/commit/7bdde1021cd06bb8fa7655834a27adf56d6eba7b)

*（原文，翻译暂不可用）*

Release Doula 2.0 with same-code preview and verified change log

---

### [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) `✅ 正式版` `v2.5.18`

发布时间：2026-11-26（5 小时前）｜ [查看 Release](https://github.com/coolpace/V2EX_Polish/releases/tag/v2.5.18)

*（原文，翻译暂不可用）*

* fix: recognize English redeemed check-in status
* fix: 人机验证提示提供可执行的重新签到入口
* fix: 恢复原生树形缩进末条顶层回复的分割线

## New Contributors
* @iF2007 made their first contribution in https://github.com/coolpace/V2EX_Polish/pull/167

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.8.3`

发布时间：2026-11-26（8 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.8.3)

*（原文，翻译暂不可用）*

## Features

- **Six together actions** (#585)
  - `dance_together`, `adventure_together`, `play_with_fire_together`, `sing_together`, `skinny_dip_together` and `commit_crime_together`, each placing its own event on accept (`adventuring_together` lasts 2–3 hours, the rest 1 hour).
  - `skinny_dip_together` is refused before the judge to a pair that is not romance-compatible, answered in the `emotional` tone, rolled during her period, and kept out of the story director, as `streak_together` and `swim_together` are.
  - A refused `commit_crime_together` drops bond, not chemistry.
- **What she wears in a hot spring or a sauna** (#585)
  - While her state is `hot_spring_together` or `sauna_together`, the composer's `[此刻穿着]` is written by the engine: `什么都没穿` for a romance-compatible pair, `身上只裹着一条浴巾` otherwise, over the judge's clothing and a named outfit. The reply prompt is unchanged.
- **A chemistry drop ends an intimate event** (#585)
  - While the pair is showering, bathing, in bed, streaking or skinny-dipping together, a turn of the user's, or a declined ask of hers, that lowers the chemistry tier ends the event at once. Decay alone, a bond drop and a date's settlement end nothing.
- **Two asks wait while the pair is in the water or in bed** (#585)
  - She does not ask `bathe_together` or `sleep_together` while a bath, shower, hot spring, sauna or sex together is under way; nothing is settled, so she may ask once it ends.
- **`custom_together`** (#586)
  - `{ "type": "custom_together", "text": "…" }`: the user asks her to do something together in their own words (1–100 characters, validated as `custom`). Accepted, it places `custom_together`, labelled `和对方一起：「{text}」` in her state and her picture.
  - The text is read from the user's own message, which the event's `message_id` names; the event view gains `text`.

## Fixes

- **The post-process affinity evaluator and summarizer get 30 seconds** (#588, closes #584)
  - Both run after the reply; at 10 seconds a model

---

### [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) `✅ 正式版` `7-1.1.5`

发布时间：2026-11-26（1 小时前）｜ [查看 Release](https://github.com/pgntgz/ClipBait/releases/tag/7-1.1.5)

1. 修复了 Issue #3
2. 修复了一些直观和平衡的排版
3. 更好的积分榜图片生成
4. 更多的GUI美化选项

---

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.75`

发布时间：2026-11-26（5 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.75)

上一发行版 v1.5.74。

**新增：一级菜单「现金签到」**

下面两个开关，都走协议，不点界面：

- **自动领红包**：把天天红包「更多红包」里的任务按状态机推进到底。浏览/签到类走 `scene.receive → scene.trigger → scene.award`；看视频类走 `ad.event.push`（视频地址 `assets.action` 里内嵌的上报参数原样提交，`countdown` 是契约字段）；电商类（搜一搜、逛商城 15s/20s）先让闲鱼自己的路由把商城页拉起来领一次性 token，停留够服务端要求的 `rewardDuration` 后再 `ad.event.push`，最后 `scene.award` 领红包。奖励是红包个数，不是金额。
- **自动开红包**：先查 `redEnvNum`，还有就循环 `signin.cash.open` 开到归零，没有就一次请求都不发。

**循环任务做满，不半途而废**

「看视频得红包（3 次）」这类任务同一个 `deliveryId` 一天要做 3 轮。现在读服务端下发的 `progress`（`times` 已做 / `maxTimes` 上限 / `needTimes` 还差几次 / `reachLimit` 是否封顶 / `status`），轮与轮之间重查，次数没满且未封顶就继续，做满才停。报告里会多一行「循环任务进度：3/3」，不会像以前那样做完一次就当整条完成。

**安全收紧**

- 会话凭证（asac）不再写到手机会共目录 `/sdcard/Android/data/<pkg>/cache/`，改存应用私有目录；老用户首次启动自动迁移，成功后删除旧文件
- 日志里的 `asac / token / cookie` 一律打码；APK 里不留任何凭据字面量（源码 + dex 双扫 0 命中）

**验证**

- 15 条任务全部 `COMPLETE`（含 3 次循环任务 3/3、电商商城类两条），`finishCount` 校验通过
- `compat_gate` 通过（存量 77 条未变动，无新增违规）；`release_audit` 源码 + APK 双扫 CLEAN
- 真机覆盖安装，版本 `1.5.75` / `versionCode 56`，LSPosed 勾选状态保留

**安装**

覆盖安装即可，签名未变。

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-26（24 分钟前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.331`

发布时间：2026-11-26（9 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.331)

# Monica Android 1.0.331 · 千石抚子（SengokuNadeko）

发布日期 / Released: 2026-11-26

## 中文

- 安全存储故障页新增需原主密码和再次确认的独立恢复：有效恢复材料可在 Keystore 不可用时恢复原 MDK 与加密配置，原文件和 alias 保留。正常用户不自动切换后端；密码恢复模式暂不启用指纹或重置全部数据。修正带外层空白的旧密文迁移遗漏，以及恢复后附件缓存仍引用旧配置的问题。永久丢失且无独立封装的密钥内容仍无法保证恢复。

- 修复笔记编辑工具栏周围的大块黑底，改为悬浮在内容上；适配键盘与导航栏避让，末尾内容可滚动到工具栏上方。

- 修复 MDBX 自动填充保存页认证成功后仍无法保存，以及新增记录保存后无法填回的问题；保留原生记录身份和未知字段，取消、锁定或进入后台后撤销保存权限。WebDAV 减少上传成功后的重复查询，同步内共享限流重试额度，继续保留条件写入与冲突校验。

- 修复旧 ZIP／WebDAV 多账号项目只显示第一个用户名的问题；按账号保留密码与 OTP 对应关系，编辑保存沿用原记录 ID，兼容已有备份并保留未知字段；本地多账号统一事务保存，失败、取消或锁定时保留原数据。

- 多选菜单保留更明亮的主题底色与清晰图标，恢复紧凑布局和无独立背景的图标按钮；适配深浅、自定义及纯黑主题。窄屏可横滑操作区，数量与关闭按钮保持可见；笔记、通行密钥统一使用相同样式。

- 新增 KDBX「比较与合并」：从数据库内容管理的更多菜单进入，选择内部库或外部文件，复用当前有效认证，外部文件仍需解锁。M3E 面板显示位置与认证状态，密码区域平滑展开／收起。可比较条目、分组、历史和附件，逐项选择版本并另存为验证后的加密新库；保留两份原文件，结果不自动绑定同步。无法完整保留的内容会阻止输出，锁定或进入后台时撤销比较；同时完善 Auto-Type 规则和 KDBX 3.1 历史兼容。

- KeePass 打开／新建改为独立 M3E 表单页；KDBX／MDBX 磁贴支持长按拖动并保存显示顺序。解锁验证时保留禁用的空密码框，减少界面跳动。

- 开关与滑块增加轻触觉反馈。滑块采用圆润填充轨道与花形滑钮，拖动时随移动距离正反滚动并跨刻度轻震，快速拖动限制反馈频率；修复界面缩放滑钮跨整数刻度时看似不滚动的问题，角度连续过渡；DPI 继续松手后应用。界面缩放松手后平滑应用，调节面板保持稳定；共用设置卡片随内容与文字换行连续调整高度，后续内容同步移动，并遵循减少动画及系统动画设置。可在「设置 → 功能拓展 → 触觉反馈」选择 0 关闭、1 轻、2 强，默认 1；强度滑块使用与开关一致的卡片背景，调节时直接反馈。触觉反馈按应用内开关和强度独立请求，取消系统触觉开关的前置限制；修复宿主禁用反馈及部分设备丢弃滑块刻度效果的问题。截图保护卡片、整行与开关点击各反馈一次，加载、状态同步、禁用及取消按压不触发；生成器结果卡片随内容及收起状态平滑调整高度，减少动画时立即到位。

- 新增 العربية（阿拉伯语）及从右向左布局，适配返回箭头、滚动条、语言选择、输入法和窄屏导航；密码、验证码及英文字母键盘保留正确顺序。修复阿拉伯语环境下 OTP 生成本地数字而无法被网站识别的问题，并完善恢复确认弹窗的大字号显示。

- 新增「繁體中文（台灣）」、Bahasa Indonesia 和 Türkçe。台湾与香港分别显示，系统台湾地区设置自动匹配台湾语言包；印尼语兼容 Android 的 id／in 代码，导航标签适配窄屏和大字号。

- 补齐现有语言遗漏的新功能文案，修正残留英文、印尼语 MDBX 模式名和文言文技术标识，保留占位符、复数及删除／恢复／权限提示条件。中文界面的意大利语选项统一显示本国语名称 Italiano。修正多语言误译的 maFile、Steam、Proton Pass 和 Argon2id 名称，保留协议示例与 Auto-Type 标记。

- 修复自动填充关联应用漏推荐：认证或切换数据库后刷新当前来源的匹配记录，保留推荐顺序、网页来源限制及锁定校验。搜索支持已安装应用名称、多应用关联和 androidapp:// 关联，并忽略首尾空格。

- 修复 #189：编辑本地密码并改存 Bitwarden 时不再误报归属校验失败；保留记录 ID、历史与字段，保存失败或锁定时回滚，普通编辑继续防止意外变更归属。

- 点击密码详情中无法读取的密码，可查看本次异常分类和对应建议。按实际错误区分设备认证、密钥不可用、加密校验失败等情况；本地密码可提示尝试还原改动前的 OMK／Keybox 配置，不臆断原因或保证恢复。原记录保留，锁定或进入后台时关闭

<details><summary>查看原文</summary>

## English

- Storage recovery now offers an explicitly confirmed, original-master-password fallback that restores the original MDK and encrypted configuration from valid recovery material even without Keystore. Original files and aliases are retained; normal users do not switch backends automatically. Biometrics and full data reset remain disabled in this mode. Fixed legacy migration omissions for whitespace-wrapped ciphertext and stale attachment configuration handles after recovery. Permanently lost keys without independent wrappers remain unrecoverable.

- Fixed the large background strip around the note editor toolbar. It now floats over content, avoids the keyboard and navigation bar, and lets trailing content scroll above it.

- Fixed MDBX autofill saves failing after successful authentication and newly saved records failing to fill back. Native record identities and unknown fields are retained; cancellation, locking or backgrounding revoke save access. WebDAV uploads avoid redundant post-upload queries and share a retry budget within each sync, preserving conditional writes and conflict checks.

- Fixed legacy ZIP/WebDAV projects showing only the first username. Preserve each account’s passwords and OTP, keep original record IDs on edit, and retain existing backups and unknown fields. Local account groups save in one transaction, preserving original data on failure, cancellation, or lock.

- Selection toolbars retain the lighter, theme-tinted surface without an outline, with compact spacing and unfilled icon buttons. Icon contrast adapts to light, dark, custom and OLED themes. On narrow screens, actions scroll while the count and close button stay visible; notes and passkeys use the same styling.

- Added KDBX Compare and merge in the database content manager menu. Choose internal databases or external files, reuse valid current authentication, and unlock externally selected files. The M3E picker shows locations and authentication status, with smoothly

</details>

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.6`

发布时间：2026-11-26（26 分钟前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.6)

**简体中文** · English

# EditHere 0.14.6

English

- 修复截图或新建批注的全局快捷键被占用时，切换更新源等常规设置无法保存的问题。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.6

简体中文

- Fixed an issue that prevented saving the update source and other preferences when the global shortcut for taking a screenshot or starting a new annotation was already in use.

* release: EditHere 0.14.4
* fix: create Gitee releases with target_commitish
* release: EditHere 0.14.5
* release: 0.14.6
* test: set explicit language for update source regression

</details>

---

### [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) `🧪 测试版` `v4.30.0-beta.2`

发布时间：2026-11-26（3 小时前）｜ [查看 Release](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.0-beta.2)

## [4.30.0-beta.2] - 2026-11-26

**本版本为 Beta 测试版，可能存在不稳定或兼容性问题，建议先在测试环境验证。本次涉及对话数据库、Agent 配置和会话设置迁移。升级前请备份数据与配置；回退旧版需同时恢复升级前备份。**

### v4.30.0-beta.1 → v4.30.0-beta.2

以下为 beta.1 之后的更新。alpha.1 和 beta.1 的 changelog 请通过文末的 GitHub Release 链接查看。

#### 兼容性与升级说明

- 系统语言查询 `Context.locale(...)` 改为 `await Context.get_locale(...)`，Agent 会话属性 `AgentRun.session` 改为 `await AgentRun.get_session()`。 (#11355)
- Steering 行为调整：追加指令会中断正在进行的模型生成，并在同一 turn 内带上新输入重新请求模型；若工具已经执行，则等待本批工具结果后处理新指令，替代 beta.1 的工具后台移交行为。 (#11384)
- QQ 官方适配器移除「主动消息使用 Markdown」平台配置，旧 `use_markdown` 配置键会在加载时删除，主动消息默认使用 Markdown；插件仍可通过 `MessageChain.use_markdown(False)` 强制纯文本。 (#11378)
- 原生子代理历史统一存入 `ConversationStore`。旧历史仍保留在 preferences 中，升级后的原生 runtime 从 `ConversationStore` 恢复子会话；重新打开专用子代理时使用当前专家配置。 (#11364)
- 交互视图 API 从 beta.1 的 `astrbot.api.chatui` 迁至 `astrbot.api.interactive_ui` (#11380)

#### 新增与优化

- 新增系统语言设置，位于 **平台与消息 → 通用 → 系统语言**，支持按配置文件和会话选择简体中文或英语；核心提示和内置指令回复随之切换，与 WebUI 语言及模型生成内容独立。 (#11254)
- 侧边栏聊天模式采用桌面双侧栏，保留可动画收起的主导航图标栏。**聊天侧栏 → 返回导航** 移至 **左侧导航栏 → 左箭头**，返回时恢复原页面与导航宽度；会话和项目支持独立折叠，窄屏继续使用单抽屉。 (#11192)
- ChatUI 新增分类错误卡片，展示模型配置、连接及运行错误，并为模型配置问题提供直接配置入口。 (#11259)
- 插件市场支持通过 `market_plugin_id` 和可选 `registry_url` 链接打开安装流程，登录或初始化后继续安装确认，优先使用市场指定下载包，并保留自定义源和风险插件确认。 (#11375)
- 插件可在 `metadata.yaml` 中声明 `category`。市场分类下拉框改为带数量的可展开分类筛选行，无分类时也保留「全部」及插件总数。 (#11094, #11376)
- 新增火山引擎 Embedding 和阶跃星辰（StepFun）TTS 提供商。 (#10886, #11326)
- 支持 Gemini 4 Neon 思考等级；Gemini 3/4 可组合内置工具与函数调用，保留服务端工具结果和思考签名。组合工具能力要求 `google-genai>=1.68.0`。 (#11251, #11078)
- AstrBot 管理员可编辑当前群组内的定时任务。 (#11242)
- `ctx.agent.run_turn()` 新增 `conversation_id` 指定已有对话，旧 `session_id` 参数保留为已弃用别名。 (#11357)
- 交互卡片改为通用 `InteractiveView` 消息组件，修复跨会话投递、重复发送绑定及含分隔符的会话标识处理。 (#11380)

#### 修复

- WebChat 每轮回复保存为一条历史记录，修复刷新后气泡拆分、工具调用顺序和耗时错误；未返回结果的工具显示「已中断，结果未知」，连续模型消息正确分段。旧版已拆分的记录不会自动合并。 (#11282)
- 按钮回调数据库读写移至工作线程，避免阻塞各平台事件循环，并清理过期回调；修复分块上传清理产生未等待协程的问题。 (#11282)
- 按完整用户轮次截断上下文，保留相应工具调用与结果、系统消息和当前任务，避免拆断历史。 (#11316)
- 修复子代理在 `skills_like` 模式下拿到不可执行工具的问题，并保留主 Agen

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-26（9 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `android/v3.0.0-build.205`

发布时间：2026-11-26（34 分钟前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/android/v3.0.0-build.205)

*（原文，翻译暂不可用）*

## 3.0.0 — Android build 205

First UniClipboard Mobile v3 alpha built on the shared Go Engine. Includes cross-device clipboard sync with v2 desktop and CLI peers, local history search, incoming share support, and read-only offline import of previous mobile history. All paired devices must use v2/v3 and establish new pairings.

**Source**: https://github.com/UniClipboard/UniClipboard/commit/b0181625172404afb83f9b9fa5cac6665c7b41b4

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2/v3. Previous mobile history is imported offline on first launch.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded APK bytes against it before installation.

Android source: `b0181625172404afb83f9b9fa5cac6665c7b41b4`.
Application ID: `app.uniclipboard.android`.

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `e567486`

发布时间：2026-11-26（2 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/e567486da9ce565c58ddb406f87ac0f62b6fc296)

*（原文，翻译暂不可用）*

feat(concord): 移除 tun.stack

---

### [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) `✅ 正式版` `1.0.13`

发布时间：2026-11-26（9 小时前）｜ [查看 Release](https://github.com/joeytoday/obsidian-canvas-enhance/releases/tag/1.0.13)

*（原文，翻译暂不可用）*

## English

- Mind maps infer parent-child relationships from single-headed arrows and reverse them when the arrow reverses. Arrowless, double-headed, and explicitly ordinary connections do not define a hierarchy.
- Branches can grow in different directions on the same canvas. Node creation and rearrangement follow each branch, with independent folding for each direction without a canvas-wide direction setting.
- Rearrangement aligns tree branches in their own directions while preserving the positions and sizes of cards connected only by ordinary links.

## 简体中文

- 思维导图按单向箭头自动识别上下级，反转箭头即交换关系；无箭头、双箭头或标为普通关联的连线不参与层级。
- 同一白板支持不同朝向的分支，新建节点与整体重排沿用分支方向，各方向可独立折叠，无需设置整张白板的方向。
- 整体重排按方向对齐树形分支，仅有普通关联的卡片保留位置和尺寸。

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.4-beta.2`

发布时间：2026-11-26（7 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.4-beta.2)

## 有所闻 NewsNook v1.9.4-beta.2

### 阅读与浏览器

- Android 内置浏览器在底部地址栏模式下采用原生边到边布局，网页可延伸到透明状态栏后方。已在 MuMu 验证网易页眉效果。网页控件与系统状态栏重叠的部分仍无法点击。

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `c7417f6`

发布时间：2026-11-26（3 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/c7417f60f9e5987c7e294464a0f109df98fbae6b)

*（原文，翻译暂不可用）*

Merge pull request #1968 from fzlzjerry/add-ohmyshot

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.32`

发布时间：2026-11-26（9 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.32)

# Studio 0.8.32

本版基于 `d7112d69c70043367755c8e7561ecf0937cee72c`，上一正式版为 `v0.8.31`。

- 修复模型网关转换请求协议时丢失提示缓存配置的问题，覆盖 Claude、Qwen OAuth 和官方 OpenAI Chat。OpenCode Go 和 Zen 的连续请求可复用同一会话标识。 (#3913)
- 修复 Moonshot 的缓存命中数可能被记为零的问题。流式、非流式响应和 Ekko 用量统计会区分普通输入、缓存读取与缓存写入。 (#3913)
- 更新 Studio 的中英文输出提示，让 Agent 在改动摘要和代码评审中使用绝对路径生成可点击的本地文件链接。 (#3919)
- 修复从 Hermes 工作进程环境启动 Studio 时，可能连错 Bridge 并导致会话无法续接的问题。Studio 会识别继承的 Worker 端点并改用默认 Broker。 (#3915)

本版经发版 PR #3920 合入。

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `326836c`

发布时间：2026-11-26（1 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/326836c5d94c6d41cdf46bc87586f75d56e3379e)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) `📝 提交` `faca0bc`

发布时间：2026-11-26（0 分钟前）｜ [查看提交](https://github.com/cmliu/edgetunnel/commit/faca0bc74214a634002b84de17a7e803bb5695a0)

*（原文，翻译暂不可用）*

Merge pull request #1910 from cmliu/beta2.1

---

### [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) `🧪 测试版` `autogpt-platform-beta-v0.12.1`

发布时间：2026-11-26（4 小时前）｜ [查看 Release](https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.12.1)

*（原文，翻译暂不可用）*

##  Highlights

- **Connected from the moment you sign in.** Continue with Google or Continue with Microsoft now connects your email, files and calendar on the same screen, so Otto can use them from your first chat with no extra setup step. (#16882)
- **More services for Otto.** Otto can now connect to Attio and Neon. Skills show each service under its own name and logo, and recognise a service you've already connected instead of asking you to connect it again. (#16950, #17265, #17340, #17333, #17347)
- **Chats that keep up with you.** If your connection drops as you hit Send, Otto now offers Send again instead of losing your message. A message you send while Otto is still finishing its answer gets a reply of its own, in a chat with Otto, in the builder and in Memory. A chat open in another tab shows new replies without a reload, and after you press Stop, your next message goes straight through. (#17369, #17249, #17251, #16504, #17365, #17292)

---

##  Security

This release fixes several privately reported security issues. We'll publish the advisories once the fixes are live in production.

---

##  Also in this release

### Otto and AutoPilot

- Experts pick up where they left off. Hire back an expert you let go, and only the schedules that were running when you let it go start again. Changing an expert's trigger settings now saves, and a schedule that needs a key the expert hasn't been given is refused up front, with a pointer to where you grant it, instead of failing every run. (#17267, #17384, #17380)
- Take the send intent from the app, not the URL (dd0b5f7, @Pwuts)
- Open the URL the browser host check returned (56b80de, @Pwuts)
- Task progress clears when Otto empties its task list (#17118, @haranishi)
- A connect card in an earlier answer no longer offers Proceed (#17257, @ntindle)
- Send one message when a chat step's sign-ins include an integration server (#17039, @kcze)
- Otto's new workflows stay off switched-off models (#17165, @ntindle)
- A free-form

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.26.2-release`

发布时间：2026-11-26（5 分钟前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.26.2-release)

*（原文，翻译暂不可用）*

release: v2026.11.26.2

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.26-8764.gb2fb522`

发布时间：2026-11-26（3 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.26-8764.gb2fb522)

*（原文，翻译暂不可用）*

Source commit: b2fb52252ad61d938437e95b815036bc459852ff

---

### [chen08209/FlClash](https://github.com/chen08209/FlClash) `✅ 正式版` `v0.9.5`

发布时间：2026-11-26（4 小时前）｜ [查看 Release](https://github.com/chen08209/FlClash/releases/tag/v0.9.5)

*（原文，翻译暂不可用）*

### Features
- **about** Icons and even spacing for the update settings on the About page
- **window** Pause live updates on desktop while the screen is asleep or locked
- **update** Install macOS updates from inside the app
- **proxies** Proxy groups unfold smoothly as one block
- **connection** Connection, request, DNS, outbound IP and log details use smaller text with more room
- **prism_ui** List rows follow a smaller text size, as they already did a larger one
- **prism_ui** The phone tab bar spaces five tabs and sets out icons and labels as iOS does
- **about** The automatic update check and the update channel moved from General settings to the About page
- **logs** Filter logs from a button beside search
- **logs** Set the log level from the Logs page
- **requests** Connections become Requests: connections by minute with All, Active and Failed counts, conditions on app, exit, rule or protocol, a timeline for each connection, DNS queries, segments that keep their place, and new rows held under a desktop pointer
- **update** Choose between stable and prerelease updates in the settings; the prerelease check finds the newest release and names the installed prerelease
- **ui** Lists and cards share one set of margins, so rows line up across pages
- **dashboard** The dashboard's outbound mode card is titled Outbound, leaving its mode buttons more room
- **ui** Grouped lists match iOS 27: row heights, margins, corners and section spacing
- **logs** On desktop, Logs moves from the sidebar into Tools
- **connections** Connections on macOS, Windows and Linux show the icon of the app that made them
- **navigation** Requests sits right after Proxies in the desktop sidebar
- **connections** Connections that failed to connect now show in the requests list, with the reason
- **update** When an update has no file to download, the app opens the release page to download it by hand

### Bug Fixes
- **proxies** A rounder, larger delay test icon on proxy cards
- **prism_ui** Navi

---

### [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) `✅ 正式版` `v2.5.4`

发布时间：2026-11-26（6 小时前）｜ [查看 Release](https://github.com/ZCShou/GoGoGo/releases/tag/v2.5.4)

# 会员与卡密订单
- 更新「我的」和「会员管理」中的会员卡片，展示会员等级、到期日期和当前状态。未开通时展示权益，过期时突出续费入口，并适配深色模式。
- 优化会员禁用提示。购买、核销和使用需要会员权益的模拟功能时，会显示禁用状态；会员页和待核销订单可直接联系客服。
- 会员页自动查找有效待处理订单，按需翻页并跳过过期订单。有订单时显示「继续支付」，点击进入详情；没有订单时显示「购买」和套餐名。查询失败可点击「重新查询订单」。
- 服务端确认新建卡密订单后，自动用手机浏览器打开第三方购买页，方便唤起支付应用。继续已有订单时可手动打开购买页，返回影梭后自动刷新订单。
- 订单列表和详情按支付方式显示状态：卡密订单显示「待核销／已核销」，支付宝和微信订单显示「待支付／已支付」。
- 订单详情新增「购买链接（点击打开）」和「查询卡密（点击打开）」，点击整行即可打开对应网址。已购卡密可在订单查询页找回。
- 卡密输入框与「应用卡密」按钮集中在页面底部，左右边缘对齐，并适配键盘弹出。输入框提示「输入已购买卡密，无需重复购买」。
- 套餐未配置购买网址时，已有卡密仍可核销。订单到期或核销权限撤销时，购买和核销入口同步停用。切换账号或退出登录后，旧订单详情自动关闭。
- 核销成功后直接更新订单状态和会员权益，减少一次网络请求，避免已核销订单继续提示购买。

# 账号、分身与反馈
- 注册时统一提示查收邮件。配合新版服务端，新邮箱收到注册验证码，已注册邮箱收到登录提醒。
- 改进人机验证弹窗的键盘唤起和窗口缩放，方便输入验证码。
- 影梭分身适配新版管理接口，涵盖列表、创建、更新、删除、签名密钥获取及生成授权。相关页面和错误提示统一使用「分身」。
- 「功能建议」和「问题反馈」分别归类提交，便于客服跟进。
- 更新项目介绍、使用文档和下载入口，补充编译说明并移除过时截图。

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 0 分钟前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.26.2-release` | 正式版 | 2026-11-26 | 5 分钟前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-26 | 24 分钟前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.6` | 正式版 | 2026-11-26 | 26 分钟前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `android/v3.0.0-build.205` | 测试版 | 2026-11-26 | 34 分钟前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-26 | 1 小时前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 1 小时前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.9` | 正式版 | 2026-11-26 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-26 | 1 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.489` | 正式版 | 2026-11-26 | 2 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.4` | 测试版 | 2026-11-26 | 2 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-26 | 2 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-26 | 3 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.26-8764.gb2fb522` | 正式版 | 2026-11-26 | 3 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-26 | 3 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.2` | 测试版 | 2026-11-26 | 3 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 4 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-26 | 4 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 4 小时前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 5 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.75` | 正式版 | 2026-11-26 | 5 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 5 小时前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.4` | 正式版 | 2026-11-26 | 6 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 7 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-26 | 8 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.3` | 正式版 | 2026-11-26 | 8 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-26 | 9 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.32` | 正式版 | 2026-11-26 | 9 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.331` | 正式版 | 2026-11-26 | 9 小时前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.13` | 正式版 | 2026-11-26 | 9 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.11.1` | 正式版 | 2026-11-26 | 11 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-26 | 13 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-26 | 13 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-25 | 14 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611252234` | 正式版 | 2026-11-25 | 14 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-25_22-33` | 正式版 | 2026-11-25 | 14 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-25 | 21 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 1 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 1 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 1 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-25 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.1` | 正式版 | 2026-11-25 | 1 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.4` | 正式版 | 2026-11-25 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.16.0` | 正式版 | 2026-11-24 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 2 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v58` | 正式版 | 2026-11-24 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 2 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0` | 正式版 | 2026-11-24 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 2 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-24 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 2 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 2 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 2 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 3 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 3 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 3 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 3 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 3 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 4 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 4 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 4 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 4 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 5 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 5 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 5 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 5 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 6 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 6 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 6 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 6 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 6 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 6 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 6 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 7 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 7 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 8 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 8 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 8 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 9 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 9 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 9 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 9 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 9 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 10 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 11 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 11 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 11 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 11 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 11 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 12 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 13 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 13 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 13 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 14 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 14 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 14 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 14 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 14 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 15 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 15 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 15 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 16 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 16 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 17 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 17 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 17 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 17 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 18 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 18 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 18 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 19 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 20 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 20 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 21 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 22 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 23 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 23 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 23 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 23 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 24 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 24 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 25 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 25 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 27 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 27 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 1 个月前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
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
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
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