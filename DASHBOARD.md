# ⭐ Star 动态看板

> 生成时间：2026-11-01 15:39:08 UTC ｜ 共 194 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（16）

### [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) `🧪 测试版` `v0.1.6-preview.1`

发布时间：2026-11-01（2 小时前）｜ [查看 Release](https://github.com/nerkeler/exam2pdf/releases/tag/v0.1.6-preview.1)

本版仅供个人学习、技术研究和功能测试，请使用自制、获授权且已去标识化的资料。

## 更新内容

- 图片旋转：查看图片预览新增逆/顺时针 90° 旋转，缩放适配按旋转后的可视尺寸自动重算；拍歪、扫歪的试卷页可以直接转正。
- 试卷库页面旋转持久化：旋转保存为页面元数据（图片文件字节不动），缩略图、详情网格、直接打印、PDF 导出全链路按旋转显示；纸张方向按旋转后的可视尺寸自动选择横版/竖版，随时可转回。
- 批阅暂存页旋转：待保存页面（本地导入 / 手机上传）旋转先记在暂存区，点「保存作答记录」时烘焙进图片字节再入库，入库后的作答方向天然正确。
- 修正 README 下载链接指向旧版本的问题（v0.1.5 发布时遗漏）。

## 下载

- Mac M 系列：`mac-arm64.dmg` / `mac-arm64.zip`。
- Mac Intel：`mac-x64.dmg` / `mac-x64.zip`。
- Windows Intel/AMD 64 位：`win-x64.exe`。
- Linux Intel/AMD 64 位：`linux-x86_64.AppImage` / `linux-amd64.deb`。

安装包自带 Electron / Node 与 PDF 转换资源，无需另外安装 Node.js、Python 或 Poppler。`SHA256SUMS` 提供校验和，更新清单和 `.blockmap` 是辅助文件。

## 验证范围

本地 162 项自动化测试通过，新增旋转布局数学、旋转元数据持久化与非法角度拒绝、预览器旋转接线断言。多平台构建工作流在各自系统执行自动化测试，并从实际应用归档验证 PDF 转图、头像和数学字体资源；构建与测试结果以对应 Actions 任务为准。

这是未签名、未经 macOS 公证的预览版本。自动化验证不等于各系统安装升级、真实小红书、AI 服务、跨设备手机上传及实体打印机均已完成人工验收。小红书登录与 AI 配置仍为本机家庭共用。

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `9c854e1`

发布时间：2026-11-01（49 分钟前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/9c854e14589319a85b8985eaaf1d7c8d133fb047)

*（原文，翻译暂不可用）*

docs: Apple gift card channel follows S02, drop US-card gate and billing address talk

---

### [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) `✅ 正式版` `v0.9.4`

发布时间：2026-11-01（3 小时前）｜ [查看 Release](https://github.com/yigenhuobah/quietbox/releases/tag/v0.9.4)

### 新增
- **EN-04 强制允许保存**（默认关闭）：解除「作者关闭下载」限制。两道门同时处理：`MediaSaveConfig#b()`（旧门，长按/反馈面板）与 `FunctionSwitch#a()`（新门，分享面板权限数组，仅对 `image_download`/`video_download` 放行）。设置页注明合规提示，请尊重创作者意愿。

---

### [Teamper/JHS](https://github.com/Teamper/JHS) `🧪 测试版` `v7.0.0-rc.1`

发布时间：2026-11-01（2 小时前）｜ [查看 Release](https://github.com/Teamper/JHS/releases/tag/v7.0.0-rc.1)

# JHS 7.0.0-rc.1

这是 7.0 的首个候选版本，以下内容以正式版 **6.5.2** 为比较基点。这个版本重整了核心运行时，加入 WebDAV 自动多端同步、详情鉴定快捷键和 FC2 外部磁力搜索，并集中调整了设置、图片查看和移动端交互，修复数据恢复、云盘匹配及第三方页面兼容问题。

## 新增

### WebDAV 自动多端同步

- 配置有效的 WebDAV 连接后，自动同步影片状态、演员、新作品、关键词、标签和通用偏好，可在不同设备及 JavDB、JavBus 之间延续使用。
- 本地修改自动上传，并定期检查远端变化；支持暂停、失败重试和同步状态查看。
- 支持查看历史快照、选择恢复内容。新同步库保留最近 5 份快照和最近 7 个 UTC 日期的每日快照；已有旧库沿用其保留策略。
- 列数、列表宽度、移动模式等设备布局选项，以及凭证和缓存，不参与同步。

### 详情鉴定快捷键

- 可以为收藏、已下载、已看和屏蔽设置单键或组合键，支持录制、冲突检查和清除；默认不分配按键，在“列表与详情”中配置。
- 普通详情与 FC2 详情弹窗共用这套操作；在输入框、媒体控件或上层弹窗中操作时，不触发影片状态切换。
- 这项能力基于 @SeraphHsing 在 #13 提供的方案与实现，已适配到 7.0 的设置和详情架构。

### FC2 外部磁力搜索

FC2 详情没有站内磁力或未关联 JavDB 作品时，可手动“搜索外部磁力”。搜索覆盖全部已启用来源，不改变原来的来源选择，打开详情时也不会自动发起查询。

## 修复

### 云盘与磁力搜索

- 修复 115 返回相邻番号或其他影片文件时被直接显示的问题。列表数量、详情播放链接和重命名入口统一复核完整番号，兼容常见分隔符、大小写、分集及 FC2 数字命名，排除数字不完整和混合影片身份的结果。关联反馈：#15。
- 云盘请求超时、取消，或云端已创建任务但本地历史写入失败时，保留提交凭据和防重状态，避免重复创建任务；结果不确定时提示核对云端，可从离线历史显式重试。
- 修复 Sukebei 带评论的资源被漏掉，以及 FC2 弹窗聚合磁力时混入底层页面资源的问题。
- 更新 BTSOW 搜索地址及页面适配；区分无结果、被规则过滤和查询失败，部分来源失败时保留其他来源的结果，并支持只重试失败来源，避免重试仍命中错误缓存。

### 数据备份与同步

- 导入数据统一准备、校验后提交，避免中断后留下新旧数据混合状态；补齐旧版本数据往返、跨标签页恢复及并发修改保护。
- 修复 WebDAV 列表漏掉首项，以及显示文件名与实际下载路径不一致的问题，正确处理中文、空格和经过编码的文件名。
- 修复历史屏蔽记录的重复番号阻断同步、跨标签页变更漏上传、上传期间的新编辑被遗漏，以及已删除内容重新出现的问题。
- 数据导入、恢复、同步和状态操作已经完成后，提示或缓存刷新故障不再把结果误报为保存失败；实际写入失败仍明确报告。

### 图片、视频与字幕

- 适配 JavStore 新页面及文章编号，修复厂商数字前缀导致长缩略图被误排除的问题，并兼容 JavBus 的旧 Prestige 图库地址。
- 修复 FC2 独立详情内容被隐藏、推荐影片被当作截图图集，以及迟到图片插入其他影片图集的问题。
- 修复截图设置未正确应用、坏缓存重试无效，以及滚动后悬浮预览失效的问题。
- 修复视频切换清晰度失败后的状态恢复与迟到播放；处理迅雷字幕页面固定表格和重复预览、下载的问题。

### 列表、任务与账号

- 修复跨页选择的数量与操作目标不一致、新作品移除后残留卡片或重置分页，以及加载期间丢失筛选、搜索、排序和视图状态的问题。
- 修复演员资料卡被误解析为影片，以及扫描结果已保存却被提示故障误报为失败的问题；另一标签页已经删除的演员不再计入扫描成功。
- 登录与“想看”提交防止重复请求，关闭后不再更新旧弹窗；账号切换后的缓存与在途请求按凭证隔离。
- 对身份不完整或存在冲突的影片，跳过有歧义的状态写入并显示跳过数量，保留已有记录。

## 改进

### 重整核心运行时

列表、详情、资料库、外部站点和设置改由统一的功能运行时管理，明确依赖、事件、请求和生命周期。功能停用时释放监听与异步任务，激活失败时回滚已创建的资源，减少旧实例和迟到响应对页面的干扰。

### 完整设置统一保存

- 完整设置页的修改先留在草稿中，点击“保存设置”后才应用，主题和布局也不提前改变当前页面。
- 切换分类保留草稿，关闭时可选择放弃修改或继续编辑；保存期间的新编辑和失败项保留，便于继续修改、重试。
- 快捷设置仍保持点击即保存，适合临时调整常用选项。

### 统一设置与基础控件

设置整理为八个分类，

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-01（32 分钟前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [crimera/piko-newx](https://github.com/crimera/piko-newx) `✅ 正式版` `v3.73.0`

发布时间：2026-11-01（5 小时前）｜ [查看 Release](https://github.com/crimera/piko-newx/releases/tag/v3.73.0)

*（原文，翻译暂不可用）*

###  Bug Fixes
* **Twitter - newx:** drop the duplicated bottom padding under the profile Photos grid (340dd02)
* **Twitter - newx:** resolve download, theme and reply hooks semantically (fede82c)

###  New Features
* **Twitter - newx:** support 12.39.0-prod.01 (38fd3f8)

---

### [crimera/piko](https://github.com/crimera/piko) `🧪 测试版` `v3.11.0-dev.4`

发布时间：2026-11-01（2 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.11.0-dev.4)

*（原文，翻译暂不可用）*

## 3.11.0-dev.4 (2026-11-01)

###  Bug Fixes

* **Instagram:** Allow Clone to run without Add settings (de8011b)
* **Instagram:** Replace theme overlays atomically to avoid SIGBUS (#2213) (2e45a89), closes #2211
* **Instagram:** Resolve deleted message usernames and improve the UI (c998eaf)
* **Instagram:** Resume stories after closing custom dialogs (a02dd7a)
* **Instagram:** Save video covers at their real size (#2226) (f3d88b5)

###  New Features

* **Instagram:** Add Disable disappearing messages swipe patch (7bcaa56)
* **Instagram:** Add selective carousel downloads (8562271)
* **Instagram:** Hide share buttons on stories (c955103)
* **Instagram:** Hide story comments when comments are disabled (46978fa)
* **Instagram:** Inline download button on reels (f24355e)
* **Instagram:** Inline download button on stories (d7846a6)
* **Instagram:** Open downloaded media by tapping its notification (#2194) (0e70d77)

###  Improvements

* **Instagram:** Adjust checkbox and message spacing in selection mode (5908b40)
* **Instagram:** Consolidate image resolution choices (f92d43f)
* **Instagram:** Consolidate patch information entries (719cb0b)
* **Instagram:** Consolidate video resolution choices (61a2281)
* **Instagram:** Group download button visibility settings (bbdc48e)
* **Instagram:** Improve profile picture dialog theming and cleanup (7aa62ac)
* **Instagram:** Improve saved instants selection and search UI (5473bed)
* **Instagram:** Load original post images and keep thumbnails small (#2219) (2e7079b)
* **Instagram:** Save higher-resolution additional cover images (5932ba2)
* **Instagram:** Save higher-resolution covers from video frames (ea6e157)
* **Instagram:** Select the highest-resolution media for downloads (0dc269b)

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `v1.6.0-alpha.5`

发布时间：2026-11-01（6 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/v1.6.0-alpha.5)

*（原文，翻译暂不可用）*

## 1.6.0-alpha.5 - 2026-11-01

### Fixes

- Keep the selected item and scrollbar position stable while browsing long clipboard histories (#2159)
- Prevent the app from getting stuck connecting during startup or a background service restart (#2162)
- Show sending and receiving progress for file transfers even before their history items appear (#2161)
- Keep the tray icon visible against KDE panel colors and update it when the theme changes (#2158)
- Correct the size of macOS menu bar icons, including the cat icon (#2157)
- Remove remaining interface shadows when reduced visual effects are enabled (#2151)

**Changelog Files**

- English changelog: 1.6.0-alpha.5.md
- 中文变更日志: 1.6.0-alpha.5.zh.md

##  Prerelease Warning

This is a **alpha** release and may contain bugs or incomplete features.
Not recommended for production use. Please report issues on GitHub.

##  Windows packages are not code-signed

The Windows installer, portable zip and CLI archive in this release are **not code-signed**. Windows SmartScreen or antivirus software may warn about them. Verify the downloads against `SHA256SUMS.txt` (and `SHA256SUMS.txt.minisig`). In-app updates are still verified with the updater signature.

## App Installation

## Verification

All releases are signed. `.sig` files are provided for verification.

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `170f615`

发布时间：2026-11-01（2 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/170f615420e18d506d5e5f944e5dc110c2b2a359)

feat: 补充Claude第三方组件域名，保持出口一致

---

### [7723mod/NPatch](https://github.com/7723mod/NPatch) `✅ 正式版` `v1.1.0`

发布时间：2026-11-01（45 分钟前）｜ [查看 Release](https://github.com/7723mod/NPatch/releases/tag/v1.1.0)

*（原文，翻译暂不可用）*

## English

###  Core & Native Injection Overhaul
- **Core Base Upgrade**: Bumped to the latest Vector core base (`core-837`), resolving axml `headerSize` manifest parsing failures on modern APKs.
- **Stealth Injection Backing**: Dobby code cave now utilizes `memfd` backing (`/memfd:jit-cache`) to evade security scanners targeting anonymous executable memory mappings (`rwx`/`rx`).
- **Hook Stack Streamlined**: Cleaned up native hook dependencies to allow lightweight, decoupled operation.
- **ROM Compatibility Fixes**: Resolved crash issues on MagicOS and related custom ROMs triggered by scanning execute-only (`.text`) memory pages.
- **DEX Injection Architecture**: Re-architected MT Provider injection to use contiguous `classesN.dex` entries for native system MultiDex loading, eliminating obsolete reflection into internal ClassLoader classes.

###  Patching & Packaging Engine
- **Signature Integrity**: APKS and split APK repacking now strictly adopts `STORED` (uncompressed) mode with precomputed CRC32 and sizing, preventing V2/V3 signature block offset corruption.
- **Expanded File Input**: Added native support for `.apkm` bundles and duplicate-download `.apk.N` files while preserving split APK structures intact.

###  Architecture Decoupling & Modern Compatibility
- **Remote API Decoupled**: Extracted `NPatch-Remote-API` into a standalone open-source repository (v1.0.1) with real-time `clientToken` death monitoring and dynamic authority notification fixes.
- **Android 17 Ready**: Fully compatible with Android 17 (SDK 37), resolving modern Shizuku package query restrictions and caching reflection looks.
- **Manager Polish**: Repositioned home count cards side-by-side, enriched About page build details, and fixed Android 10 storage permission bugs.

---

## 中文

###  核心與 Native 注入強化
- **核心基座升級**：升級至最新 Vector 核心基座（`core-837`），修復 axml `headerSize` 於新版 aapt2 建置下的清單解析異常。
- **記憶體隱蔽性**：Dobby code cave 改用 `memfd` backing，規避對匿名可執行記憶體段（rwx/rx）的安全掃描。
- **Hook

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `3176675`

发布时间：2026-11-01（2 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/31766754a4d966eecfdddcecab730827ddb35968)

补充格式规则：描述一律写中文

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `7f7b10f`

发布时间：2026-11-01（4 小时前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/7f7b10f2cd2a0ce697c0aa3a652883fa8bff5ac7)

fix 新之助社工库

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `f0e19e1`

发布时间：2026-11-01（27 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/f0e19e1def2613e18f88cd287424e063dfbfeab6)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `8eca9de`

发布时间：2026-11-01（39 分钟前）｜ [查看提交](https://github.com/adysec/tracker/commit/8eca9de431778776756f443cd34d63877ab66546)

*（原文，翻译暂不可用）*

20261101

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.01-8519.9feed1e`

发布时间：2026-11-01（10 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.01-8519.9feed1e)

*（原文，翻译暂不可用）*

Source commit: 9feed1efa17762c45071cc4e8ea200c49b9c15f1

---

### [gkd-kit/gkd](https://github.com/gkd-kit/gkd) `🧪 测试版` `v1.13.0-beta-5`

发布时间：2026-11-01（1 小时前）｜ [查看 Release](https://github.com/gkd-kit/gkd/releases/tag/v1.13.0-beta-5)

# 更新内容

- 支持通过特权服务安装应用更新，并在更新完成后自动重启
- 完善更新安装进度与失败原因提示，保留外部安装入口
- 修复局部关闭时的界面记录问题，并标识任务栈来源
- 修复特权服务清理时因连接失效导致的异常
- 修复导航日志中的页面名称
- 完善错误反馈中的诊断信息提交指引

## 更新方式

- GKD - 设置 - 关于 - 检测更新
- 下列方式之一

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.01-8519.9feed1e` | 正式版 | 2026-11-01 | 10 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-01 | 27 分钟前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-01 | 32 分钟前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-01 | 39 分钟前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 45 分钟前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-01 | 49 分钟前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0-beta-5` | 测试版 | 2026-11-01 | 1 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-01 | 2 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.4` | 测试版 | 2026-11-01 | 2 小时前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 2 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-01 | 2 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.0` | 正式版 | 2026-11-01 | 2 小时前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 2 小时前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.4` | 正式版 | 2026-11-01 | 3 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-01 | 4 小时前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.73.0` | 正式版 | 2026-11-01 | 5 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.0-alpha.5` | 测试版 | 2026-11-01 | 6 小时前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 8 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.3.5` | 正式版 | 2026-11-01 | 10 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v1.0.9` | 正式版 | 2026-11-01 | 13 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-01 | 15 小时前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 15 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-10-31 | 16 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202610312234` | 正式版 | 2026-10-31 | 17 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-10-31 | 17 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 21 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-10-31 | 22 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.21.0` | 正式版 | 2026-10-31 | 22 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.4` | 正式版 | 2026-10-31 | 23 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.323b` | 正式版 | 2026-10-31 | 1 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.2-beta.6` | 测试版 | 2026-10-31 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 1 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `72-12.39.0-prod.01` | 正式版 | 2026-10-31 | 1 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.3.17` | 正式版 | 2026-10-31 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.1` | 正式版 | 2026-10-30 | 1 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 2 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.3-released` | 正式版 | 2026-10-30 | 2 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1802` | 测试版 | 2026-10-30 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.3` | 正式版 | 2026-10-30 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-10-30 | 2 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 2 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-10-29 | 3 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3012` | 测试版 | 2026-10-29 | 3 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.10.29-1` | 正式版 | 2026-10-29 | 3 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-10-28 | 4 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 4 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-10-28 | 4 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-10-28 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.10.0` | 测试版 | 2026-10-27 | 4 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 5 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 5 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 5 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 5 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.0-beta.1` | 测试版 | 2026-10-27 | 5 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta03` | 测试版 | 2026-10-26 | 5 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `3-1.1.1` | 正式版 | 2026-10-26 | 6 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 6 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.3` | 正式版 | 2026-10-26 | 6 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 6 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-10-26 | 6 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 6 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.46` | 正式版 | 2026-10-25 | 6 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 6 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 7 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 7 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 7 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 8 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.2` | 正式版 | 2026-10-24 | 8 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 8 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 10 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.7` | 正式版 | 2026-10-22 | 10 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.2` | 正式版 | 2026-10-22 | 10 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 10 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-8b7ec40` | 测试版 | 2026-10-21 | 10 天前 |
| [DimensionDev/Flare](https://github.com/DimensionDev/Flare) | `1.7.8` | 正式版 | 2026-10-21 | 11 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `macos-source-runtime-39523784335-3` | 正式版 | 2026-10-21 | 11 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 12 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.0.0` | 测试版 | 2026-10-20 | 12 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.7.1` | 正式版 | 2026-10-18 | 14 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 14 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 16 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 16 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 17 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 17 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 18 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-10-14 | 18 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-10-11 | 21 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 22 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.8` | 正式版 | 2026-10-09 | 23 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 23 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 24 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-10-07 | 24 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v1.43.1` | 正式版 | 2026-10-07 | 25 天前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 27 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 27 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.0` | 正式版 | 2026-10-04 | 27 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.9.30.1` | 正式版 | 2026-09-30 | 1 个月前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-09-30 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.8-release` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `V1.8.0` | 正式版 | 2026-09-19 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 1 个月前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20260914-1520` | 正式版 | 2026-09-14 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-09-14 | 1 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 1 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 1 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 1 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 1 个月前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-09-01 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 2 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 2 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 2 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 2 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 2 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 2 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 2 个月前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-08-03 | 2 个月前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 3 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 3 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 4 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.4` | 正式版 | 2026-06-17 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 4 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [PlexPt/awesome-chatgpt-prompts-zh](https://github.com/PlexPt/awesome-chatgpt-prompts-zh) | — | 提交 | 2026-04-28 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 6 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 6 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 7 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 7 个月前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.2.0` | 正式版 | 2026-02-11 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 8 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 9 个月前 |
| [mpquant/Ashare](https://github.com/mpquant/Ashare) | — | 提交 | 2025-12-24 | 10 个月前 |
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 10 个月前 |
| [likeflyme/cloudbak](https://github.com/likeflyme/cloudbak) | — | 提交 | 2025-10-24 | 1 年前 |
| [xaoyaoo/PyWxDump](https://github.com/xaoyaoo/PyWxDump) | — | 提交 | 2025-10-20 | 1 年前 |
| [TonyJiangWJ/Ant-Forest](https://github.com/TonyJiangWJ/Ant-Forest) | `v1.5.5.4` | 正式版 | 2025-08-31 | 1 年前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.1` | 正式版 | 2025-08-03 | 1 年前 |
| [ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat) | `v2.16.1` | 正式版 | 2025-07-29 | 1 年前 |
| [Xposed-Modules-Repo/com.skyhand.sinahelper](https://github.com/Xposed-Modules-Repo/com.skyhand.sinahelper) | `331-2.5.1` | 正式版 | 2025-06-23 | 1 年前 |
| [RikkaApps/Shizuku](https://github.com/RikkaApps/Shizuku) | `v13.6.0` | 正式版 | 2025-05-25 | 1 年前 |
| [Momo707577045/m3u8-downloader](https://github.com/Momo707577045/m3u8-downloader) | — | 提交 | 2025-04-22 | 1 年前 |
| [TonyJiangWJ/Unify-Sign](https://github.com/TonyJiangWJ/Unify-Sign) | `v2.4.2.2` | 正式版 | 2025-04-18 | 1 年前 |
| [cooderl/wewe-rss](https://github.com/cooderl/wewe-rss) | `release-20241215130232` | 正式版 | 2024-12-15 | 1 年前 |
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