# ⭐ Star 动态看板

> 生成时间：2026-11-17 09:58:04 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（17）

### [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) `✅ 正式版` `v0.14.7`

发布时间：2026-11-17（1 小时前）｜ [查看 Release](https://github.com/drdon1234/Hentai-Park/releases/tag/v0.14.7)

## 中文

### 改进
- 收紧发现页顶部工具间距和右侧留白，调整品牌标题比例，减少较宽手机上不必要的两行布局，同时保留系统大字体。
- 酒馆关联世界书页面支持导入 JSON、在线浏览、多选和预览；导入或在线新保存的世界书自动选中，确认后关联到当前会话。

### 修复
- 修复独立世界书详情缺少保存到本地与导出入口的问题。
- 修复关联世界书列表为空时只有提示、无法继续添加的问题。

<details><summary>查看原文</summary>

## English

### Improvements
- Tighten discovery toolbar spacing and trailing padding, refine the brand title proportions, and reduce unnecessary wrapping on wider phones while respecting larger system text.
- Add JSON import, online browsing, multiple selection and previews to Tavern lorebook selection; imported and newly saved lorebooks are selected automatically for confirmation.

### Fixes
- Restore local saving and original-file export actions in standalone lorebook details.
- Replace the dead-end empty lorebook prompt with ways to add and link lorebooks.

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `04a3d42`

发布时间：2026-11-17（5 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/04a3d427371b8e0373dea6a19e58f5e15bdb4e43)

同步引擎

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.7.1`

发布时间：2026-11-17（7 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.7.1)

## 特点

- **需求有四个**（#529，文档#530）
  - 不再需要“饥饿”和“体力”：裁判、回复提示、抽签、情绪基调和API。 “body_state”框架和“GET …/effects”上的“needs”对象是“{social、emotional、outing、recentence}”。
  - “食物”无需移动；它的身体效果仍然存在。香烟、酒精、香草或菜肴仍然会引发“社交”和“放纵”；药物和咖啡仍然会降低它们。
  - 与低耐力和高饥饿相关的事件权重消失了。当“情绪”或“放纵”较高时，情绪基调的 ×3 适用，因此“tones.emotional”高于 0 的部署会出现较少的情绪转变。
  - 存储的评级和语音快照仍然带有“饥饿”/“耐力”读取，而这两个键被忽略。
- **较小的生活事件目录**（#531，文档#532）
  - 删除了七种：`grocery_shopping`、`in_class`、`watching_stocks`、`trading`、`bumped_someone`、`weather_change` 和 `watching_match`。 63种仍可绘制；每个类别的其余部分占据已删除类别的份额。
  - “on_the_way”和“on_the_road”仅在旅行、出差和结伴旅行期间绘制。
  - `temp_work` 和 `scolded_superior` 只适合“现代”角色。
  - 已删除类型的存储行读取为无事件，并且不会阻止下一次绘制。

## 升级

没有迁移。 HTTP 客户端中断：
- **需求。** 在需求对象中需要“饥饿”或“耐力”的客户端必须在新图像提供之前停止要求它们；一旦完成，它就会对两个图像起作用。将这两个需求与升级一起从判断提示中删除，而不是之前。指南，回滚包括：`docs/migration/v2-7-1-four-needs.md`。
- **生活事件。** 在“kinds”（列表、“allow”或“disallow”）中命名已删除种类的绘制请求回答“422”；在升级之前从每个“种类”列表中删除七个。指南：`docs/migration/v2-7-1-fewer-events.md`。

图片：`ghcr.io/etherfunlab/eros-engine:2.7.1`

<details><summary>查看原文</summary>

## Features

- **The needs are four** (#529, docs #530)
  - `hunger` and `stamina` are gone from the needs: the judge, the reply prompt, the event draw, the emotional tone and the API. The `needs` object on the `body_state` frame and on `GET …/effects` is `{social, emotional, outing, indulgence}`.
  - A `food` give moves no need; its body effect stays. A cigarette, alcohol, herb or dish still raises `social` and `indulgence`; medicine and coffee still lower them.
  - The event weights tied to low stamina and high hunger are gone. The emotional tone's ×3 applies when `emotional` or `indulgence` is high, so a deployment with `tones.emotional` above 0 sees fewer emotional turns.
  - Stored ratings and voice snapshots that still carry `hunger` / `stamina` read, with the two keys ignored.
- **A smaller life-event catalog** (#531, docs #532)
  - Seven kinds are deleted: `grocery_shopping`, `in_class`, `watching_stocks`, `trading`, `bumped_someone`, `weather_change` and `watching_match`. 63 kinds remain drawable; the rest of each category takes the deleted kinds' share.
  - `on_the_way` and `on_the_road` are drawn only during a trip, a business trip and traveling together included.
  - `temp_work` and `scolded_superior` fit only a `modern` persona.
  - A stored row of a deleted kind reads as no event and does not hold back the next draw.

## Upgrading

No migration. Breaking for HTTP clients:
- **Needs.** A client that requires `hunger` or `stamina` in the needs object must stop requiring them before the new image serves; once it does, it works against both images. Drop the two needs from the judge prompt together with the upgrade, not before. Guide, rollback included: `docs/migrating/v2-7-1-four-needs.md`.
- **Life events.** A draw request naming a deleted kind in `kinds` (a list, `allow` or `disallow`) answers `422`; drop the seven from every `kinds` list before the upgrade. Guide: `docs/migrating/v2-7-1-fewer-events.md`.

Image: `ghcr.io/etherfunlab/eros-engine:2.7.1`

</details>

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-17（1 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `🧪 测试版` `v1.6.8-beta1`

发布时间：2026-11-17（56 分钟前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.8-beta1)

## 简体中文

本测试版基于 1.6.7，新增常用权限，并在“按权限”中列出 MIUI、澎湃 OS 的私有权限。可从 1.6.7 直接覆盖安装升级。

### 新增与改进

- 新增常用权限（#28）。在“按权限”列表或应用详情中长按任意权限，选择“设为常用”或“取消常用”。在权限详情页点顶栏的星标，效果相同。
  - 常用权限单独成组，排在“按权限”列表和应用详情的最前面。搜索时不分组。
  - 常用权限保存在设置中，并包含在备份中。
  - 第一次使用时会显示长按操作的说明。
- “按权限”和模板的权限选单列出 MIUI、澎湃 OS 的私有权限（#29）。这些权限只在设备提供时出现，可按中英文名称搜索。
  - 权限支持“询问”模式时，权限页和模板的模式菜单提供“询问”。
- 权限页的应用行改为应用名加一行状态，依次显示外部改动、当前排序依据的时间（按修改时间排序时显示“AppOpsNext · 3 天前”）、被忽略操作对应的运行时权限，以及是否经 AppOpsNext 修改。只有两个应用同名时才显示包名。
- 在权限页点应用可打开应用详情，返回时回到原来的权限页。
- 全应用的下拉菜单统一样式。当前选项以勾选标记表示，再次选择只关闭菜单。
- 改进了部分 UI 设计。

### 修复

- 修复切换应用语言后，应用列表仍显示旧语言的应用名，需重启才更新的问题。

<details><summary>查看原文</summary>

## English

This beta builds on 1.6.7. It adds frequently used permissions, and By permission now lists MIUI and HyperOS private permissions. You can install it over 1.6.7.

### New and improved

- Added frequently used permissions (#28). In By permission or in app details, long-press a permission and choose Add to frequently used or Remove from frequently used. The star in a permission's top bar does the same.
  - Frequently used permissions are in their own group at the top of By permission and app details. Search results are not grouped.
  - AppOpsNext keeps your frequently used permissions in its settings and in backups.
  - The first time, a short guide shows how the long press works.
- By permission and the template permission picker list MIUI and HyperOS private permissions (#29). These permissions show only when the device has them. You can search them by their Chinese or English names.
  - When a permission accepts Ask, the mode menus on the permission page and in templates include Ask.
- On a permission page, each app row shows the app name and one status line. The line shows, in this order: a change made outside AppOpsNext, the time used by the current sort order ("AppOpsNext · 3 days ago" when sorted by change), the runtime permission of an ignored operation, and whether AppOpsNext changed the setting. The package name shows only when two apps have the same name.
- Tap an app on a permission page to open its details. Go back to return to the permission page.
- All drop-down menus have one style. A check mark shows the current option. If you choose the current option again, the menu closes.
- Improved parts of the UI design.

### Fixed

- Fixed the app list showing app names in the old language after you changed the app language. Before, the names changed only after a restart.

SHA-256 (AppOpsNext-v1.6.8-beta1.apk): `2b2227763cb9443fd0daf453c649b911bfdcebb865d7b7e38a29f511d080f3bd`

</details>

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.328`

发布时间：2026-11-17（15 分钟前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.328)

# Monica Android 1.0.328

## 中文

- 普通密码编辑与新建现在直接提交到 MDBX 原生引擎，保留对象身份、未知字段与附件；账号组修改和删除使用同一次原生提交，继续保留历史、撤销、快照与增量同步。旧表单遇到外部修订会拒绝覆盖，保存后回读失败可安全重试；锁定或离开前台撤销编辑会话。

- 优化自动填充切换 KDBX、MDBX 密码库后的列表加载，减少逐条记录重复读取加密配置和查询系统状态；保留取消、锁定、发布前授权及填写时的原生修订校验。
- 修复密码编辑页尚未完成读取时保存可能新增同名条目的问题；完整载入原记录及关联内容后才允许保存，来源缺失或读取失败时保留原数据。
- HyperOS 兼容页新增配置诊断和修复后变化检测：区分服务声明、框架识别、三项系统配置与未知状态；仅在诊断页可见或重新打开时读取比较，不自动回写，沿用 Shizuku／root 授权、审阅和恢复流程。
- 内置默认关闭的实验性 HyperOS 模块，分别控制安全中心配置重置拦截、系统选择页、Google 凭据选择界面及跨设备兼容；需要兼容的 LSPosed API 102+，首版限 Android 14–16 的 Xiaomi／Redmi／POCO 主用户，Google 路径需有效系统组件。未识别的方法保留原行为，框架连接不代表 Hook 已生效。
- HyperOS 适配来源与致谢：Howard20181/HyperPasskey（GPL-3.0，部分内置 Hook 实现）、dingwen07/CredentialProviderManager（GPL-3.0，配置诊断设计参考）及 cr-zhichen/password-manager-switch（MIT，默认密码管理器配置逻辑）。
- 尚未经过 HyperOS 实体机验证。欢迎 HyperOS 用户通过 GitHub issue 反馈 ROM 版本、使用的框架及复现步骤，请勿提供密码、私钥或完整密码库。
- 修复部分 Steam maFile 密钥含 `/` 时验证码显示与复制不一致的问题，完整保留密钥字符，保持原有导入和令牌权限。
- 修复导入 KDBX 后中文或含特殊字符的分组出现同名重复文件夹、数量与进入后内容不一致的问题；统一原生分组身份，保留合法同名组和原文件。
- 开发者设置新增 HyperOS 兼容入口，集中现有默认密码管理器工具、HyperOS1 保存浮窗兼容和应用内减少动画选项；沿用原有授权、确认与恢复流程。
- 自动填充选择器按所选 Bitwarden 账号或 KDBX 数据库准备凭据，避免读取无关的 KDBX 库。
- 自动填充新增直接读取 MDBX 原生登录及受支持的银行卡、证件和地址，并在填写前核验当前修订；原生记录不可读、类型未知或已归档时，不回退到本地镜像。
- MDBX 自动填充暂不支持绑定新网址；独立密码键盘尚未接入本轮原生 MDBX 读取。
- 优化自动填充选择器的本地来源加载：先恢复来源筛选，再准备所需密码和钱包内容，不再等待无关原生 KeePass 库；批量准备减少重复的有效性校验。
- 新增编辑器仅在打开对应页面时初始化，减少进入自动填充选择器时的额外准备。
- 修正选择器中新密码保存后的填充与返回衔接；切换来源、取消或锁定后，旧请求结果不再覆盖当前列表。
- 自动填充与输入法解锁在等待设置时保持界面响应；返回、后台或锁定后不再接收旧请求的迟到设置。
- Passkey 认证初次读取所选凭据时保持界面响应；取消、进入后台或锁定后丢弃迟到的读取结果。
- 物理密钥页面背景延伸至状态栏，标题和关闭按钮保留安全间距，避免被系统图标遮挡。
- 减少笔记列表搜索与界面更新时重复建立的分类和密码库信息订阅，保留内容更新与锁定行为。
- Bitwarden 自托管连接支持复用 Android 设置中安装的用户 CA；同一可信 CA 签发的有效续期证书无需重新导入，仍可使用已有的账号专用 PEM 和 mTLS 配置。
- Bitwarden 官方域名仅使用系统 CA；自托管的额外信任不传递到官方域名、外部附件下载或其他网络功能，保留域名与证书有效性校验。
- 修复“管理原始信息”中本地多层文件夹被平铺显示的问题，可逐层进入并返回上级；新建、重命名和移动正确保留子目录关系。

<details><summary>查看原文</summary>

## English

- Ordinary password creation and editing now commit directly through the native MDBX engine, preserving object identity, unknown fields and attachments. Credential-group edits and removals share one native commit with history, revert, snapshots and incremental sync retained. Stale forms reject intervening revisions, failed post-commit reads can be retried safely, and locking or leaving the foreground revokes the editor session.

- Faster autofill list loading when switching KDBX or MDBX vaults by removing repeated per-record secure-settings and system checks. Cancellation, locking, authorization before publication and native revision checks when filling remain enforced.
- Fixed duplicate entries when saving a password before the editor finished loading. Saving now waits for the original record and related content; missing sources or failed reads leave existing data intact.
- HyperOS compatibility adds configuration diagnostics and post-repair change detection, distinguishing service declarations, framework recognition, three secure settings and unknown states. Checks run only while the diagnostics page is visible or reopened; they never rewrite settings automatically and retain the Shizuku/root authorization, review and restore flows.
- Added an experimental, default-off HyperOS module with separate controls for Security Center reset interception, system selection pages, the Google credential chooser and cross-device compatibility. Requires compatible LSPosed API 102+; initially limited to Android 14–16 Xiaomi/Redmi/POCO owner users, with valid system components required for Google routes. Unrecognized methods retain original behavior; framework connection does not prove hooks work.
- HyperOS references and acknowledgments: Howard20181/HyperPasskey (GPL-3.0, parts of the built-in hooks), dingwen07/CredentialProviderManager (GPL-3.0, configuration diagnostics design), and cr-zhichen/password-manager-switch (MIT, default password manager configuration logi

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-17（5 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [crimera/piko](https://github.com/crimera/piko) `🧪 测试版` `v3.12.0-dev.2`

发布时间：2026-11-17（5 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.12.0-dev.2)

## 3.12.0-dev.2 (2026-11-17)

### 错误修复

* **Instagram：** 恢复独立入职权限提示阻止 (ea36a69)
* **Twitter：** 再次默认启用旧补丁 (962967c)

### 新功能

* **Twitter：** 将补丁分为 NewX 补丁和 Old 补丁 (5422737)

<details><summary>查看原文</summary>

## 3.12.0-dev.2 (2026-11-17)

###  Bug Fixes

* **Instagram:** Restore standalone onboarding permission prompt blocking (ea36a69)
* **Twitter:** Enable legacy patches by default again (962967c)

###  New Features

* **Twitter:** Group patches into NewX patches and Old patches (5422737)

</details>

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.14.0`

发布时间：2026-11-17（5 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.14.0)

*（原文，翻译暂不可用）*

Douzy Desktop 0.14.0

## 本版更新

- **批量结果导出**：批量下载可导出完整下载结果（CSV、JSON）和失败链接（TXT）。

## 更新说明

- 本版不强制更新：0.13.2 及以上版本可继续使用，低于 0.13.2 的版本仍需升级。
- 用户协议与隐私政策更新到 4.8.0（说明 App 内购买与续费），升级后首次启动需重新同意一次。
- 原有激活码无需重新输入。

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- macOS 使用现有自签名且未公证，Windows 安装包未签名，首次启动可能被系统拦截：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：升级后 macOS 可能询问是否允许 Douzy 访问「Douzy Safe Storage」，请选「始终允许」。
    误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
66fcdbd41e2f4bd0e33c25bb94ea62f504ae62256cef5a96970d6bd1608dc91e  Douzy-x64.dmg
33e305e014c67974ac42c61f183495d2fe84152986f712a1c32700c94423bb7e  Douzy-Setup.exe
```

---

### [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) `✅ 正式版` `v2.3.8`

发布时间：2026-11-17（7 小时前）｜ [查看 Release](https://github.com/x554960766/wechat-mp-tools/releases/tag/v2.3.8)

*（无更新说明）*

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `5a35914`

发布时间：2026-11-17（7 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/5a359148f6294bbba786b48c558f0b27f095f355)

*（原文，翻译暂不可用）*

把 dsplugin.app 提到 11 月 17 号区块顶部

---

### [KaringX/clashmi](https://github.com/KaringX/clashmi) `🧪 测试版` `v1.0.33.1901`

发布时间：2026-11-17（25 分钟前）｜ [查看 Release](https://github.com/KaringX/clashmi/releases/tag/v1.0.33.1901)

1.修复了通过 `proxy-provider` 引用的节点的延迟检查会返回 404 错误的问题 #629
2.改进延迟检查错误消息的显示，确保完整显示

iOS应用商店：https://apps.apple.com/us/app/clash-mi/id6744321968

<details><summary>查看原文</summary>

1. Fixed an issue where latency checks for nodes referenced via `proxy-provider` would return a 404 error #629
2. Improved the display of latency check error messages to ensure they are shown in full

ios appstore: https://apps.apple.com/us/app/clash-mi/id6744321968

</details>

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.26`

发布时间：2026-11-17（2 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.26)

## 更新日志

1. App 插件页面可通过局域网及云端中继连接实时会话，支持打开、命令、关闭、流式事件及确认，沿用账户和 Profile 权限校验；需配套更新 App 与云端中继 (#3839)
2. 修复 Antigravity 已输出非空回答并以状态码 0 正常退出时仍被标记失败的问题；空回答、非零退出及显式错误仍按失败处理 (#3830)
3. 修复本地 Desktop 插件调用 host.browser 时无法连接内置浏览器的问题，本地和远程模式共用已登录主窗口的账户/Profile 中继，保留租约和导航撤销校验；需同时更新 Desktop 与 Web UI (#3843)
4. 插件 SDK 的实现、公开类型、harness、模板及全部指南改用 MIT 许可，CLI 分发和新建项目携带 LICENSE、NOTICE 与贡献者署名，插件业务代码许可仍由作者决定 (#3841)
5. 移除内置版本预览页面、接口及进程管理，改由独立插件提供；旧预览地址跳转通用插件中心，保留旧预览磁盘数据和正式 npm 升级能力 (#3845, #3849)
6. 插件中心、详情、页面和导航支持清单中的 12 种语言翻译，依次回退基础语言、英文及原字符串，兼容旧插件和旧市场目录；切换语言重新加载插件页面，阿拉伯语使用从右到左布局 (#3845)
7. 插件设置侧栏支持包内图片 Logo，视图移入设置后旧插件链接自动跳转；新 SDK 项目及检查要求全部 12 种语言的名称、描述、页面和显式导航标题 (#3845)
8. 修复 DeepSeek 经统一网关工具续传时丢失思考内容的问题，流式及非流式响应均支持保存与重放并兼容旧历史；将上游 SSE 保活转换为 Responses 进行中事件，减少等待时被误判中断 (#3852)
9. 修复单个 Provider 刷新被无关 OAuth 凭证缺失阻断、共享模型缓存被旧 Profile 清理的问题；全局刷新跳过不可用授权并保留可用目录，刷新和恢复按账户共享目录及默认模型保护处理 (#3850)
10. 修复账户 Provider 更新、删除和清除凭证后仍使用旧密钥或模型的问题，正确处理内联密钥、环境变量和独立 OAuth 槽位，同步各 Profile 的网关投影；保留其他 Provider 共用凭证及其他账户数据 (#3850)

## 发布信息

- Web UI / Desktop：0.8.26
- 基线：`9a0a2b891116f0a73e6772c74fdc8b3226e857ff`
- 发版 PR：https://github.com/EKKOLearnAI/ekko-studio/pull/3853
- 完整变更：https://github.com/EKKOLearnAI/ekko-studio/compare/v0.8.25...v0.8.26

## 兼容性与验收边界

- App 实时插件会话需要配套 App 和云端中继版本；仓库合并不代表用户已安装或生产已部署。
- 本地插件浏览器修复需要同时更新 Desktop 与 Web UI。
- 自动构建、签名和清单核验不能替代各平台实际安装、首次授权、真实 Provider 全组合或旧版升级验收。

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `ffa1f1b`

发布时间：2026-11-17（51 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/ffa1f1bf059a29a4c4639c6a6fe9c22c1cbe633a)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `63e14ba`

发布时间：2026-11-17（6 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/63e14ba4f77e0ab1767e856b379102e125e9c2e3)

*（原文，翻译暂不可用）*

20261117

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.17-8661.cf95739`

发布时间：2026-11-17（6 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.17-8661.cf95739)

源提交：cf957392f2d1a42085f182fca83caa6e7a293359

<details><summary>查看原文</summary>

Source commit: cf957392f2d1a42085f182fca83caa6e7a293359

</details>

---

### [fw876/helloworld](https://github.com/fw876/helloworld) `✅ 正式版` `v198.5`

发布时间：2026-11-17（4 小时前）｜ [查看 Release](https://github.com/fw876/helloworld/releases/tag/v198.5)

# 你好世界 v198.5

自 v198.4 以来的变化：

- luci-app-ssr-plus：将版本提升到 v198.5 (`c9525e6`)
- xray-core：允许 cgo 中的 Cronet 存档链接器标志（`fa29e87`）

套餐：
- luci-app-ssr-plus
- X射线核心
- 米霍莫
- luci-i18n-ssr-plus-zh-cn

<details><summary>查看原文</summary>

# helloworld v198.5

Changes since v198.4:

- luci-app-ssr-plus: bump version to v198.5 (`c9525e6`)
- xray-core: allow Cronet archive linker flag in cgo (`fa29e87`)

Packages:
- luci-app-ssr-plus
- xray-core
- mihomo
- luci-i18n-ssr-plus-zh-cn

</details>

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.328` | 正式版 | 2026-11-17 | 15 分钟前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1901` | 测试版 | 2026-11-17 | 25 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-17 | 51 分钟前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 56 分钟前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.14.7` | 正式版 | 2026-11-17 | 1 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-17 | 1 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.26` | 正式版 | 2026-11-17 | 2 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 4 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.14.0` | 正式版 | 2026-11-17 | 5 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-17 | 5 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.2` | 测试版 | 2026-11-17 | 5 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-17 | 5 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.17-8661.cf95739` | 正式版 | 2026-11-17 | 6 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-17 | 6 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.1` | 正式版 | 2026-11-17 | 7 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-17 | 7 小时前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.8` | 正式版 | 2026-11-17 | 7 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 9 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-17 | 9 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-16 | 10 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611162234` | 正式版 | 2026-11-16 | 11 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.12.0` | 正式版 | 2026-11-16 | 14 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 15 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.71` | 正式版 | 2026-11-16 | 15 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 17 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.16.3-release` | 正式版 | 2026-11-16 | 18 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3.4-beta` | 测试版 | 2026-11-16 | 19 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-16 | 20 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-16 | 23 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc01` | 测试版 | 2026-11-16 | 23 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-16 | 1 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-7673e73` | 正式版 | 2026-11-16 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.5` | 正式版 | 2026-11-16 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-16 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.19` | 正式版 | 2026-11-16 | 1 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-16 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `cli-v4.9.2` | 正式版 | 2026-11-16 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-15 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-alpha.1` | 测试版 | 2026-11-15 | 1 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-15 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.3` | 测试版 | 2026-11-15 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-15 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.6` | 测试版 | 2026-11-15 | 2 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 2 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 2 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-13_22-33` | 正式版 | 2026-11-13 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 3 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v51` | 正式版 | 2026-11-13 | 3 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 3 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 4 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 4 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 4 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 4 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 4 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 4 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 4 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 5 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 5 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 5 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 5 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 5 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 5 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 5 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 5 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 5 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 5 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 6 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 6 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 6 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 6 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 6 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 7 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 7 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 7 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 7 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 8 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 8 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 8 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 8 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 8 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 8 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 9 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 9 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 9 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 10 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 10 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 10 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 10 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 11 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 11 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 11 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 12 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 13 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 13 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 13 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 13 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 13 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 14 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 14 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 14 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 15 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 15 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 15 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 15 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 16 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 16 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 18 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 18 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 20 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 21 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 21 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 22 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 23 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 24 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 24 天前 |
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
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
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
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 3 个月前 |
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