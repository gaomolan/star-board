# ⭐ Star 动态看板

> 生成时间：2026-12-08 12:35:05 UTC ｜ 共 229 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `✅ 正式版` `v0.12.1`

发布时间：2026-12-08（3 小时前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.12.1)

(2026-12-08)

### 修复

- 右键菜单不再显示相同的内容两次：Windows的“新建”和“在终端中打开”留下更多选项，其中Arke的菜单有自己的菜单，并且以两种方式添加一行的程序显示一次。新功能现在还具有商店应用程序添加的类型，例如 Paint 的位图图像，以及新功能 › 快捷方式打开 Windows 向导，而不是留下空快捷方式 (#702) (#853) (#941)
- 关闭窗口可以恢复其记忆。只要 Arke 在托盘中运行，每个窗口都会用关闭按钮或 Alt+F4 关闭，以保留大约 30 MB 内存和 90 MB 图形内存 (#986) (#658)
- 预览包含很长行的文本文件（例如单行的 JSON 文件）非常流畅 (#951)
- 较小的修复：放置在搜索结果中的文件夹中的文件将进入该文件夹；选择粘贴在原件旁边的副本； Esc 取消按住 Ctrl 的拖动； Shift+Left 和 Shift+Right 扩展图标视图中的选择范围 (#990)；使用扩展名隐藏重命名会删除末尾键入的空格（#998）；当问题打开时，窗口可以移动（#996）；侧边栏的按钮不再进入顶部的选项卡（#985）；设置显示 Win+E 为关闭状态，而 Arke 不打开文件夹；缓慢启动不再打开第二个窗口（#933）
- 删除到回收站时，首先检查其中的文件夹是否确实是您的，而不是链接或其他用户的，否则将删除留给 Windows。这对于多人使用的 PC 来说很重要
- 在 SFTP 和 WebDAV 服务器之间移动和复制更加安全：Windows 上名称相同的文件（A.txt 和 a.txt）均以各自的名称到达，被替换的文件将保留到新文件完成为止，并且只有在复制其中的所有内容后，才会删除移动的文件夹
- arke --restore-explorer 也可在便携式副本中工作，适用于打开文件夹的 Arke 被删除时
- Arke 在后台运行时打开窗口速度更快：一旦需要窗口，它就会恢复全速（#933）
- 取消副本

<details><summary>查看原文</summary>

(2026-12-08)

### Fixes

- The right-click menu no longer shows the same thing twice: Windows' New and Open in Terminal leave More options, where Arke's menu has its own, and a program that adds one row two ways shows it once. New now also has the types Store apps add, such as Paint's bitmap image, and New › Shortcut opens Windows' wizard instead of leaving an empty shortcut (#702) (#853) (#941)
- Closing a window gives its memory back. Each window closed with its close button or Alt+F4 used to keep about 30 MB of memory and 90 MB of graphics memory for as long as Arke ran in the tray (#986) (#658)
- Previewing a text file with very long lines, such as a JSON file on a single line, is smooth (#951)
- Smaller fixes: files dropped on a folder in search results go into that folder; a copy pasted beside the original is selected; Esc cancels a drag with Ctrl held; Shift+Left and Shift+Right extend the selection in the icon views (#990); renaming with extensions hidden drops spaces typed at the end (#998); the window can be moved while a question is open (#996); the sidebar's buttons no longer run into the tabs on top (#985); Settings shows Win+E as off while Arke doesn't open folders; a slow start no longer opens a second window (#933)
- Deleting to the Recycle Bin first checks that your folder in it really is yours, not a link or another user's, and otherwise leaves the delete to Windows. This matters on a PC several people use
- Moving and copying to and from SFTP and WebDAV servers is safer: files whose names are the same on Windows (A.txt and a.txt) all arrive under names of their own, a file being replaced stays until the new one is complete, and a moved folder is only deleted once everything in it has been copied
- arke --restore-explorer works from a portable copy too, for when the Arke that opened folders was deleted
- Arke opens a window faster while it runs in the background: it goes back to full speed as soon as a window is asked for (#933)
- Canceling a copy

</details>

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.76.0`

发布时间：2026-12-08（1 分钟前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.76.0)

*（原文，翻译暂不可用）*

Win顺 0.76.0：截图晾衣绳上的图可以拖着排顺序，也可以设成按住一个键才放下；多了“截图并直接复制”的快捷键；鼠标手势可以斜着画；翻译用会思考的模型时不再干等；剪贴板历史有几万条时照样打开。截图与录屏更新到 1.1.66，鼠标手势更新到 2.5.0，翻译更新到 2.7.0。

## 下载 · Downloads

- **WinShun-0.76.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.76.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.76.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror

插件库里的截图与录屏更新到 1.1.66，鼠标手势更新到 2.5.0，翻译更新到 2.7.0，浏览器书签更新到 2.2.3，本地模型更新到 1.2.1，权限都不变，已装的会自动更新。其他官方插件这一版没有变化。

The plugin library has Screenshot and recording 1.1.66, Mouse gestures 2.5.0, Translate 2.7.0, Browser bookmarks 2.2.3 and Local models 1.2.1; permissions unchanged, installed copies update by themselves. The other official plugins are unchanged.

## 新功能 · What's new

- **晾衣绳上的图可以排顺序（截图与录屏 1.1.66）。** 按住一张图沿着绳子左右拖，其他图像浏览器标签页那样给它让位，松手就挂在那里；往下拖离绳子仍是把图片文件拖到别的程序里。顺序重启后还在；新图照旧挂在最右边，绳子满了让位的仍是最早的那张。

  **Pictures on the clothesline can be put in order (Screenshot and recording 1.1.66).** Hold a picture and move it along the line: the others make room as browser tabs do, and it hangs where you let go; pulled down off the line it still goes into another program as a file. The order is kept over a restart; a new picture still hangs at the right, and the oldest still gives way when the line is full.

- **晾衣绳可以设成按住一个键才放下（截图与录屏 1.1.66）。** 截图设置“截图晾衣绳”里新增“同时要按住的键”（`Ctrl` 或 `Shift`，默认不用按）：选了之后，鼠标单独碰到屏幕顶边不会再把它带下来，按住这个键再停到顶边中间才放下，放下

---

### [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) `✅ 正式版` `v0.2.9`

发布时间：2026-12-08（2 小时前）｜ [查看 Release](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G/releases/tag/v0.2.9)

版本 v0.2.9：分层 120 秒 MCP 工具超时、<system> 折叠防护和 Gemini 控件/气泡修复

<details><summary>查看原文</summary>

Release v0.2.9: layered 120s MCP tool timeouts, <system> folding guard, and Gemini controls/bubble fixes

</details>

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `29005b6`

发布时间：2026-12-08（3 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/29005b65d6727d17c4fc30672389fcecaace9e75)

*（原文，翻译暂不可用）*

Fix: restore ip/telegram output filename in build-telegram.ts (#123)

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `f328a55`

发布时间：2026-12-08（6 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/f328a552f443fe8ebcaba7c110bf89a816b9066c)

*（原文，翻译暂不可用）*

Update TikTok icon series and companion README/preview/JSON (3,034 icons)

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.6.1-nightly.20261208.48011635621.1.g4872ec9a6cc5`

发布时间：2026-12-08（4 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.6.1-nightly.20261208.48011635621.1.g4872ec9a6cc5)

每晚构建身份（不稳定）。来源：4872ec9a6cc5dafc04b696eadec487bf5479e5ad
NIGHTLY.json SHA256：0fba3ed3166609677b325441c59eaf732bbb147cbcc884c96c02473982a935a3

<details><summary>查看原文</summary>

Nightly build identity (not stable). Source: 4872ec9a6cc5dafc04b696eadec487bf5479e5ad
NIGHTLY.json SHA256: 0fba3ed3166609677b325441c59eaf732bbb147cbcc884c96c02473982a935a3

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `531c3c5`

发布时间：2026-12-08（5 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/531c3c595a38b92f2e55483dd0c4c465e2e772eb)

同步引擎

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.11.0`

发布时间：2026-12-08（5 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.11.0)

无需迁移，无需新路由，无需新配置密钥，线路上不会出现任何中断。由于没有客户端发送“milk_tea”，也没有带有新密钥的卡，每个提示都是原来的样子，除了内置的作曲家提示为外套增加了一个句子。四种新的事件类型是从升级中提取的，“下雪”仅在她的时钟上从十二月到二月，因此在部署之前在客户的目录中给它们添加标签，或者禁止它们。具有自己的作曲家提示的部署必须添加外套句子，具有自己的衣柜管家提示的部署应添加“[穿衣趋势]”阅读。部署前请阅读迁移指南。

## 特点

- **角色卡 1.5** (#661)。 `spec_version` `"1.5"` 在 BYOC 和基因组写入路径上被接受。它添加了十一个“art_metadata”键：“reading”、“bet”和“decorum”（“love”、“neutral”或“dislike”）； `traditional`、`loves_family`、`loves_money`、`fear_cold`、`fear_heat`、`narcissistic` 和 `milk_tea` （布尔值）；和“政治”（“左”、“右”、“无政府主义者”、“乌托邦”或“非政治”）。每个表示某事的按键都会在她的回复提示中在她的身份后面添加一句话； `milk_tea` 是一个习惯键，不添加任何内容。
- **卡上的重量和滚动** (#661)。 “读书”让她读书的次数增加了三倍，或者说是三分之一； “自恋”让她自拍的频率增加了三倍； “恐惧热”让她想要泡温泉或桑拿的频率是原来的三分之一。在法官面前，“赌注”决定她如何下注，在“冒险”之前； ‘loves_money’ 三分之二收取‘小费’或贵重物品； ‘fear_cold’拒绝滑雪，‘fear_heat’桑拿、温泉、日光浴或火锅，三者两分。
- **奶茶**（#661）。 `give` 接受消耗品 `milk_tea`（杯）。它像饮料一样徘徊不去，不需要移动，节食也不会拒绝它。这也是第十一个习惯键，计入她的渴望。
- **雨和雪** (#661)。 “下雨”和“下雪”都是简短的事件，被讲述并且永远不会离线。雪只在十二月出现

<details><summary>查看原文</summary>

No migration, no new route and no new configuration key, and nothing breaks on the wire. With no client sending `milk_tea` and no card carrying the new keys, every prompt is what it was, except that the built-in composer prompt gains one sentence for the coat. The four new event kinds are drawn from the upgrade on, `snowing` only from December to February on her clock, so give them labels in a client's catalog, or disallow them, before you deploy. A deployment with its own composer prompt must add the coat sentence, and one with its own wardrobe steward prompt should add the `[穿衣倾向]` reading. Read the migrating guide before you deploy.

## Features

- **Character card 1.5** (#661). `spec_version` `"1.5"` is accepted on the BYOC and genome write routes. It adds eleven `art_metadata` keys: `reading`, `bet` and `decorum` (`love`, `neutral` or `dislike`); `traditional`, `loves_family`, `loves_money`, `fear_cold`, `fear_heat`, `narcissistic` and `milk_tea` (booleans); and `politics` (`left`, `right`, `anarchist`, `utopian` or `apolitical`). Each key that says something adds one sentence to her reply prompt, after her identity; `milk_tea` is a habit key and adds none.
- **Weights and rolls from the card** (#661). `reading` makes her read three times as often, or a third as often; `narcissistic` makes her take selfies three times as often; `fear_heat` makes her want a hot spring or a sauna a third as often. Before the judge, `bet` decides how she takes a bet, ahead of `risky`; `loves_money` takes a `tip` or a valuable two times in three; `fear_cold` turns down skiing, and `fear_heat` a sauna, a hot spring, sunbathing or hot pot, two times in three.
- **Milk tea** (#661). `give` accepts the consumable `milk_tea` (杯). It lingers as a drink does and moves no need, and a diet does not turn it down. It is also the eleventh habit key, counted toward her craving.
- **Rain and snow** (#661). `raining` and `snowing` are short events, told and never offline. Snow comes only in Decem

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-12-08（4 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.4.0-build.2`

发布时间：2026-12-08（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.4.0-build.2)

*（原文，翻译暂不可用）*

## 2.4.0 — Desktop build 2

### Features

- The performance view now includes background sessions when the GUI is closed, with unified CPU and memory summaries and timelines. (#2812)
- You can clear all local clipboard history, including favorites and entries excluded from automatic cleanup, from Storage & Backup after confirmation; source files and custom receive-folder files are preserved. (#2802)

### Fixes

- Floating Stack now uses `Ctrl+Alt+C` as its default toggle shortcut on macOS, Windows, and Linux. (#2801)
- The startup window now fills the full content area while Unic is preparing.
- Homebrew now reliably discovers the latest stable desktop update.

<details>
<summary>中文变更日志</summary>

### 新功能

- 性能视图现在会纳入 GUI 关闭后的后台运行时段，并统一展示 CPU、内存摘要和趋势图。（#2812）
- 你现在可以在「存储与备份」中确认清空本机全部剪贴板历史，包括收藏和自动清理排除的条目；源文件和自定义接收目录中的文件会保留。（#2802）

### 修复

- Floating Stack 现在在 macOS、Windows 和 Linux 上统一使用 `Ctrl+Alt+C` 作为默认切换快捷键。（#2801）
- Unic 启动准备期间，窗口现在会填满整个内容区域。
- Homebrew 现在可以稳定发现最新的稳定版桌面更新。

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/1cc3a2b9b11c30ace9df49f97a8d20cc0d63d80f

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.4.0-build.2` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `1cc3a

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.4.0-released`

发布时间：2026-12-08（4 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.4.0-released)

## 4.4.0

- **新增长图与长页面 PDF 自适应分页**：自动将网页长截图等纵向长图和超长 PDF 页面切分为接近常规页面比例的多页后再解析。原生 PDF 优先矢量切分，保留文字层与图形；超高表格在完整行边界处分割。命令行、WebUI、API 与 Doclib 统一使用分页结果，WebUI 的预览与双向溯源自动切换到实际解析的 PDF。
- **改善布局检测**：PP-DocLayoutV2 的 Torch 与 ONNX 后端统一使用 Pillow Lanczos 缩放，提高跨后端结果一致性；多个独立子表已覆盖整体表格框时过滤外层总框，减少表格重复输出。
- **修复公式定界符配对**：修复公式识别结果中 `\left`/`\right` 跨花括号分组的配对和数量失衡问题，保留可见分隔符及其上下标，减少公式渲染失败。
- **提升 Router 长时间运行稳定性**：修复任务租约续期导致的 HTTP 连接池耗尽，为续期请求设置读取期限，并将 worker 健康探测隔离到独立连接池，避免高负载下服务失去响应。API 客户端未指定页范围时不再提交空的 `page_range`。
- **兼容 Transformers 5.26+**：加载布局模型时关闭默认启用的 Hub kernels，避免离线或受限网络环境下在线校验失败。
- **改版文档站**：重新设计文档站主题，新增在线演示选择页，完善快速开始与 Windows 安装指南；WebUI 页头新增文档入口。

**依赖更新**：DocVortex 最低版本提升至 `0.8.1`；vLLM 版本范围调整为 `>=0.29.0,<0.31.0`，Docker 基础镜像更新至 `vllm/vllm-openai:v0.30.0`。

**兼容性提示**：长页面分页默认开启，可设置 `MINERU_LONG_PAGE_PAGINATION=off` 关闭，或通过 `MINERU_LONG_PAGE_MAX_HEIGHT_PX` 调整单页高度上限（默认 `3400`）。发生分页时，Tasks 默认结果包附带 `pagination/source.pdf` 与 `pagination/plan.json`，记录实际解析的 PDF 及其与源页的映射。Docker 镜像的 GPU 要求提升至 Turing 及以上架构（Compute Capability ≥ 7.5）。

<details><summary>查看原文</summary>

## 4.4.0

- **Adaptive pagination for long images and long PDF pages**: Automatically split tall images such as long web screenshots and overly long PDF pages into multiple pages with near-standard proportions before parsing. Native PDFs are split as vectors first, preserving the text layer and graphics, and very tall tables are split at complete row boundaries. The CLI, WebUI, API, and Doclib all use the paginated result, and WebUI preview and bidirectional source tracing automatically switch to the PDF that was actually parsed.
- **Improve layout detection**: The Torch and ONNX backends of PP-DocLayoutV2 now both use Pillow Lanczos resizing for more consistent results. Outer table boxes already covered by multiple independent subtables are filtered out to reduce duplicate tables.
- **Fix formula delimiter pairing**: Repair cross-group and unbalanced `\left`/`\right` pairs in formula recognition output while preserving visible delimiters and their scripts, reducing formula rendering failures.
- **Improve Router stability in long-running deployments**: Fix HTTP connection pool exhaustion caused by task lease refreshes, enforce read deadlines on refresh requests, and isolate worker health probes in a dedicated pool so the service stays responsive under heavy load. The API client no longer sends an empty `page_range` when no page range is specified.
- **Support Transformers 5.26+**: Disable the default Hub kernels when loading the layout model to avoid online verification failures in offline or restricted networks.
- **Redesign the documentation site**: Refresh the documentation theme, add a Live Demo chooser page, and improve the Quick Start and Windows installation guides. The WebUI header now links to the documentation.

**Dependency updates**: Raise the minimum DocVortex version to `0.8.1`. Change the vLLM version range to `>=0.29.0,<0.31.0` and update the Docker base image to `vllm/vllm-openai:v0.30.0`.

**Compatibility notes**: Long-page pagination is enabled by

</details>

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.4-beta.3`

发布时间：2026-12-08（3 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.4-beta.3)

## 有所闻 NewsNook v1.9.4-beta.3

### 阅读与离线
- 新增侧边栏模式：导航收进侧边栏，速闻页分类 / 信源 / 底部标签栏收起、列表铺满；支持模式内信源筛选、信源区折叠与快捷打赏入口。开关在 设置 → 外观（设备本地设置，不进云同步）
- 点顶栏品牌区平滑回到顶部；侧边栏模式下顶栏显示当前分类 / 信源名，并恢复显式刷新按钮

### 其它
- 新增打赏入口（关于 → 支持；侧边栏与桌面侧栏底部快捷 chip）：支付宝 / 微信付款码并排，点按直达支付应用，长按保存扫码兜底；附公众号关注与 GitHub 入口
- 版本号 1.9.4-beta.3

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `6b82854`

发布时间：2026-12-08（2 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/6b82854d845730e779b9985de1d58e657aee2737)

收录 GGIP（主版面）、世界之树 Eertree（游戏版面）

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `6daeb5b`

发布时间：2026-12-08（5 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/6daeb5b47ce835f0498c1ce3dd7ab62ba3e54e12)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `11c098a`

发布时间：2026-12-08（2 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/11c098ac6dfb33376754b0a78251ee0c5ca38fb5)

*（原文，翻译暂不可用）*

20261208

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.09.2-release`

发布时间：2026-12-08（1 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.09.2-release)

*（原文，翻译暂不可用）*

### 更新内容

- ci: 加入 go vet 与单测闸门，隔离不稳定用例 (b60f2a5)
- fix: 修复 GitHub Issues #200 与 #196 (2dafce5)
- refactor: 拆分 data_tools_wrapper.go 与 models.go 巨型文件 (a301d6a)
- fix: 检测回复被截断并自动续跑补全结论 (c3cc1cf)
- refactor: 重构 token 预算与工具结果压缩算法 (d47066b)
- feat: 新增本地 REST + MCP 接口，把 agent 工具开放给第三方 (da94bef)
- fix: 解耦 Range 探测与测速，支持探测失败重试 (94a112f)
- refactor: 拆分 app.go 为按域 service (a0a48c3)
- fix: 修正 A股分钟线午休错位导致信号时间显示错误 (f9b6fdb)
- fix: 统一 VIP 校验口径，本地赞助码为硬门槛 (9707827)
- ci: 在测试工作流中添加前端构建步骤 (7d0fc32)
- ci: 移除发布前测试闸门，直接构建发布 (52a90d8)

**完整变更**: v2026.12.07.3-release...v2026.12.09.2-release

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.76.0` | 正式版 | 2026-12-08 | 1 分钟前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.4.0-build.2` | 测试版 | 2026-12-08 | 1 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.09.2-release` | 正式版 | 2026-12-08 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 2 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.9` | 正式版 | 2026-12-08 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-08 | 2 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.3` | 测试版 | 2026-12-08 | 3 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.1` | 正式版 | 2026-12-08 | 3 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 3 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.0-released` | 正式版 | 2026-12-08 | 4 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261208.48011635621.1.g4872ec9a6cc5` | 测试版 | 2026-12-08 | 4 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-08 | 4 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-08 | 5 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.11.0` | 正式版 | 2026-12-08 | 5 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-08 | 5 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-08 | 6 小时前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.4.1` | 正式版 | 2026-12-08 | 9 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.8-8828.g138c503` | 正式版 | 2026-12-08 | 9 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.39` | 正式版 | 2026-12-08 | 10 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.21.0` | 正式版 | 2026-12-08 | 12 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-08 | 12 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-07 | 13 小时前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.0` | 正式版 | 2026-12-07 | 18 小时前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 正式版 | 2026-12-07 | 19 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.2` | 测试版 | 2026-12-07 | 20 小时前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.3` | 正式版 | 2026-12-07 | 20 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-07 | 20 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.15` | 正式版 | 2026-12-07 | 22 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `126-1.2.6` | 正式版 | 2026-12-07 | 22 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.0` | 正式版 | 2026-12-07 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 测试版 | 2026-12-07 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 1 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.1` | 正式版 | 2026-12-07 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.27.0` | 正式版 | 2026-12-06 | 1 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 1 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 1 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.0` | 正式版 | 2026-12-06 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.23` | 正式版 | 2026-12-06 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 2 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 2 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 2 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-06 | 2 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 2 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-05_22-33` | 正式版 | 2026-12-05 | 2 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 2 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.39` | 正式版 | 2026-12-05 | 3 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 3 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 3 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 3 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 3 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 3 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 4 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 4 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 4 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 4 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 4 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 4 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 4 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 5 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 5 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 5 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 5 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 5 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 5 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 5 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 5 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 6 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 6 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 6 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 6 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 6 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 6 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 6 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 6 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 6 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 7 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 7 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 7 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 8 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 8 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 8 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 10 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 10 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 11 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 11 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 11 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 11 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 11 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 11 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 12 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 12 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 12 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 12 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 12 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 13 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 13 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 14 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 15 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 16 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 16 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 17 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 17 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 18 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 20 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 20 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 23 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 23 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 24 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 25 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 26 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 26 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 26 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 27 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 28 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 28 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 29 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 29 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 29 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 29 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 1 个月前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 1 个月前 |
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
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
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
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 3 个月前 |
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
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 8 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 9 个月前 |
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