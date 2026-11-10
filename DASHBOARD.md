# ⭐ Star 动态看板

> 生成时间：2026-11-10 19:28:16 UTC ｜ 共 213 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（14）

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.9.0`

发布时间：2026-11-10（5 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.9.0)

### 安全

- 移动设备会丢弃服务器更改后完成的登录，从而阻止先前服务器的会话凭据到达新服务器。现在，当连接恢复时，离线注销会重试会话撤销； Android 还会在注销时抑制机器人通知。在 iOS 上，旧的通知预览仍然可以显示，直到撤销到达服务器。
- 本地 MCP 服务器启动参数中传递的凭据对工具输出、错误和运行历史记录隐藏，包括 URL 中的授权标志、数字秘密值和密码。
- Incus 计算机明确以非特权用户身份启动，包括没有声明用户的自定义映像。远程命令工作目录保留在机器人工作区中，并且在进入机器人上下文之前对团队聊天附件名称进行清理。
- 计算机助手不再从机器人可写主目录加载 Python 代码，也不再在启动命令时继承控制令牌，从而保护保存的登录信息和付款详细信息。
- 桌面计算机查看器无法再读取主机剪贴板。禁止从机器人计算机复制到主机剪贴板；粘贴到其中仍然可用。
- 在录制音频以进行托管转录之前，呼叫会请求语音同意，包括没有问候语的呼叫。
- 机器人对链接共享页面的编辑现在遵循批准规则，并在发布之前显示建议的更改。 **从不询问**仍然会在没有提示的情况下保存。
- 强化机器人电子邮件身份验证和发送限制，启用内容加密时对现有收件箱内容进行加密，并防止不受信任的附件替换现有文件。停用的所有者不再收到机器人电子邮件。
- 购买批准可识别还要求安全代码或有效期的支付卡表格。帐户导入拒绝临时文件符号链接，后台帮助程序无法通过连接器名称冲突绕过其只读工具。
- 自动审核仅接受单一完整、有效的裁决；畸形或歧义

<details><summary>查看原文</summary>

### Security

- Mobile discards sign-ins that finish after a server change, preventing the previous server's session credentials from reaching the new server. Offline sign-out now retries session revocation when connectivity returns; Android also suppresses bot notifications while signed out. On iOS, old notification previews can still appear until revocation reaches the server.
- Credentials passed in local MCP server launch arguments are hidden from tool output, errors and run history, including authorization flags, numeric secret values and passwords in URLs.
- Incus computers explicitly start as an unprivileged user, including custom images without a declared user. Remote command working directories stay within the bot workspace, and team-chat attachment names are sanitized before entering bot context.
- Computer helpers no longer load Python code from the bot-writable home directory or inherit the control token when starting commands, protecting saved logins and payment details.
- The desktop computer viewer can no longer read the host clipboard. Copying from the bot's computer to the host clipboard is disabled; pasting into it remains available.
- Calls ask for voice consent before recording audio for hosted transcription, including calls without a greeting.
- Bot edits to pages shared by link now follow approval rules and show the proposed changes before publishing them. **Never ask** still saves without a prompt.
- Hardened bot email authentication and send limits, encrypted existing inbox content when content encryption is enabled, and prevented untrusted attachments from replacing existing files. Deactivated owners no longer receive bot email.
- Purchase approval recognizes payment-card forms that also request a security code or expiry. Account imports refuse temporary-file symlinks, and background helpers cannot bypass their read-only tools through connector name collisions.
- Auto Review only accepts a single complete, valid verdict; malformed or ambiguo

</details>

---

### [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) `✅ 正式版` `14.6.4`

发布时间：2026-11-10（3 小时前）｜ [查看 Release](https://github.com/HmnDev-Tech/shevery/releases/tag/14.6.4)

* 修复 Android 17 权限参数并验证 ADB 框架
* 杂务：更新贡献者链接
* 修复：验证条件查询
* 修复：跨发现序列化 mDNS 解析
* 修复：在会话提交之前注册安装状态
* 修复：协调可取消的 ADB 启动
*修复：尊重主动ADB恢复和用户停止
* 开发
* 修复：区分经理缺席和查找失败
* 琐事：将 Shevery 升级到 14.6.4（版本代码 50）

## 新贡献者
* @ying-zhang 在 https://github.com/HmnDev-Tech/shevery/pull/373 中做出了第一个贡献
* @sflkdgjsdfgk 在 https://github.com/HmnDev-Tech/shevery/pull/372 中做出了第一个贡献

<details><summary>查看原文</summary>

* Fix Android 17 permission arguments and validate ADB frames
* chore: Update contributors links
* fix: authenticate condition queries
* fix: serialize mDNS resolves across discoveries
* fix: register install status before session commit
* fix: coordinate cancellable ADB launches
* fix: respect active ADB recovery and user stop
* Dev
* fix: distinguish manager absence from lookup failure
* chore: bump Shevery to 14.6.4 (versionCode 50)

## New Contributors
* @ying-zhang made their first contribution in https://github.com/HmnDev-Tech/shevery/pull/373
* @sflkdgjsdfgk made their first contribution in https://github.com/HmnDev-Tech/shevery/pull/372

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.6.4`

发布时间：2026-11-10（2 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.6.4)

## 特点

- **删除一个内存或事实，以及镜像的删除流**（#508，文档#509）
  - 所有者可以列出和删除其账本事实和提取的配置文件记忆：“GET”/“DELETE /v2/comp/user/{user_id}/facts”和“/memories”。
  - `GET /svc/v1/rows/deletions` 为每个已删除的行携带一个墓碑 `{kind, id, returned_at}`；任一导出机密都会打开它。 “记忆/变化”或“事实/变化”的镜像必须读取它并保留逻辑删除的 ID。
  - 删除的事实会在下一次重建扫描时留下配置文件（默认情况下每五分钟一次）。
  - **行为更改：** 分类帐不支持配置文件（空、仅瞬态事实或没有任何可写内容的回复）的重建现在会清除现有配置文件而不是保留它。分类帐不再支持的配置文件将在用户下次重建时清空。
  - 迁移“0084”：在新映像提供之前运行它。
- **在“/open”、“/events”和“/life-choices”上流式传输她的回复**（#506，文档#507）。选择在正文中使用 `"stream": true` 或 `Accept: text/event-stream`；否则 JSON 响应保持不变。两个新框架：“event”和“resolved”。
- **`一起旅行`人生选择**（#502，文档#503）。一旦关系达到第三级并且最近的转折变得温暖，她可以建议一起离开。接受后开始 48-72 小时的“一起旅行”背景；下降不需要任何成本。

## 修复

- **浪漫兼容性仅读取亲和力范围**（#500，文档#501）。 “memory_scope”不再决定“strip”和浪漫选择是否可能。 `eros_engine_core::scope::romance_complete` 删除了它的 `memory` 参数。

## 升级

- `docs/migration/v2-6-4-row-deletion.md`：迁移顺序、回滚、配置文件清除更改以及镜像必须执行的操作。
- `docs/migration/v2-6-4-travel-together.md`：为客户提供两种新类型。

图片：`ghcr.io/etherfunlab/eros-engine:2.6.4`

<details><summary>查看原文</summary>

## Features

- **Delete one memory or fact, and a deletion stream for mirrors** (#508, docs #509)
  - The owner can list and delete their ledger facts and extracted profile memories: `GET` / `DELETE /v2/comp/user/{user_id}/facts` and `/memories`.
  - `GET /svc/v1/rows/deletions` carries one tombstone `{kind, id, deleted_at}` per deleted row; either export secret opens it. Mirrors of `memories/changes` or `facts/changes` must read it and keep tombstoned ids.
  - A deleted fact leaves the profile on the next rebuild sweep (every five minutes by default).
  - **Behaviour change:** a rebuild whose ledger supports no profile (empty, only transient facts, or a reply with nothing writable) now clears an existing profile instead of leaving it. Profiles the ledger no longer supports are emptied on the user's next rebuild.
  - Migration `0084`: run it before the new image serves.
- **Stream her reply on `/open`, `/events` and `/life-choices`** (#506, docs #507). Opt in with `"stream": true` in the body or `Accept: text/event-stream`; the JSON response is unchanged otherwise. Two new frames: `event` and `resolved`.
- **`travel_together` life choice** (#502, docs #503). She can suggest going away together once bond is at tier 3 and recent turns are warm. Accepting starts a 48–72 hour `traveling_together` background; declining costs nothing.

## Fixes

- **Romance compatibility reads the affinity scope alone** (#500, docs #501). `memory_scope` no longer decides whether `strip` and the romantic choices are possible. `eros_engine_core::scope::romance_compatible` drops its `memory` parameter.

## Upgrading

- `docs/migrating/v2-6-4-row-deletion.md`: migration order, rollback, the profile-clearing change, and what mirrors must do.
- `docs/migrating/v2-6-4-travel-together.md`: two new kinds for clients.

Image: `ghcr.io/etherfunlab/eros-engine:2.6.4`

</details>

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-10（1 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [crimera/piko](https://github.com/crimera/piko) `✅ 正式版` `v3.11.1`

发布时间：2026-11-10（6 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.11.1)

## 3.11.1 (2026-11-10)

### 错误修复

* **Instagram：** 将更改版本代码补丁替换为“禁用 Play 商店更新” (#2278) (e513043)
* **Instagram：** 欺骗修补应用程序签名以匹配原始应用程序 (#2281) (47d8af4)
* **Instagram：** 删除“禁用分析”、“解锁员工选项”、“允许用户网络证书”、“禁用遥测”、“解锁 Plus 福利”补丁 (7f3ca61)

<details><summary>查看原文</summary>

## 3.11.1 (2026-11-10)

###  Bug Fixes

* **Instagram:** Replace Change version code patch with `Disable Play Store updates` (#2278) (e513043)
* **Instagram:** Spoof patched app signature to match original app (#2281) (47d8af4)
* **Instagram:** Remove `Disable analytics`, `Unlock employee options`, `Allow user network certificate`, `Disable telemetry`, `Unlock Plus benefits` patches (7f3ca61)

</details>

---

### [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) `✅ 正式版` `v1.9.1`

发布时间：2026-11-10（3 小时前）｜ [查看 Release](https://github.com/black-ant/Ant-Browser/releases/tag/v1.9.1)

测试自动打包中~~~请勿下载

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `9f425d6`

发布时间：2026-11-10（6 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/9f425d6aa9e400202fbd3d1251fb1d62eaabb7e0)

搬迁 2025 年 7 月 16 ~ 19 号区块到分册（README 余量不足 1 KB）

---

### [microsoft/PowerToys](https://github.com/microsoft/PowerToys) `🧪 测试版` `v0.103.3131`

发布时间：2026-11-10（3 小时前）｜ [查看 Release](https://github.com/microsoft/PowerToys/releases/tag/v0.103.3131)

# 开发预览版 v0.103.3131.0

此开发预览版添加了 JPEG 文件粘贴和更丰富的自适应卡，并自 v0.103.3099 起修复了 FancyZones、File Locksmith、Keyboard Manager 和 ZoomIt。

## 亮点

- **高级粘贴**：将剪贴板图像粘贴为 JPEG 文件，质量可调节，以平衡图像保真度和文件大小。
- **命令调色板**：扩展提供的自适应卡可以渲染本机进度条、徽章、Fluent 图标以及圆形或边框图块。
- **FancyZones**：11 区域优先网格现在使用其预期的预定义布局。
- **文件锁匠**：从文件资源管理器启动失败的问题得到了干净的处理。
- **键盘管理器**：同一快捷方式的全局和特定于应用程序的重新映射可以共存，而不会出现错误的重复警告。
- **键盘管理器**：从新编辑器加载支持的运行程序选项时，经典编辑器不再崩溃。
- **键盘管理器**：备份和恢复包括编辑器设置，激活打开的编辑器时会重新加载恢复的映射。
- **ZoomIt**：设置和退出在 PowerToys 推出的托盘菜单中再次可用。

## 高级粘贴

- 添加了**粘贴为 .jpg 文件**，具有可配置的 JPEG 质量、可自定义的快捷方式、快捷方式指南集成以及“粘贴为 jpg 文件”CLI 操作（@OrionFOTL 在 #50081 中）。

## 命令面板

- 在 #51209 中添加了对本机进度条、徽章、Fluent 图标和圆形或边框容器的自适应卡支持，包括就地更新。

## 花哨地带

- 修复了 11 区域优先网格布局回落到普通网格而不是使用其预定义布局的问题，由 @trevoedwards 在 #51844 中实现。

## 文件锁匠

- 处理了从文件资源管理器中干净地启动 File Locksmith 的失败，而不是像窗口已打开一样继续，@Agodoy31 的 #51857。

## 键盘管理器

- 允许对同一快捷方式进行全局和特定于应用程序的重新映射以共存，修复了从新加载运行程序选项时经典编辑器崩溃的问题

<details><summary>查看原文</summary>

# Dev preview v0.103.3131.0

This development preview adds JPEG file pasting and richer Adaptive Cards, with fixes for FancyZones, File Locksmith, Keyboard Manager and ZoomIt since v0.103.3099.

## Highlights

- **Advanced Paste**: Paste clipboard images as JPEG files with adjustable quality to balance image fidelity and file size.
- **Command Palette**: Extension-supplied Adaptive Cards can render native progress bars, badges, Fluent icons, and rounded or bordered tiles.
- **FancyZones**: The 11-zone Priority Grid now uses its intended predefined layout.
- **File Locksmith**: Failed launches from File Explorer are handled cleanly.
- **Keyboard Manager**: Global and app-specific remaps of the same shortcut can coexist without false duplicate warnings.
- **Keyboard Manager**: The classic editor no longer crashes when loading supported run-program options from the new editor.
- **Keyboard Manager**: Backup and restore includes editor settings, with restored mappings reloaded when an open editor is activated.
- **ZoomIt**: Settings and Exit are available again in the PowerToys-launched tray menu.

## Advanced Paste

- Added **Paste as .jpg file** with configurable JPEG quality, a customizable shortcut, Shortcut Guide integration, and the `paste-as-jpg-file` CLI action, in #50081 by @OrionFOTL.

## Command Palette

- Added Adaptive Cards support for native progress bars, badges, Fluent icons, and rounded or bordered containers, including in-place updates, in #51209.

## FancyZones

- Fixed the 11-zone Priority Grid layout falling back to a plain grid instead of using its predefined layout, in #51844 by @trevoedwards.

## File Locksmith

- Handled failures to launch File Locksmith from File Explorer cleanly instead of continuing as though the window had opened, in #51857 by @Agodoy31.

## Keyboard Manager

- Allowed global and app-specific remaps of the same shortcut to coexist, fixed classic-editor crashes when loading run-program options from the ne

</details>

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `5772c0c`

发布时间：2026-11-10（34 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/5772c0c2dd66609da202edbf57feffb240f6da27)

*（原文，翻译暂不可用）*

chore(deps): bump mkdocs-material from 9.8.0 to 9.8.1 in the routine-updates group (#436)

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `e6773f9`

发布时间：2026-11-10（7 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/e6773f9b4f3d1dce1c2c5ae1a7e701ebf18c4e7d)

*（原文，翻译暂不可用）*

20261110

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `14708ea`

发布时间：2026-11-10（38 分钟前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/14708ea97383445d4d53fbd966a06482a92e8d9c)

*（原文，翻译暂不可用）*

Update 2026/11/10

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.10.1-release`

发布时间：2026-11-10（6 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.10.1-release)

*（无更新说明）*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.10-8622.fd7461b`

发布时间：2026-11-10（4 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.10-8622.fd7461b)

源提交：fd7461bbf126718da864429fe64ee3a065df2d5f

<details><summary>查看原文</summary>

Source commit: fd7461bbf126718da864429fe64ee3a065df2d5f

</details>

---

### [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) `✅ 正式版` `26.11.11-1`

发布时间：2026-11-10（2 小时前）｜ [查看 Release](https://github.com/Openwrt-Passwall/openwrt-passwall/releases/tag/26.11.11-1)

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
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-10 | 34 分钟前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-10 | 38 分钟前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-10 | 1 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.4` | 正式版 | 2026-11-10 | 2 小时前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 2 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 3 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3131` | 测试版 | 2026-11-10 | 3 小时前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.1` | 正式版 | 2026-11-10 | 3 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.10-8622.fd7461b` | 正式版 | 2026-11-10 | 4 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.9.0` | 正式版 | 2026-11-10 | 5 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 6 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 6 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-10 | 6 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-10 | 7 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.0-released` | 正式版 | 2026-11-10 | 7 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-10 | 7 小时前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 8 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 8 小时前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 8 小时前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 10 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-10 | 10 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 11 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-10 | 13 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 13 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.1.3` | 正式版 | 2026-11-10 | 14 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 15 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-10 | 19 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.3.1` | 正式版 | 2026-11-09 | 20 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611092234` | 正式版 | 2026-11-09 | 20 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-09_22-34` | 正式版 | 2026-11-09 | 20 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.8.2` | 正式版 | 2026-11-09 | 23 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 23 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.11` | 正式版 | 2026-11-09 | 1 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.1` | 正式版 | 2026-11-09 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.6.0` | 正式版 | 2026-11-09 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 1 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-09 | 1 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.20` | 正式版 | 2026-11-09 | 1 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-979e175` | 测试版 | 2026-11-08 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-08 | 2 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.326` | 正式版 | 2026-11-08 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-08 | 2 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 2 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2-alpha.1` | 测试版 | 2026-11-08 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-08 | 2 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 2 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-08 | 2 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `16-1.16` | 正式版 | 2026-11-08 | 2 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 2 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 2 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.16` | 正式版 | 2026-11-07 | 3 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.3` | 测试版 | 2026-11-07 | 3 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 3 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 3 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `74-12.41.0-prod.01` | 正式版 | 2026-11-07 | 3 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v42` | 正式版 | 2026-11-07 | 3 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 3 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8-pre1` | 测试版 | 2026-11-06 | 4 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 4 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-06 | 4 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 4 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 4 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0` | 正式版 | 2026-11-06 | 4 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.1` | 测试版 | 2026-11-06 | 4 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.8` | 正式版 | 2026-11-05 | 5 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 5 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 5 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 6 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 6 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 6 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 7 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 7 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 7 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-03 | 7 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 7 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 7 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 7 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 7 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 7 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 8 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 8 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 8 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 9 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 9 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 9 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 9 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 9 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 9 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 10 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 10 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 10 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 11 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 11 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 12 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 14 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 14 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 14 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 15 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 15 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 15 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 16 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 16 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 17 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 17 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 19 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 20 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 21 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 23 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 25 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 26 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 26 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 27 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 28 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.8-release` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 1 个月前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20260914-1520` | 正式版 | 2026-09-14 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-09-14 | 1 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 1 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 2 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 2 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 2 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 2 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-08-03 | 3 个月前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 3 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 4 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 7 个月前 |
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