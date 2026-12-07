# ⭐ Star 动态看板

> 生成时间：2026-12-07 03:55:38 UTC ｜ 共 230 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `🧪 测试版` `v0.12.0-rc.1`

发布时间：2026-12-07（19 分钟前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.12.0-rc.1)

### 亮点

- **布局编辑器**：在新的布局编辑器中，您可以将窗格栏的按钮和侧边栏的部分拖动到窗口的右侧。你隐藏的东西总能被带回来。 （#521、#614、#646、#648） 
- **照片视图**：新的照片视图 (Ctrl+Shift+9) 将图片按照自己的形状排列在紧密的列中，不会被裁剪。 (#289) 
- **新语言**：Arke 现在还有俄语、法语和韩语版本，遵循 Windows 显示语言或您在“设置”中选择的语言。 （#877）（#906）（#631） 
- **新的设置**：设置现在有十一个更整洁的页面，标记您更改的内容，并用 ↺ 将每个页面放回去。 

### 特点

- 集成 API 有一个新的“搜索”命令：脚本和启动器可以使用 Arke 自己的搜索语法搜索整个计算机，并按照此 PC 搜索列出的顺序获取匹配的路径（#432）。
- 选项卡的右键菜单具有“关闭右侧选项卡”（侧边栏中的选项卡，“关闭下面的选项卡”）和“关闭重复选项卡”，它会关闭显示与先前选项卡相同文件夹的选项卡，保留每个选项卡的第一个（以及您所在的选项卡）；固定的选项卡都保持打开状态。将鼠标放在选项卡条上连续关闭多个选项卡会保留其他选项卡的宽度，直到指针离开条带，因此下一个选项卡的关闭按钮位于其正下方。可以从右键单击菜单（重命名）为固定选项卡指定自己的名称：它显示而不是文件夹的名称，与固定一起保留，空名称会恢复文件夹的名称。将鼠标悬停在固定的选项卡上会显示其全名，屏幕阅读器会将其读取为固定的。 （#457）（#440）（#488）（#873）
- 新选项卡的设置默认视图现在提供超大、大、中、小图标以及详细信息和列 (#477)
- 详细信息视图的尺寸列，默认关闭：右键单击标题（或使用设置）以显示每张图片的宽度和高度，例如“4000 × 3000”。它可以按像素数排序，并且尺寸仅在后台从图片标题中读取

<details><summary>查看原文</summary>

### Highlights

- **Layout editor**: In the new layout editor you drag the pane bar's buttons and the sidebar's sections right on the window. What you hide can always be brought back. (#521, #614, #646, #648) 
- **Photos view**: A new Photos view (Ctrl+Shift+9) lays pictures out in close columns at their own shapes, none cropped. (#289) 
- **New languages**: Arke is now also in Russian, French and Korean, following the Windows display language or your choice in Settings. (#877) (#906) (#631) 
- **A new Settings**: Settings is now eleven tidier pages that mark what you changed, with a ↺ to put each back. 

### Features

- The integration API has a new `search` command: scripts and launchers can search the whole computer with Arke's own search syntax and get the matching paths back, in the order This PC search lists them (#432).
- A tab's right-click menu has "Close tabs to the right" (with the tabs in the sidebar, "Close tabs below") and "Close duplicate tabs", which closes tabs showing the same folder as an earlier tab, keeping the first of each (and the tab you are on); pinned tabs stay open with both. Closing several tabs in a row with the mouse on the tab strip keeps the other tabs' widths until the pointer leaves the strip, so the next tab's close button is right under it. A pinned tab can be given a name of its own from its right-click menu (Rename): it shows instead of the folder's name, is kept with the pin, and an empty name brings the folder's name back. Hovering a pinned tab shows its full name, and a screen reader reads it as pinned. (#457) (#440) (#488) (#873)
- Settings' default view for new tabs now offers extra large, large, medium and small icons as well as Details and Columns (#477)
- A Dimensions column for the Details view, off by default: right-click the header (or use Settings) to show each picture's width and height, such as "4000 × 3000". It can be sorted by pixel count, and the sizes are read in the background from the pictures' headers, only

</details>

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.71.0`

发布时间：2026-12-07（1 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.71.0)

*（原文，翻译暂不可用）*

Win顺 0.71.0 让搜索框能直接运行命令：先打一个 `>`，后面跟命令，回车就运行，不用再按 `Win+R` 或先开命令提示符；运行过的命令只打 `>` 就能再找回来。截图多了一根“晾衣绳”：截过的图挂在屏幕顶上，鼠标停一下就放下来，点一下复制、拖出去就是文件。关了用户账户控制（UAC）或用内置 Administrator 账户时鼠标手势画线不触发的问题也修好了。

## 下载 · Downloads

- **WinShun-0.71.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.71.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.71.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror

插件库里的截图与录屏更新到 1.1.61（晾衣绳、二维码按钮、复制为文件），鼠标手势更新到 2.4.4（Windows 11 26H2 上右键不出菜单；手势因为窗口是管理员身份而放过鼠标时，日志里记一行）；UAC 关着时手势不触发的修复在 Win顺 本身，更新 Win顺 就好。权限不变，已装的会自动更新。其他官方插件这一版没有变化。

The plugin library has Screenshot and recording 1.1.61 (the clothesline, the QR button, Copy as file) and Mouse gestures 2.4.4 (no menu on a right click on Windows 11 26H2; the log says when a press is left alone for a window run as administrator); the fix for gestures with UAC off is in WinShun itself, so updating WinShun is what counts. Permissions unchanged; installed copies update by themselves. The other official plugins are unchanged.

## 新功能 · What's new

- **在搜索框里运行命令（#582）。** 先打一个 `>`，后面跟要运行的内容，回车就运行：`>ipconfig /all`、`>ping baidu.com` 这类命令行程序在命令提示符里运行，窗口留着，结果看得到（`dir`、带 `|` 或 `&&` 的整行也一样）；`>regedit`、`>services.msc`、`>%appdata%`、`>shell:startup` 和运行框一样直接打开。`shell:startup` 这类系统位置不带 `>` 也认。`Ctrl+Shift+Enter` 以管理员身份运行。只打一个 `>` 列出以前运行过的命令，最新的在上，接着打字就只留下包含这些字的。中文输入法打出的 `＞`、`》` 也算；在哪个标签页里打都行。必须带 `>` 是有意的：`

---

### [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) `✅ 正式版` `26-0.5`

发布时间：2026-12-07（15 分钟前）｜ [查看 Release](https://github.com/zhongjitianqianguai/ScopeView-releases/releases/tag/26-0.5)

# 域见 ScopeView 0.5

**强烈建议更新。**

域见让你按应用查看 LSPosed 作用域、发现适用的模块，并在同一处检查和安装更新。

**本次更新**

- **界面与配色**。统一 M3E 和 MIUIX 各自的深浅色卡片、按钮、搜索框与文字样式。设置改为分组展示，将主题和配色集中管理。可直接切换默认、自定义和随机配色，分别编辑深浅配色并预览。
- **液态玻璃与炫彩**。卡片和悬浮底栏支持液态玻璃，页面、吸顶区域和卡片的炫彩背景保持对齐。液态玻璃、页面炫彩和底栏炫彩可单独开关。
- **导航与返回**。点按更快起步，长按横拖时底栏选中反馈和页面跟手移动。切页有连贯过渡，修复旧页闪色和吸顶搜索框位移。详情打开和预测返回衔接更平滑，保留原页滚动位置，支持从两侧边缘返回和中途取消。
- **作用域**。首屏优先加载，后续卡片分批补齐。仓库应用详情的优先显示与组内排序独立，可选不优先、已启用、已安装或未安装优先，并按名称、Star 数量、时间等字段排序。修复过时的更新入口及外部安装、卸载后列表未刷新的问题。
- **模块更新**。可在「更多」忽略当前版本或始终忽略更新，也可在设置恢复。仅忽略此版本时，新版本仍会提醒。搜索从首项显示并保留多选，关闭普通更新角标后仍能看到选中状态。
- **批量更新与选包**。刷新期间仍可使用已核实的更新。等待项可手动改用同来源、同通道的新版 APK，已装到目标版或更高版会跳过，队列也会重新核对已保存的忽略设置。全局和专用文件规则走同一套匹配流程，选包时跳过已经按规则选定的附件，取消编辑回到原入口。
- **安装、卸载与库存**。符合条件的模块可以确认后通过 Root 为当前 Android 用户卸载，安装状态变化时自动复查，结果同步到模块与作用域列表。完整扫描清理确实消失的模块，保留 APK 暂时读不到的记录。首次安装失败后保留系统安装入口，重装核对 APK 和签名，取消下载后停止尝试备用地址。普通已装应用也可从设置里的自定义 GitHub 来源查版本和选包。
- **发现与阅读**。展开和收起下载区更平滑，版本说明加载时按钮位置更稳定。下载按钮继续显示进度，去掉重复细线。仓库撤下的模块显示缺失状态，旋转屏幕后 README 和版本说明保留阅读位置，双语内容可按设置转换简繁。
- **仓库与通知**。正常刷新显示目录获取时间，实际使用缓存或备用来源时再标明。来源与通道跟随当前管理器或应用内选择。回退目录保留已知较新的内容，正确处理仓库撤回的版本及作用域声明、分页隐藏条目和检查不完整时的更新提醒。
- **备份与稳定性**。配置导入导出在后台处理，失败可回滚并能在重开后恢复，保留发现页分页。改进常驻通知重试、Root 临时故障恢复、强停与重载结果核对，以及更新与扫描诊断。

感谢 os girl Kikai 持续提供细致的 UI 反馈与建议。

你的 Star  是我持续更新的最大动力。

<details><summary>查看原文</summary>

## English

**We strongly recommend updating.**

ScopeView shows LSPosed scopes by app, helps you find modules for an app, and lets you check and install updates in one place.

**What’s new**

- **Interface and palettes.** M3E and MIUIX each use consistent cards, buttons, search fields and text in light and dark modes. Settings are grouped, with theme and palette controls together. Switch directly between default, custom and random palettes, and edit or preview light and dark colors separately.
- **Liquid glass and color.** Liquid glass covers cards and the floating dock. Colorful pages, pinned controls and cards share an aligned backdrop. Glass, page color and dock color have independent switches.
- **Navigation and back.** Taps start transitions sooner, and press-and-drag follows your finger in both the dock and the page. Page transitions fix outgoing color flashes and pinned search jumps. Detail opening and predictive back preserve scroll position and support both edges and gesture cancellation.
- **Scopes.** Visible rows load first and the rest follow in batches. In repository app details, choose no priority or put enabled, installed or uninstalled modules first, then sort within each group by name, stars, date or another field. Stale update actions and lists now reconcile after external installs or uninstalls.
- **Module updates.** Use More to ignore this version or always ignore updates, and restore either in Settings. New releases reappear after a one-version ignore. Search returns to the first result and keeps your selection, which remains visible with ordinary update badges disabled.
- **Batch updates and APK selection.** Use confirmed updates while the check continues. Switch a waiting item to a newer APK from the same source and channel. Items already updated to the target or higher are skipped, and the queue rechecks saved ignores. Global and per-module file rules share matching logic, the picker skips already resolved items, and Cancel returns to the ru

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.10.3`

发布时间：2026-12-06（4 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.10.3)

一次迁移，“0096”，一张新表。在启动此映像之前运行“migrate”：在它运行之前，组会话的历史路由会回答“500”。一个组现在需要七个角色，并且在启用“[tasks.chat_reaction]”的情况下，组的成员在升级时开始对用户的消息做出反应，而无需进行新的配置。具有自己的控制器或反应提示的部署需要更改行。部署前请阅读迁移指南。

## 特点

- **七人小组** (#649)。一个组最多可容纳七个角色；它容纳了三个。添加第八个答案“409 group_full”。后备规则保持不变：在没有董事的情况下，每位在座成员均按加入顺序发言。导演的“[同框]”行列出了本轮就座的手柄，并且示例导演提示不再命名三个。
- **群组中的`chat_reaction`（#649）。启用“[tasks.chat_reaction]”后，每个坐在小组中的成员都会根据该块的“概率”为自己滚动，无论她是否说话，因此一条消息可以携带多个反应。每次点击都是该会员自己的一次调用，其有效负载获得“[群友的回复]”。反应存在于“engine.chat_message_reactions”（迁移“0096”）中，从两个历史路由作为组用户行上的“反应”返回，并由下一轮的每个发言者在“[反应]”中读取。没有框架宣布它们。用户自己在群组线路上的反应仍然是“409”。

## 板条箱

- `eros-engine-core`: `group::MAX_GROUP_MEMBERS` 是 `7` (#649)。
- `eros-engine-store`：`GroupRepo` 获得 `add_reaction_if_live`、`reactions_for` 和 `reactions_since_previous_user_row`，以及新的 `GroupReaction` 和 `GroupReactedMessage` (#649)。
- `docs/migration/` 下的迁移注释列出了 crate 用户在此版本中遇到的所有更改。

## 文档

- 参考页和迁移注释 (#651)。角色卡页面移至“docs/eros-character/”；他们的文件名没有改变。

<details><summary>查看原文</summary>

One migration, `0096`, a new table. Run `migrate` before you start this image: until it runs, the history routes of a group session answer `500`. A group now takes seven personas, and where `[tasks.chat_reaction]` is on, the members of a group start reacting to the user's messages on upgrade, with no new configuration. A deployment with its own director or reaction prompt has lines to change. Read the migrating guide before you deploy.

## Features

- **Groups of seven** (#649). A group holds up to seven personas; it held three. Adding an eighth answers `409 group_full`. The rule fallback is unchanged: with no director, every seated member speaks, in join order. The director's `[同框]` line lists the handles seated this turn, and the example director prompt no longer names three.
- **`chat_reaction` in a group** (#649). With `[tasks.chat_reaction]` on, every member seated for a group turn rolls for herself against the block's `probability`, whether or not she spoke, so one message can carry several reactions. Each hit is one call of that member's own, and its payload gains `[群友的回复]`. Reactions live in `engine.chat_message_reactions` (migration `0096`), come back from both history routes as `reactions` on the group's user rows, and are read by every speaker of the next turn in `[reactions]`. No frame announces them. The user's own reaction on a group line is still a `409`.

## Crates

- `eros-engine-core`: `group::MAX_GROUP_MEMBERS` is `7` (#649).
- `eros-engine-store`: `GroupRepo` gains `add_reaction_if_live`, `reactions_for` and `reactions_since_previous_user_row`, with the new `GroupReaction` and `GroupReactedMessage` (#649).
- The migrating notes under `docs/migrating/` list every change a crate user meets in this release.

## Docs

- The reference pages and the migrating notes (#651). The character card pages moved to `docs/eros-character/`; their file names are unchanged.

</details>

---

### [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) `📝 提交` `636ab9f`

发布时间：2026-12-07（1 小时前）｜ [查看提交](https://github.com/Claude-Guardian/Claude-Guardian/commit/636ab9fac5dffcb63c9962cd16fb22ed3b5a0c88)

*（原文，翻译暂不可用）*

docs(exit): note trade-offs of using Windows as self-built proxy exit

---

### [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) `✅ 正式版` `v0.27.0`

发布时间：2026-12-06（5 小时前）｜ [查看 Release](https://github.com/rootSunc/CNEquity/releases/tag/v0.27.0)

**日更内存和审计耗时大幅下降、通达信卡死与同花顺盘中日线修复，北向资金净额退役并删除期货分钟线**

CNEquity 0.27.0 已发布至 PyPI。开源 A 股本地数据湖，用于量化研究、回测与 AI Agent。

```bash
python -m pip install --upgrade cnequity==0.27.0
```

- 变更：目录库里的修订记录表（`_revisions`、`_revision_history`）改由不分市场的引擎核心统一定义。升级后第一次写入时，这两张表会自动补上缺的列（如 `rejected`，以及历史表里的行数和摘要列），旧行的这些列为空；已有的修订、当前版本和快照都不变，不需要手动操作。
- 性能：`cne serve` 看板的数据集清单在真实湖上热读取从约 5.8 秒降到约 0.9 秒，结果不变。原来汇总一次要打开目录库四十多次，并为每个数据集各读一遍覆盖账本；现在同一进程里每个湖只保留一个只读目录连接，账本在两次提交之间只读一次。
- 变更：复权因子诊断快照（`meta/quality/factor_diagnostics`）和复权因子修复的续跑位置改按数据集的修订号识别，不再按内部路径。已有的诊断快照不再被读取（它本来也只对应生成它时的那一版因子），下次 `cne repair adj_factors` 会重新生成；该命令的分批续跑从头开始一次。按成交补状态行的修复记录里，`input_roots` 改名为 `input_revisions`，记录的是修订号。
- 修复：快照不含复权因子缓存（`meta/adj_factors_cache`）时，恢复会用湖里存的全部复权因子重建这份缓存，不分来源；按公司行动算出的和来自 baostock 的因子因此被当成新浪的序列，派生时标成 `sina`，与新浪的对照也失去意义。现在不再重建，恢复后的湖第一次派生时像新湖一样向新浪重新获取；带缓存的快照不受影响。
- 性能：日更进程的内存峰值主要来自两处读全部历史的操作：财报（`financial_statement_items`）每天为了判断补出的旧期数据是否已存，把全部约 4,200 万个主键读进来（约 4 GB）；审计里的分钟线检查为了去重把一周的分钟线全部排序（约 1.5 GB）。现在财报只读当天涉及的代码和报告期，分钟线在目录库记录主键唯一时不再排序，结果与之前相同。在湖的副本上实测，财报这一步从约 4.0 GB 降到 0.85 GB，审计从 2.9 GB 降到 2.4 GB，核心组加审计在同一进程里的峰值约 2.4 GB（之前日更峰值 4.8 至 12.9 GB）。
- 修复：日线在通达信取不到时最后会用同花顺的年度 K 线补缺，但同花顺在收盘后几个小时内给出的当天 K 线可能还停在盘中（12-02 傍晚有 144 只成交量只有全天一小部分，收盘价最多差 897 bps），这些错误日线直接写进了湖里，并被审计的交易所收盘价核对拦下。现在当天的同花顺日线必须与当天存下的新浪收盘行情一致（收盘价差 10 bps 以内、成交量不少于新浪的 99%）才写入，对不上或没有新浪行情的留给之后的运行补；含当天 K 线的年度文件也不再缓存复用。已经写进湖里的这类日线可用 `cne repair ths-bars --start … --end … --apply` 修复：对与当天新浪行情对不上的同花顺日线重新请求，新取到的与新浪一致才整行替换。
- 修复：日线补缺的最后一步会逐只股票向同花顺请求，断网时每只都要等到连接失败，五千多只要跑十几个小时，日更迟迟不能结束、也交不到重试。现在连续 12 只失败就停下，剩下的记为失败，留给 `cne run retry` 补。
- 修复：缓存的通达信服务器连不上时，底层连接失败没有报错，客户端照样当作已连上，之后每个请求都超时，也不会换一台服务器。现在连接失败会报错，并重新挑选服务器。
- 修复：挑选通达信服务器时只试取 1 根 K 线，有的服务器这一项能答，但整页（800 根）只回一个条数、不带数据，被选中后日线每只股票都读不出来。现在试取一整页；日线读到这种坏页时，断开连接、重新挑服务器后再请求一次。
- 修复：通达信并发上限为 1 时（`cne init --profile demo` 和 macOS/Windows 默认安装都是这个值），取数线程先占住唯一的名额再去连接；如果这时要重新挑服务器（还没缓存过服务器，或缓存的服务器握手失败），挑服务器的探测线程也要等这个名额，`cne init` 就停在 “waiting for tdx_protocol concurrency slot” 一直不动（#67）。现在先建好连接再占名额。另外两处防

---

### [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) `📝 提交` `a6a9f3f`

发布时间：2026-12-07（24 分钟前）｜ [查看提交](https://github.com/freestylefly/awesome-gpt-image-2/commit/a6a9f3f1b2c72b19dc34f7bacf0f275035aadf54)

*（原文，翻译暂不可用）*

Remove expired Deepsider API sponsorship

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-12-07（9 分钟前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `99f6a83`

发布时间：2026-12-07（2 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/99f6a838af92fc812f8706637900aaa533f0c431)

*（原文，翻译暂不可用）*

收录 EveryGen AI、Civika、Audio Studio AI、Token 用量口径核对台、Catplay，整理 12-07 区块

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `a87df3f`

发布时间：2026-12-07（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/a87df3f0ac17b08a970e541d3c68a27037dc7ddd)

*（原文，翻译暂不可用）*

chore(deps-dev): bump wrangler from 4.169.1 to 4.170.0 in /workers/repository-mirror in the routine-updates group (#453)

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202612062234`

发布时间：2026-12-06（5 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202612062234)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `3cdcae1`

发布时间：2026-12-06（5 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/3cdcae1a04c270ffa3ee774e6c280a669e3e53bf)

*（原文，翻译暂不可用）*

20261206

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `4b3b2bb`

发布时间：2026-12-06（4 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/4b3b2bb67eab6aa2499cfb65189b995c8a6266fe)

*（原文，翻译暂不可用）*

Update 2026/12/07

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `fab154b`

发布时间：2026-12-07（3 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/fab154b735e4e3a767eaf1755233aa9f665ed72c)

*（原文，翻译暂不可用）*

2026-12-07

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.7-8826.gf4e6c4d`

发布时间：2026-12-07（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.7-8826.gf4e6c4d)

*（原文，翻译暂不可用）*

Source commit: f4e6c4d149f0dcebdec4ee7b2d881e58abd88f79

Changes since v2026.12.6-8825.ga9947d0:
- f4e6c4d fix: use www host for portfolio page (#24153)
- f222d0a test: restore the v2 API feed test (#24151)

---

### [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) `✅ 正式版` `v2.6.1`

发布时间：2026-12-07（2 小时前）｜ [查看 Release](https://github.com/ZCShou/GoGoGo/releases/tag/v2.6.1)

# 地图、定位与线路
- 新增地图来源切换。 在「我的 → 地图与服务 → 地图来源」中，**可选择高德地图、百度地图或 OpenStreetMap**。位置页、线路页和线路编辑页共用这项设置，重新打开应用后保留选择。
    > 搜索失败可以尝试切换其他地图

- 新增 OpenStreetMap 模式。 无需地图密钥即可使用，支持地点搜索、根据坐标查询地址、浅色和夜间地图。放大后可查看更多小路、建筑轮廓、门牌号和兴趣点；矢量底图加载失败时会尝试备用栅格底图。
- 新增百度地图模式。 支持地图选点、地点搜索、地址查询和设备定位。高德和百度可使用卫星图；地图类型菜单会按当前地图来源显示可用选项。未配置相应密钥时会给出提示。
- 切换地图时保留现场。 更换底图后保留当前视野、缩放、标记和已绘制的线路。改进长距离线路和跨国际日期变更线线路的绘制，保留中间途经点。
- 改进真实位置显示。 高德、百度分别使用对应定位服务，OpenStreetMap 使用 Android 系统定位。只有可见地图需要显示当前位置时才持续请求定位；关闭位置显示后，仍可点定位按钮获取一次位置。
- 减少地图意外跳转。 已选好地点时，首次收到手机定位不会把地图拉走。在线路页输入坐标或从历史记录打开线路时，会把目标移到下方搜索面板上方，方便继续选点。
- 改进地点搜索和历史地址。 支持实体键盘回车和数字键盘回车，提交搜索后自动收起键盘。搜索缓存按地图来源区分；再次保存同一坐标时优先复用已有地址，旧记录缺少地址时会补全。

# 位置模拟与方位角
- 提高不同设备上的模拟兼容性。 GPS、网络定位和融合定位分别启动与恢复。个别定位源不可用时，其余可用定位源仍可继续模拟。应用会列出当前可用来源，并提示使用其他定位源的应用仍可能取得真实位置。
- 完善启动失败提示。 启动前会检查系统选定的模拟位置应用。所有定位源都不可用、首次模拟位置写入失败或权限被撤销时，会停止服务并显示原因，避免界面误报“正在模拟”。
- 支持在模拟过程中调整方位角。 运行中修改固定方位角即可生效。设为 0° 时地图方向指示跟随手机，线路播放按行进方向上报；设为 360° 可固定正北。
- 模拟通知改为静默刷新。 启动模拟时保留首次提醒，之后更新运行状态时不会反复响铃或振动。
应用分身与更新
- **分身可分别配置高德 Key 和百度 AK。 两项均可选；都留空时使用 OpenStreetMap。创建和重建页面补充了使用分身包名及签名 SHA-1 申请密钥的说明。**
    > 分身功能将很快开放，开放后用户可以自行去地图申请自己的 KEY 来仅供自己使用，包名也可以随便改成自己的！

- 改进分身编辑与草稿恢复。 单独修改百度密钥、清空已有密钥或恢复未提交的输入，都能正确反映到生成的分身中。分身列表分别显示两项密钥的配置状态，并遮盖已填写的值。
- 修正分身更新入口。 分身内点击更新会直接打开主应用进行重建，避免进入官方 APK 的下载或安装流程。主应用继续按当前版本策略处理下载和安装。
语言、账号与反馈
- 新增简体中文、英文和跟随系统三种语言选项。 可在「我的」页面切换。日期、相对时间、通知频道、客服回复标题和服务端提示会随所选语言显示。
- 重写英文操作提示。 统一了分身、路线、途经点、地图密钥和位置模拟等术语，修正了分身生成与删除、地图搜索失败、退出账号和更新安装时容易误解的英文。
- 新增平台账号停用申诉。 完成身份验证后，可在应用内填写申诉原因、查看审核状态和处理意见。审核中会阻止重复提交；提交回执和审核结果通过邮件通知。
- 改进反馈会话导航。 从「帮助与反馈」、消息中心或系统通知进入时，会按“问题反馈”或“功能建议”打开对应会话，切换语言后仍能找到原来的消息记录。
- 优化账号页面。 统一登录、注册、修改账号资料和注销账号等页面的按钮状态与深色模式显示；用户名仍在修改冷却期时，会显示下次可修改的日期。人机验证弹窗会收起当前用不到的确认按钮。

# 隐私与协议
- 四份产品文件均提供中英文版本。 用户协议、隐私政策、个人信息收集清单和第三方信息共享清单会按应用语言优先加载线上版本，网络不可用时可阅读安装包内的对应语言副本。
- 补充 VirtGO 专属数据说明。 分别说明真实定位、模拟位置、地图搜索、历史记录、GPX 文件和分身资料的处理方式，并列出高德、百度及 OpenStreetMap 模式下涉及的服务提供方。
- 统一注册确认文案。 应用与官网均明确区分“同意用户协议”和“已阅读隐私政策”，两份文件可分别打开查看。

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-07 | 9 分钟前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 15 分钟前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.0-rc.1` | 测试版 | 2026-12-07 | 19 分钟前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 24 分钟前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.7-8826.gf4e6c4d` | 正式版 | 2026-12-07 | 1 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.71.0` | 正式版 | 2026-12-07 | 1 小时前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.1` | 正式版 | 2026-12-07 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-07 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-07 | 2 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-07 | 3 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.10.3` | 正式版 | 2026-12-06 | 4 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-06 | 4 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-06 | 5 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.27.0` | 正式版 | 2026-12-06 | 5 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612062234` | 正式版 | 2026-12-06 | 5 小时前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 7 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.9` | 正式版 | 2026-12-06 | 10 小时前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.2` | 正式版 | 2026-12-06 | 10 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.3.0-build.8` | 测试版 | 2026-12-06 | 10 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 10 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-06 | 12 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 12 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-06 | 13 小时前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.0` | 正式版 | 2026-12-06 | 13 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.1` | 测试版 | 2026-12-06 | 16 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 17 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.23` | 正式版 | 2026-12-06 | 17 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 17 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 18 小时前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 20 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.06.2-release` | 正式版 | 2026-12-06 | 21 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-06 | 21 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 21 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 23 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-05_22-33` | 正式版 | 2026-12-05 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.5` | 正式版 | 2026-12-05 | 1 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.6` | 正式版 | 2026-12-05 | 1 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-05 | 1 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.39` | 正式版 | 2026-12-05 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.14` | 正式版 | 2026-12-05 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261205.47494664280.1.gbb3209f684b1` | 测试版 | 2026-12-05 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 1 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 2 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 2 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 2 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 2 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2002` | 测试版 | 2026-12-04 | 2 天前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.7` | 正式版 | 2026-12-04 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 2 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 3 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 3 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 3 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 4 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 4 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 4 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 4 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 4 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 4 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 4 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 4 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 4 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 5 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 5 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 5 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 5 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 5 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 5 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 5 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 5 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 5 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 6 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 7 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 7 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 9 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 9 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 9 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 9 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 10 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 10 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 10 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 10 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 10 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 10 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 10 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 10 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 10 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 11 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 11 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 11 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 11 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 13 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 14 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 14 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 15 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 16 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 16 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 17 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 19 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 19 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 22 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 22 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 23 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 23 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 24 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 24 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 25 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 25 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 26 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 26 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 27 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 27 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 28 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 28 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 28 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 29 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 29 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 1 个月前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 1 个月前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 个月前 |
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
| [elie222/rakazo](https://github.com/elie222/rakazo) | `android` | 正式版 | 2026-10-10 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 3 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 4 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 4 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 4 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 5 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 5 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 5 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 6 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 6 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 10 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 10 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 11 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 12 个月前 |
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