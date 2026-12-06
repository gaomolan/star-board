# ⭐ Star 动态看板

> 生成时间：2026-12-06 22:16:43 UTC ｜ 共 230 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（9）

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `✅ 正式版` `v1.4.9`

发布时间：2026-12-06（4 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/v1.4.9)

## 自 v1.4.8 以来的变化

### 特点
- 壮举：以侦听器形式公开 gecko obfs 数据包大小 (5d5a3da)
- 壮举：允许面板中的 gecko 混淆（3ceaba5）
- 壮举：添加一键完成节点创建（587613b）

### 修复
- 修复：按条件而不是绝对描述一键式节点预设（f56d7cc）
- 修复：对齐面板、注册表和订阅导出路径（4ffea13）
- 修复：通过面板节点导出携带 ShadowTLS (9a573e8)
- 修复：读取数字版本而不是回退到 4 (b8f9df5)
- 修复：导出 ShadowTLS、SS2022 用户密钥和内核边界 (c9f040e)
- 修复：显示核心侦听器错误，而不是猜测端口冲突（a36ea50）
- 修复：保持 obfs 验证区分大小写以匹配 mihomo (d14a957)
- 修复：为 Loon 发出每用户 SS2022 PSK 和 VLESS 加密 (87c2965)
- 修复：为听众工具栏提供自己的行，而不是挤压标题（0c9bb09）
- 修复：为 Loon 和名称跳过协议发出 AnyTLS REALITY 参数 (2d1c756)
- 修复：使用短期配置文件颁发 IP 证书 (c0a340f)
- 修复：在节点链接中使用 JLS 上游 SNI (8874091)

### 其他
- Polish(ui): 整洁拥挤的工具栏、移动布局和 antd v6 props (7446f86)
- Polish(ui)：将拥挤的列表工具栏折叠到菜单中（c74ebaa）
- Polish(ui)：对齐页眉、工具栏和密集表格操作 (654b988)

---

为 amd64 和 arm64 提供了完整的 Linux 安装包。
每个捆绑包都包含面板、其固定的 Mihomo 核心和生命周期脚本。
其他架构是用于高级安装的独立面板构建。
根据 SHA256SUMS 验证下载。 SHA256SUMS.pem 和 SHA256SUMS.sig
为此发布工作流程提供 Sigstore 无密钥验证。
SHA256SUMS.pem 采用 base64 编码； cosign 按原样读取。仅适用于 PEM
工具（例如 openssl），首先解码：base64 -d SHA256SUMS.pem > SHA256SUMS.cert.pem
Docker 镜像发布到 ghcr.io/<owner>/<repository>:<tag>。
最新的映像和默认安装程序仅遵循稳定版本。

<details><summary>查看原文</summary>

## Changes since v1.4.8

### Features
- feat: expose gecko obfs packet sizes in the listener form (5d5a3da)
- feat: allow gecko obfuscation in the panel (3ceaba5)
- feat: add one-click complete node creation (587613b)

### Fixes
- fix: describe one-click node presets by condition, not absolutes (f56d7cc)
- fix: align the panel, registry and subscription export paths (4ffea13)
- fix: carry ShadowTLS through the panel node export (9a573e8)
- fix: read the numeric version instead of falling back to 4 (b8f9df5)
- fix: export ShadowTLS, SS2022 user keys and kernel boundaries (c9f040e)
- fix: surface the core listener error instead of guessing a port conflict (a36ea50)
- fix: keep obfs validation case-sensitive to match mihomo (d14a957)
- fix: emit the per-user SS2022 PSK and VLESS encryption for Loon (87c2965)
- fix: give the listeners toolbar its own row instead of squeezing the title (0c9bb09)
- fix: emit AnyTLS REALITY args for Loon and name skipped protocols (2d1c756)
- fix: issue IP certificates with the shortlived profile (c0a340f)
- fix: use the JLS upstream SNI in node links (8874091)

### Other
- polish(ui): tidy crowded toolbars, mobile layouts and antd v6 props (7446f86)
- polish(ui): collapse crowded list toolbars into menus (c74ebaa)
- polish(ui): align page headers, toolbars and dense table actions (654b988)

---

Complete Linux installation bundles are provided for amd64 and arm64.
Each bundle includes the panel, its pinned Mihomo core and lifecycle scripts.
Other architectures are standalone panel builds for advanced installations.
Verify downloads against SHA256SUMS. SHA256SUMS.pem and SHA256SUMS.sig
provide Sigstore keyless verification for this release workflow.
SHA256SUMS.pem is base64-encoded; cosign reads it as-is. For PEM-only
tools (e.g. openssl), decode first: base64 -d SHA256SUMS.pem > SHA256SUMS.cert.pem
Docker images are published to ghcr.io/<owner>/<repository>:<tag>.
The latest image and default installer follow stable releases only.

</details>

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `c62dd5e`

发布时间：2026-12-06（7 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/c62dd5e16bcc866cf06b07c4611fa09d7546144e)

*（原文，翻译暂不可用）*

Refine square US flag to balanced 3x3 star grid (r=7.2)

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `a648d32`

发布时间：2026-12-06（6 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/a648d32c5fa0fafa29736eb3eade03edc926b370)

同步引擎

---

### [exteraless/exteraless](https://github.com/exteraless/exteraless) `🧪 测试版` `ci-b6659fc`

发布时间：2026-12-06（2 小时前）｜ [查看 Release](https://github.com/exteraless/exteraless/releases/tag/ci-b6659fc)

• 防止名称解析资源资源缩减

<details><summary>查看原文</summary>

• Keep name-resolved resources from resource shrinking

</details>

---

### [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) `✅ 正式版` `v7.5.1.2`

发布时间：2026-12-06（4 小时前）｜ [查看 Release](https://github.com/Kindness-Net/AstraGram-Desktop/releases/tag/v7.5.1.2)

- 适配了官方 Telegram Desktop 7.5.1
- 将新增的桌面图标统一为 MingCute 风格，与原有界面保持一致
- 新增了设置中的听写功能，处理过程在本地完成，现在可以说出语音消息并以文字发送
- 新增了附件菜单中的语音消息录制入口，无需进入聊天专属操作即可开始录音
- 调整了录音胶囊与输入框的对齐，现在录音面板、波形和操作按钮在任意窗口宽度下都保持一致的间距与对齐
- 将新闻整合进 AstraGram 窗口样式，现在新闻列表、隐藏卡片和兴趣选择都跟随窗口外观
- 修正了新闻卡片中的广告图片，现在头像不会在特定预览尺寸下被拉伸
- 恢复了钱包 Gram 质押的历史与详情行，现在存款与提现能在拆分钱包视图中正确显示
- 恢复了引用跳转的兜底逻辑，现在引用预览为空时仍会滚动到原消息
- 修复了等宽标签页的高亮状态，现在重新布局后当前标签页仍保持高亮
- 修复了缓存媒体流的问题，该问题曾导致请求无法从当前偏移量续传
- 修复了 7.5.1 样式中缺失的图标，现在部分列表与菜单图标重新显示
- 改善了「发布动态」菜单图标，在实线与分段圆环之间留出清晰间距
- 恢复了机器人资料页的非官方客户端安全提示，当 Telegram 标记风险时会显示该提示

<details><summary>查看原文</summary>

- Adapted to official Telegram Desktop 7.5.1
- Matched the new desktop icons to MingCute, so they blend with the existing interface
- Added dictation in settings with on-device speech processing, so you can speak a voice message and send it as text
- Added voice message recording to the attach menu, so you can start recording without opening a chat-specific action
- Aligned the recording capsule with the composer, so the recording bar, waveform and action buttons keep their spacing and alignment at every window width
- Integrated News with AstraGram window styles, so News lists, hidden cards and interest selection follow the window appearance
- Centered advertisement photos in News cards, so avatars no longer stretch at certain preview sizes
- Restored wallet Gram staking history and detail rows, so deposits and withdrawals display correctly in the split wallet view
- Restored the reply navigation fallback, so opening a reply still scrolls to the original message when the reply preview is empty
- Fixed equal-width tab highlighting, so the active tab keeps its highlight state after re-layout
- Fixed an issue with cached media streaming that previously failed to resume a request from its current offset
- Fixed missing icons in 7.5.1 styles, so several list and menu icons render again
- Improved the Post Story menu icon, with a visible gap between the solid arc and the segmented ring
- Restored the unofficial-client security warning on bot profiles when Telegram flags a risk

</details>

---

### [Teamper/JHS](https://github.com/Teamper/JHS) `✅ 正式版` `v7.0.0`

发布时间：2026-12-06（5 小时前）｜ [查看 Release](https://github.com/Teamper/JHS/releases/tag/v7.0.0)

# JHS 7.0.0

相对 **6.5.2**，7.0.0 加入 WebDAV 自动多端同步、详情鉴定快捷键、个人评分、跨页清单操作、多服务翻译、字幕聚合和媒体库联动。本版汇总 RC1 至 RC3 的变更，并加入收藏演员作品索引、JavDB 欧美作品识别、115 离线目录和重命名模板，以及瀑布流手动排序。

## 新增

- **备份与同步**。在「设置 → 备份与数据 → 多端自动同步」接入 WebDAV 后，可在不同设备及 JavDB、JavBus 之间同步作品、演员、追新决策和常用偏好。支持本机暂停、立即同步、历史快照和分范围恢复。
- **鉴定与清单**。普通详情和 FC2 支持录制收藏、下载、已看和屏蔽快捷键，默认留空。个人评分可在详情填写，也可在鉴定记录筛选或批量评分。跨页勾选可将作品加入或移出当前 JavDB 账号的清单。
- **收藏演员与新作品**。追新可按身高、罩杯和年龄筛选演员或作品。「补齐作品索引」可分批记录收藏演员的历史作品并接续进度，列表可高亮索引中的作品。已有索引时，增量检测最多查看三页，遇到已收录的作品便停止翻页。JavDB 详情可直接收藏或取消收藏演员。
- **多服务翻译与字幕**。普通详情和 FC2 可翻译标题、切换原文或重试，列表支持勾选后批量翻译。默认可使用 Google，也可配置 DeepSeek、OpenAI Responses、Gemini、DeepLX、DeepL 或自定义服务及尝试顺序。字幕汇集迅雷和 SubtitleCat 的结果，可筛选、预览、下载，或选定目录后上传到 115。
- **媒体与隐私**。可配置多个 Emby 或 Jellyfin 连接，在列表筛选已入库作品，在详情查看入库版本。隐私遮罩支持快捷键和按住临时查看。长缩略图可启用 ProjectJav 和 JavFree，调整来源顺序或重试单个来源。
- **FC2 原站操作**。缺少站内资源时，可手动查询已启用的外部磁力来源。JavDB 的 FC2 详情和弹窗可使用当前网页登录账号标记或撤销「想看」「看过」。
- **115 和详情布局**。云盘设置可填写数字「离线目录 ID」和「重命名模板」。单文件和批量重命名支持番号、标题、演员和后缀，自动保留扩展名。两项留空时沿用默认目录和命名规则。JavDB 桌面详情可跟随站点、使用等宽布局或优先加宽封面、信息栏。

## 修复

- 只显示厂牌的 JavDB 欧美影片按各自站内作品 ID 保存状态，用于详情、列表、追新和原站想看／看过导入。同一厂牌的不同影片有各自的记录。番号残缺或识别结果冲突时保留已有状态。
- JavDB 首页排序、筛选和翻页只作用于主列表，保留每周推荐原有顺序。修复原站标签与 JHS 筛选叠加后瀑布流停住，以及鉴定记录回车搜索后点击影片会重复刷新并清空选择的问题。
- 115 匹配会复核完整番号与当前账号，并支持紧凑补零文件名和分片后缀。磁力和 ED2K 提交结果待确认时可核对原任务，避免重复提交。
- 修复 JavStore 画质文字、日期伪番号、厂商前缀和补零封面导致的错图或漏图。FC2 加载和重试时保留已有标题、封面与日期，并恢复原站链接、登录重试和剧照触屏横滑。
- WebDAV「查看备份」兼容目录编码差异和仅提供文件大小的 JSON 备份。导入、恢复和撤销保留可恢复状态，撤销按本次操作涉及的字段执行。恢复后旧演员资料补齐批次会停止，后续检测可按最新资料续跑。
- 修复设置草稿丢失、翻译重复、字幕预览、日志搜索和弹窗层级。关闭预览或停用功能会结束相关操作，窄屏鉴定记录保留筛选、表格滚动和分页入口。

## 改进

- **列表与追新**。开启自动翻页时可以手动重排已加载卡片，后续页按站点顺序追加。JavBus 增加跳页、相关作品和演员标记。追新支持按演员名、别名和备注检索，演员来源失效后可重试或重绑，原待办、作品标记及追新决策分别保留。
- **资源搜索与离线**。JavDB 欧美详情可从标题提取发行码用于磁力和字幕查询。磁力按来源陆续显示，可按质量、做种、日期或大小排序，支持跳过缓存刷新、单源重试和统一去重。离线记录可按番号查询、核实待确认任务或切换服务重试。
- **设置与日常交互**。完整设置支持搜索、分栏草稿和页底统一保存，失败项目保留以便重试。快捷设置即时生效，功能可独立启停。桌面与移动端统一主题、控件、菜单与确认操作。普通图和长图共用查看器，支持缩放、拖动和触屏切图。
- **数据保护与流畅度**。状态、导入和恢复采用原子写入或恢复日志，连接冲突保留本机草稿，凭证加密保存在当前安装。长列表尽量只更新受影响的卡片，后台扫描和同步分批处理。
- **开发预览**。Chrome / Edge Manifest V3 扩展提供独

---

### [crimera/piko](https://github.com/crimera/piko) `✅ 正式版` `v3.12.0`

发布时间：2026-12-06（7 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.12.0)

## 3.12.0 (2026-12-06)

### 错误修复

* 声明“禁用 Play 商店更新”补丁的 NewX 兼容性 (1feef65)
* **禁用 Play 商店更新：** 在崩溃日志中显示原始版本代码 (4dc764c)
* 忽略底部工作表关闭时的触摸 (#2331) (c918af4)
* **Instagram：** 发布 DM 共享目标时考虑静态快捷方式 (3f4a9ad)
* **Instagram：** 调整补丁依赖关系并恢复独立 DM 功能 (2966372)
* **Instagram：** 隐藏自己故事中的内联下载按钮 (394149b)
* **Instagram：** 在通知中隐藏建议帐户 (738e4c9)
* **Instagram：** 隐藏主页中的浮动故事托盘 (67d40a2)
* **Instagram：** 在收件箱布局中隐藏笔记托盘 (c9ecc15)
* **Instagram：** 在向后转换期间保持已删除的消息可见（d1cf592）
* **Instagram：** 将自定义字体分配与其构造函数配对 (4773967)
* **Instagram：** 喜欢最高的下载质量并重用缓存的替代方案 (21550c1)
* **Instagram：** 使用自定义字体保留表情符号宽度 (a937ff7)
* **Instagram：** 防止背部手势选择设置行 (24ccfa3)
* **Instagram：** 识别混合脚本设置搜索中的单词边界 (7526295)
* **Instagram：** 删除隐藏故事按钮留下的间隙（ad266f0）
* **Instagram：** 恢复下载选择表中的预览 (4365fd6)
* **Instagram：** 恢复独立入职权限提示阻止 (ea36a69)
* **Instagram：** 将音频另存为 .m4a 并报告失败的帖子和 DM 下载 (#2332) (1072b57)
* **Instagram：** 保存整个图像而不是截断的图像 (#2294) (09cc0a5)
* **Instagram：** 仅当其功能可用时才显示设置和菜单操作 (81b06b9)
* **Instagram：** 停止下载丢失完成通知和同名项目 (#2330) (1086e10)
* **Instagram：** 验证故事项目限制并在保存失败时保留文本设置 (c80cb42)
* **Twitter：** 旧 X 的“自定义共享域”失败 (ddb8d86)
* **推特

<details><summary>查看原文</summary>

## 3.12.0 (2026-12-06)

###  Bug Fixes

* Declare NewX compatibility for "Disable Play Store updates" patch (1feef65)
* **Disable Play Store updates:** Show original version code in crash logs (4dc764c)
* Ignore touches on a bottom sheet while it closes (#2331) (c918af4)
* **Instagram:** Account for static shortcuts when publishing DM share targets (3f4a9ad)
* **Instagram:** Align patch dependencies and restore standalone DM features (2966372)
* **Instagram:** Hide inline download button on own stories (394149b)
* **Instagram:** Hide suggested accounts in notifications (738e4c9)
* **Instagram:** Hide the floating stories tray in the home feed (67d40a2)
* **Instagram:** Hide the notes tray across inbox layouts (c9ecc15)
* **Instagram:** Keep deleted messages visible during the back transition (d1cf592)
* **Instagram:** Pair custom font allocations with their constructors (4773967)
* **Instagram:** Prefer the highest download quality and reuse cached alternatives (21550c1)
* **Instagram:** Preserve emoji widths with custom fonts (a937ff7)
* **Instagram:** Prevent back gestures from selecting a settings row (24ccfa3)
* **Instagram:** Recognize word boundaries in mixed-script settings searches (7526295)
* **Instagram:** Remove the gap left by the hidden story like button (ad266f0)
* **Instagram:** Restore previews in the download selection sheet (4365fd6)
* **Instagram:** Restore standalone onboarding permission prompt blocking (ea36a69)
* **Instagram:** Save audio as .m4a and report failed post and DM downloads (#2332) (1072b57)
* **Instagram:** Save whole images instead of truncated ones (#2294) (09cc0a5)
* **Instagram:** Show settings and menu actions only when their features are available (81b06b9)
* **Instagram:** Stop downloads losing completion notifications and same-name items (#2330) (1086e10)
* **Instagram:** Validate story item limits and preserve text settings on save failure (c80cb42)
* **Twitter:** "Custom sharing domain" for old X fails (ddb8d86)
* **Twit

</details>

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.3.0-build.8`

发布时间：2026-12-06（5 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.3.0-build.8)

*（原文，翻译暂不可用）*

## 2.3.0 — Desktop build 8

### Features

- macOS setup now includes a guided Accessibility permission flow, which is also available from Quick Panel settings. (#2728)

### Fixes

- On macOS 15 and later, Unic now requests Local Network access for nearby device discovery and direct clipboard sync. (#2739)
- History search results now return to the top of the list, making the newest matching entries visible immediately. (#2734)
- History keeps the keyboard cursor when you deselect an item. Keyboard navigation follows the selected item when search results change. (#2735)
- In narrow History windows, the action bar fits without overflowing. The device search field and tag removal buttons are larger, and sidebar labels have better contrast. (#2733)

<details>
<summary>中文变更日志</summary>

### 新功能

- macOS 首次设置现已提供辅助功能权限引导，也可从快捷面板设置中再次打开。 (#2728)

### 修复

- 在 macOS 15 及更高版本上，Unic 会请求“本地网络”访问权限，以发现附近设备并直接同步剪贴板。（#2739）
- 搜索历史记录后，列表会自动回到顶部，最新的匹配内容可立即看到。 (#2734)
- 在历史记录中取消选中条目后，键盘光标会保留在原位置。搜索结果变化时，键盘导航会跟随选中项。（#2735）
- 历史记录窗口较窄时，操作栏会保持在窗口内。设备搜索框和标签删除按钮更大，侧栏文字对比度更高。（#2733）

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/456972ae5289d05903e5a784186f42b333f6e498

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.3.0-build.7` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-sy

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `014601a`

发布时间：2026-12-06（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/014601a92994f286589624da6f90bef7176a9870)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-06 | 2 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.9` | 正式版 | 2026-12-06 | 4 小时前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.2` | 正式版 | 2026-12-06 | 4 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.3.0-build.8` | 测试版 | 2026-12-06 | 5 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 5 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-06 | 6 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 7 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-06 | 7 小时前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.0` | 正式版 | 2026-12-06 | 7 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-06 | 9 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.6-8825.ga9947d0` | 正式版 | 2026-12-06 | 9 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.1` | 测试版 | 2026-12-06 | 10 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-06 | 11 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 11 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.23` | 正式版 | 2026-12-06 | 12 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 12 小时前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 13 小时前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 14 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.06.2-release` | 正式版 | 2026-12-06 | 15 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-06 | 15 小时前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 16 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 18 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-06 | 18 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.70.1` | 正式版 | 2026-12-06 | 19 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-06 | 22 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.10.2` | 正式版 | 2026-12-05 | 22 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-05 | 23 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612052234` | 正式版 | 2026-12-05 | 23 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-05_22-33` | 正式版 | 2026-12-05 | 23 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.5` | 正式版 | 2026-12-05 | 23 小时前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.6` | 正式版 | 2026-12-05 | 1 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-05 | 1 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.39` | 正式版 | 2026-12-05 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.14` | 正式版 | 2026-12-05 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261205.47494664280.1.gbb3209f684b1` | 测试版 | 2026-12-05 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 1 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 1 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 2 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 2 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 2 天前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.11.2` | 正式版 | 2026-12-04 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 2 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2002` | 测试版 | 2026-12-04 | 2 天前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.7` | 正式版 | 2026-12-04 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 2 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-04 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 2 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 2 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 3 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 3 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 3 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 3 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 4 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 4 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 4 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 4 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 4 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 4 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 4 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 4 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 4 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 5 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 5 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 5 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 5 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 5 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 5 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 5 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 5 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 6 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 6 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 6 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 6 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 7 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 8 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 9 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 9 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 9 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 9 天前 |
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
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 13 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 13 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 14 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 14 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 15 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 15 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 16 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 17 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 18 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 19 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 21 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 22 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 23 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 23 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 24 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 24 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 24 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 25 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 26 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 26 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 27 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 27 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 28 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 28 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 28 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 28 天前 |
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
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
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