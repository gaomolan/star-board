# ⭐ Star 动态看板

> 生成时间：2026-11-29 19:46:38 UTC ｜ 共 226 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（10）

### [baocode-dev/baocode](https://github.com/baocode-dev/baocode) `✅ 正式版` `v2.0.11`

发布时间：2026-11-29（3 小时前）｜ [查看 Release](https://github.com/baocode-dev/baocode/releases/tag/v2.0.11)

此版本添加了远程屏幕分辨率切换和 Windows 无头虚拟显示支持、消息时间戳和日期分隔符、紧凑的资源管理器文件夹、树视图搜索结果、多分支 Git 过滤、Antigravity ACP 的登录 Google 帐户显示以及关键的 Windows 和 SSH 稳定性修复。

新
- 远程屏幕和 Windows 无头显示：从手机列出和切换桌面显示器分辨率，支持在 Windows 上自动按需切换的无头虚拟显示，并将 Windows DXGI 硬件鼠标光标合成到远程框架上。
- 聊天和输入：在对话中显示消息时间戳和日期分隔符，并自动加宽长文件路径的“@”建议菜单。
- IDE 和 Git：像 VS Code 一样在资源管理器中压缩单子文件夹，在搜索结果中的树视图和列表视图之间切换，并按多个分支一次过滤 Git 日志。
- 设置和移动链接：在 Antigravity ACP 设置中显示已登录的 Google 帐户，将上游重复和删除操作移至页面标题，并允许禁用 UPnP 端口映射或配置自定义公共地址/DDNS。

改进
- 远程 SSH：平静空闲的 SSH keepalive，静音后台 2FA 提示，并在 Windows 上使用“ssh -D”转发以获得更稳定的连接。
- 使用统计：从缓存命中率计算中排除不报告缓存令牌的上游和模型。

固定
- Windows：修复了远程屏幕捕获中退出时的崩溃，修复了系统托盘图标初始化和多窗口关闭，标准化路径并保留文件链接和资源管理器显示的“#”，修复了无头或断开连接的 RDP 会话上的黑屏，并防止错误的本地输入产量触发器。
- 聊天和远程：当队友跟进排队时，保持已完成的摘要回复展开，去除杂散的中间文本回复建议标签，跨符号链接匹配远程项目会话，并修复远程转录分页限制。

<details><summary>查看原文</summary>

This release adds remote screen resolution switching and Windows headless virtual display support, message timestamps and date dividers, compact Explorer folders, tree-view search results, multi-branch Git filtering, signed-in Google account display for Antigravity ACP, and key Windows and SSH stability fixes.

New
- Remote screen & Windows headless display: list and switch desktop monitor resolutions from your phone, support headless virtual displays with automatic on-demand toggling on Windows, and composite the Windows DXGI hardware mouse cursor onto remote frames.
- Chat & Input: show message timestamps and date dividers in conversations, and automatically widen the `@` suggestion menu for long file paths.
- IDE & Git: compact single-child folders in the Explorer like VS Code, toggle between tree and list views in search results, and filter the Git log by multiple branches at once.
- Settings & Mobile Link: show the signed-in Google account in Antigravity ACP settings, move upstream duplicate and delete actions to the page header, and allow disabling UPnP port mapping or configuring a custom public address / DDNS.

Improved
- Remote SSH: calms idle SSH keepalives, silences background 2FA prompts, and uses `ssh -D` forwarding on Windows for steadier connections.
- Usage statistics: excludes upstreams and models that do not report cache tokens from cache hit rate calculations.

Fixed
- Windows: fixes a crash on exit in remote screen capture, fixes system tray icon initialization and multi-window closing, normalizes paths and preserves `#` for file links and Explorer reveal, fixes black screens on headless or disconnected RDP sessions, and prevents false local-input yield triggers.
- Chat & Remote: keeps completed summary replies unfolded when teammate follow-ups are queued, strips stray mid-text reply suggestion tags, matches remote project sessions across symbolic links, and fixes remote transcript paging limits.

</details>

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.6.1-nightly.20261129.46276751651.1.gff0e46157859`

发布时间：2026-11-29（3 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.6.1-nightly.20261129.46276751651.1.gff0e46157859)

*（原文，翻译暂不可用）*

Nightly build identity (not stable). Source: ff0e46157859c2ec2bd73cab30817c35ee7816e6
NIGHTLY.json SHA256: 7e976b38260ec8d8ab822d48fa9e11d33ebaf36c7bf09f859a402181cc86ab8c
craft-nightly-release-publication/v2:{"plan":{"identity":{"app":"craft-anything","channel":"nightly","published_at":1795964939,"ready":true,"repository":"storytold/craft-anything","schema":"craft-nightly/v1","source_commit":"ff0e46157859c2ec2bd73cab30817c35ee7816e6","tag":"v0.6.1-nightly.20261129.46276751651.1.gff0e46157859","version":"0.6.1-nightly.20261129.46276751651.1.gff0e46157859"},"platforms":{"linux-x86_64":{"asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-linux-x86_64-nightly.tar.gz","built_asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-linux-x86_64-nightly.tar.gz","unsigned_asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-linux-x86_64-nightly.unsigned.tar.gz"},"macos-aarch64":{"asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-macos-aarch64-nightly.zip","built_asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-macos-aarch64-nightly.zip","unsigned_asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-macos-aarch64-nightly.unsigned.zip"},"windows-x86_64":{"asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-windows-x86_64-nightly.zip","built_asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-windows-x86_64-nightly.unsigned.zip","unsigned_asset":"craft-anything-0.6.1-nightly.20261129.46276751651.1.gff0e46157859-windows-x86_64-nightly.unsigned.zip"}},"schema":"craft-nightly-unsigned-plan/v2","stable_base":{"release_id":442385799,"tag":"v0.6.1","version":"0.6.1"}},"quality":{"main_at_admission":"3a06ecbda0dde7fa72ccc0ce6d5dd89175d36ac8","policy_sha256":"c73872644b16b7f537227a462bc3b89a302e44e3af160af432f9e61edb3e3dc7","producer_sha256":"cffed3e7b2859c4dc5bcfeb0afee50255b2ae007aff420cb7eb4474a7c36efca","sch

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `b61982f`

发布时间：2026-11-29（7 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/b61982fa95786107e75377e33041ff61c301c484)

*（原文，翻译暂不可用）*

fix(sources): a site name is a plain name

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.332`

发布时间：2026-11-29（7 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.332)

> [!IMPORTANT]
> **关于 Android 通行密钥同步的声明 / A note about Android passkey sync**
>
> 在测试 Monica 浏览器扩展更新时，我们发现 Android 的 Wi-Fi 附近同步可能无法接收在扩展中创建的通行密钥（Passkey），导致同步失败。本页的两个 APK 均已修复此问题，普通版版本号仍为 **1.0.332**。如果你使用这项同步功能，请选择与手机架构匹配的 APK 直接覆盖安装，无需卸载或清除数据。如果你不使用这项功能，无需为此更新。给大家带来的不便，我们深表歉意。
>
> While testing an update to the Monica browser extension, we found that Android could fail to receive passkeys created in the extension over Wi-Fi, causing Nearby sync to fail. Both APKs on this page include the fix. The standard release remains **1.0.332**. If you use this feature, install the APK for your device over the existing app; there is no need to uninstall or clear your data. If you don’t use this feature, you can skip this update. We’re sorry for the inconvenience.

**修复版下载 / Patched APKs:** arm64-v8a · armeabi-v7a · 源码修复 / Source fix

# Monica Android 1.0.332 · Hanekawa Tsubasa

发布日期 / Released: 2026-11-29

## 中文

- 密码详情隐藏旧版内部标识与登录类型字段，包括其重复副本；只调整展示，保留原始数据、普通同名自定义字段及未知扩展。

- 优化 MDBX 密码详情：直接读取当前原生项目，账号、密码和字段一次加载；分组关系复用有效索引，缺失时先显示当前项目再解析成员。列表进入详情时，类型判断与页面共用同一次只读结果，复用有效原生连接，避免导航预检再次开库，并修复来源列表加载时序导致详情误退出的问题。移除详情和历史订阅触发的重复编辑器准备与投影回写，保留锁定、来源及修订校验。

- 修复 MDBX 保存后自动同步被旧重试延迟的问题：前台新建、编辑及时触发并合并后续同步，已有同步运行时保留本地修改的后续请求；外部文件无法打开时及时返回失败并保留重试。数据库信息页从当前记录读取状态与错误，写入失败不再误报「已同步」，保留文件提供器并发写锁与冲突保护；路径栏同步按钮固定在右侧，不再被状态文字挤动。

- 优化 MDBX 新建与编辑：复用有效授权会话，在本地原生提交后返回，减少重复开库、同副本合并和详情页等待列表刷新；外部同步待完成或失败时可继续重试，保留修订与附件校验。排队写入重新核验授权，重试绑定原操作与来源；确定未提交的失败不再阻塞后续写入，结果未知时保留恢复材料。自动填充保存及读回沿用当前请求授权，避免保存后误报失败。

- MDBX 密码、安全项目、Passkey、API Token 和 Steam 编辑以原生对象与修订为依据，保留扩展字段；附件与批量操作使用可重试的原生事务。未来类型或版本保持只读，无法无损跨库迁移的项目会保留并提示。

- 补齐 MDBX 目录操作恢复、整树迁移目标核验，以及原生目录与包装字段的转换导出。附近同步按单次操作合并原生提交并保留精确 JSON；复制更新已知附件引用并保留未知扩展，减少大附件读取的重复内存分配。

- 修复 MDBX 原生 UUID 项目的本机归档自动填充排除，以及归档/回收恢复后投影重复或无法重开的问题。导入预算包含大标题并保留回收状态；已完整准备但中断的导入可在数据库详情继续，保留已提交内容及后续编辑。

- MDBX 新增完整加密备份与独立恢复入口，包含外部附件及快照引用。备份等待文件选择器返回且恢复前台后执行，重新核对原解锁请求与数据库来源；锁定或页面销毁后不继续旧请求，文件提供器拒绝授权时明确失败，不扩大读取权限。

- MDBX 的 WebDAV 连接与备份设置分开保存。打开已有库时只输入一次主密码，也支持仅用密钥文件或密码加密钥文件；读取目录失败时可原地重试。

- 修复独立 Pass

<details><summary>查看原文</summary>

## English

- Password details hide legacy internal ID and login-type fields, including repeated copies. Stored data, ordinary repeated custom fields and unknown extensions remain intact.

- MDBX password details read the selected native object once for account, password and fields. Valid group indexes are reused; missing relations load after selected content. List-to-detail routing shares the authorized result with the page and reuses the valid native connection instead of reopening for type checks, and source-list loading no longer spuriously closes the detail page. Detail and history subscriptions no longer prepare editors or rewrite projections, retaining lock, source and revision checks.

- MDBX foreground saves promptly trigger coalesced sync without waiting behind an older retry; local changes made during an active sync retain a follow-up request. Unavailable external files fail promptly with retry retained. Database information uses the current record for status and errors instead of showing “In sync” after a failed write, preserving provider write leases and conflict checks. The breadcrumb sync button stays at the trailing edge as status text changes.

- MDBX create/edit reuses valid authorized sessions and returns after durable local native commit, reducing repeated vault opens, same-copy merges and detail-page waits for list refreshes. Pending or failed external sync remains retryable with revision and attachment checks. Queued writes revalidate authorization; retries retain operation/source identity. Proven uncommitted failures no longer block later writes, while uncertain results retain recovery material. Autofill saves and readback use the current request authorization to avoid false failure messages after saving.

- MDBX password, secure-item, Passkey, API Token and Steam editing uses native objects and revisions while preserving extension fields. Attachments and bounded selections use retryable native transactions. Future types and versions remain re

</details>

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.9`

发布时间：2026-11-29（5 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.9)

**简体中文** · English

# EditHere 0.14.9

English

- 修复无窗口残留进程占用未保存文档的问题：关闭批注窗口时自动清理仅打开未编辑的文档；确有未保存批注时弹窗询问保存、丢弃或取消，AI 命令不再被误报「忙碌」挡回。
- AI 评审会话状态改由桌面程序统一维护：AI 侧断开或超时后界面立即退出等待状态并给出提示，批注保留在工作台；同时修复发起评审后界面未进入批注视图的问题。
- 「完成并返回 AI」按钮在没有等待的 AI 会话时置灰并给出提示，修复会话已结束后按钮仍可点击的问题。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.9

简体中文

- Fix a windowless leftover process holding an unsaved document: closing the annotation window now clears the workspace when the document was only opened without edits, and asks to save, discard, or cancel when unsaved annotations exist, so AI commands are no longer blocked with a spurious "busy".
- The AI review session state is now owned by the desktop app: the interface leaves the waiting state immediately with a clear notice when the AI side disconnects or times out, keeping annotations in the workspace; also fixes the review session sometimes not entering the annotation view.
- The "Finish and Return to AI" button is disabled with a tooltip when no AI session is waiting, fixing the case where it stayed clickable after the session ended.

</details>

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.19`

发布时间：2026-11-29（4 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.19)

*（原文，翻译暂不可用）*

## 2.0.0 — Desktop build 19

### Features

- Desktop update checks now run independently, so the update window can open and manage updates without depending on the main app window. (#2489)
- Desktop and Quick Panel windows now share consistent native window styling across supported platforms. (#2493)

### Fixes

- Fixed rounded corners not rendering correctly on the Linux Quick Panel. (#2490)
- Restored Linux clipboard capture through XWayland when native Wayland clipboard access is unavailable. (#2488)

<details>
<summary>中文变更日志</summary>

### 新功能

- 桌面端更新检查现已独立运行，更新窗口无需依赖主应用窗口即可打开并管理更新。 (#2489)
- 桌面主窗口与 Quick Panel 现在在各平台使用一致的原生窗口样式。 (#2493)

### 修复

- 修复 Linux Quick Panel 圆角显示不正确的问题。 (#2490)
- 在无法使用原生 Wayland 剪贴板时，恢复通过 XWayland 捕获 Linux 剪贴板内容。 (#2488)

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/7446b790d9e6276e34b4d639cfb6396cca627925

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.0.0-build.18` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `7446b790d9e6276e34b4d639cfb6396cca627925`.
Locked CLI manifest SHA-256: `925c7a80bd63f594028963b4f178a5a7acf6a1c3b62b063f4dc515b4cd6321e6`.

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `4f85888`

发布时间：2026-11-29（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/4f85888a8a207b5c76c31e49e91f699534da8412)

程序员版面补充 ZZray 的 Windows CMake 缓存检查工具包

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `eac052b`

发布时间：2026-11-29（6 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/eac052b492471d662cffbc82f2f11a5dda1010ca)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `5ed176d`

发布时间：2026-11-29（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/5ed176d8694568d2c4a7793dbcdc7fda52358c85)

*（原文，翻译暂不可用）*

Merge pull request #25 from bunk-im/patch-1

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.29-8789.gec227fa`

发布时间：2026-11-29（5 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.29-8789.gec227fa)

*（原文，翻译暂不可用）*

Source commit: ec227fa6f90fa632a1592917ae6c76676fd48e19

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-29 | 6 分钟前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.11` | 正式版 | 2026-11-29 | 3 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261129.46276751651.1.gff0e46157859` | 测试版 | 2026-11-29 | 3 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-29 | 3 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.19` | 测试版 | 2026-11-29 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-29 | 4 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.9` | 正式版 | 2026-11-29 | 5 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.29-8789.gec227fa` | 正式版 | 2026-11-29 | 5 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.332` | 正式版 | 2026-11-29 | 7 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-29 | 7 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-29 | 8 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.76` | 正式版 | 2026-11-29 | 9 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.5` | 正式版 | 2026-11-29 | 12 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-29 | 12 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-29 | 12 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.7` | 测试版 | 2026-11-29 | 13 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-29 | 16 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-29 | 17 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-29 | 19 小时前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 19 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-28 | 20 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611282234` | 正式版 | 2026-11-28 | 21 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.12.0` | 正式版 | 2026-11-28 | 21 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.2` | 正式版 | 2026-11-28 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-28 | 1 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.28.4-release` | 正式版 | 2026-11-28 | 1 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.500` | 正式版 | 2026-11-28 | 1 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-28 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.8` | 正式版 | 2026-11-28 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.133` | 正式版 | 2026-11-28 | 1 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.15` | 测试版 | 2026-11-28 | 1 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 1 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.1` | 正式版 | 2026-11-27 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-27_22-33` | 正式版 | 2026-11-27 | 1 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.6.4` | 正式版 | 2026-11-27 | 2 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-27 | 2 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.5` | 测试版 | 2026-11-27 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 2 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 2 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 2 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.1-pro` | 正式版 | 2026-11-27 | 2 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.8` | 正式版 | 2026-11-27 | 2 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-27 | 2 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 2 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.9` | 正式版 | 2026-11-26 | 2 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 3 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `124-1.2.4` | 正式版 | 2026-11-26 | 3 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.2` | 正式版 | 2026-11-26 | 3 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.2` | 测试版 | 2026-11-26 | 3 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.1` | 测试版 | 2026-11-26 | 3 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 3 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 3 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 3 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.4` | 正式版 | 2026-11-26 | 3 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 3 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.32` | 正式版 | 2026-11-26 | 3 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.13` | 正式版 | 2026-11-26 | 3 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 4 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 4 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 4 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.1` | 正式版 | 2026-11-25 | 4 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 4 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `79-12.46.1-prod.01` | 正式版 | 2026-11-25 | 4 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 5 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 5 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 5 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 5 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 6 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 6 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 6 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 6 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 6 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 6 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 7 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 7 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 7 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 7 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 7 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 8 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 8 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 8 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 9 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 9 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 9 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 9 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 10 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 10 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 10 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 11 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 11 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 12 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 12 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 12 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 13 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 14 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 15 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 15 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 16 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 16 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 16 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 16 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 17 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 17 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 17 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 18 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 18 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 18 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 19 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 19 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 19 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 20 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 20 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 21 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 21 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 21 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 21 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 22 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 23 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 23 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 25 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 26 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 26 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 26 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 26 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 27 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 28 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 28 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 28 天前 |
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