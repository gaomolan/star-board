# ⭐ Star 动态看板

> 生成时间：2026-11-23 22:21:47 UTC ｜ 共 224 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（17）

### [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) `📝 提交` `84cd3a6`

发布时间：2026-11-23（2 小时前）｜ [查看提交](https://github.com/gvkhosla/open-cli/commit/84cd3a628bd1ad202ee241b9b64a231d1a04bfb2)

*（原文，翻译暂不可用）*

Patch Next.js and vulnerable dependencies; remove unused shadcn CLI

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.480`

发布时间：2026-11-23（11 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.480)

## 路由器更新

- 修复编辑或刷新无流量信息（`subscription-userinfo`）的订阅时残留旧已用流量与到期时间的问题（#979）。
- 修复域名过滤名单解析器处理带尾部正则修饰符（如 `header=` / `ipaddress=`）规则及单条 Go RE2 不兼容正则时整份名单编译失败的问题，并清理报错中的 ANSI 转义码。
- 修复规则路由查询在域名过滤名单尚未下载或新增名单未就绪时直接报错的问题：未就绪的过滤名单不计入推算，按原路由规则正常查询。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `12381b9c`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `005bd78`

发布时间：2026-11-23（7 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/005bd78650bd3a6b20cac2b584aca6ab3b7f38e1)

同步引擎

---

### [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) `✅ 正式版` `21-1.21`

发布时间：2026-11-23（8 小时前）｜ [查看 Release](https://github.com/comewhy/com.comewhy.gtext/releases/tag/21-1.21)

更新日志
改善部分应用中稍后加载页面的文字替换，补齐专用控件入口。
修复部分富文本替换后粗体、颜色等样式丢失的问题。
完善链接、内联内容和段落保护，降低文字替换破坏排版与点击范围的风险。

---

### [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) `✅ 正式版` `25-0.4`

发布时间：2026-11-23（10 小时前）｜ [查看 Release](https://github.com/zhongjitianqianguai/ScopeView-releases/releases/tag/25-0.4)

# 域见 ScopeView 0.4

域见让你按应用查看 LSPosed 作用域、找到声明支持它的模块，并在同一处检查和安装更新。

**本次更新**

- 在「作用域 → 仓库」点开一个应用，现在能同时看到仓库声明和已安装 APK 推荐它的模块。两边都命中只算一次，详情标明来源；设备上实际启用的模块单独标记。默认隐藏零候选应用，可在排序面板恢复显示。
- 在模块更新页手动下拉，本地扫描与仓库读取可以同时进行。已核实的单项更新会陆续显示，可以直接点开，其余模块继续检查。自动检查优先核对已安装模块，短时间重开可沿用近期结果。
- 本地作用域搜索优先显示应用名或包名直接命中的结果。设置中可清理已导出的诊断日志。
- 单项更新遇到模块更换包名时，可以查看新旧包信息并选择更换安装。操作前会提示卸载旧包及其本地数据的影响，须手动确认。

感谢域见交流群群友的反馈与建议。

你的 Star  是我持续更新的最大动力。

<details><summary>查看原文</summary>

## English

ScopeView shows your LSPosed scopes by app, helps you find modules that declare support for an app, and lets you check and install updates in one place.

**What’s new**

- Open an app under Scopes → Repo to see both repository declarations and recommendations from installed APKs. Each module appears once with its sources. A separate indicator shows whether it is enabled for that app on your device. Apps with no matches are hidden by default and can be shown from Sort.
- Pull down on the updates page to run a full check. The local scan and repository request can run together. Open an individual update as soon as it is confirmed while the rest are still being checked. Automatic checks focus on installed modules and can reuse recent results when you reopen ScopeView.
- Local scope search puts direct app-name and package-name matches first. You can also clear exported diagnostic logs in Settings.
- If a module changes its package name, an individual update can offer to replace the old package. ScopeView shows both packages and asks for confirmation before removing the old app and its local data.

Thanks to the ScopeView community for your feedback and suggestions.

Your Star  is my biggest motivation to keep updating ScopeView.

## Русский

В ScopeView можно посмотреть области действия LSPosed для каждого приложения, найти подходящие модули, проверить и установить обновления.

**Что нового**

- Откройте приложение в разделе «Области → Каталог». Теперь здесь видны как сведения из каталога, так и рекомендации из установленных APK. Каждый модуль отображается один раз с указанием источников. Отдельная отметка показывает, включён ли он для этого приложения на устройстве. Приложения без совпадений по умолчанию скрыты; их можно вернуть в меню сортировки.
- Потяните список обновлений вниз для полной проверки. Сканирование устройства и запрос к каталогу могут выполняться одновременно. Подтверждённое обновление можно открыть, пока проверяются остальные модули. Автомат

</details>

---

### [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) `📝 提交` `1f5c564`

发布时间：2026-11-23（6 小时前）｜ [查看提交](https://github.com/jhihhe/Doula-Douyin-LSPosed/commit/1f5c5649eb0c1bc7ea36d53582a6dfdbb7c4c4bf)

*（原文，翻译暂不可用）*

Record Shanghai publication date for Doula 1.1.6

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.15.0`

发布时间：2026-11-23（11 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.15.0)

### 安全

- 更改 MCP 服务器的 URL 不再携带其存储的不记名令牌、标头值或从未登录到新地址的 OAuth 客户端。之前，保存后的连接检查将旧令牌发送到新 URL。
-“RAKAZO_NAV_LINKS”还拒绝以其他字母大小写或百分比编码编写的应用程序自己的路由的链接，例如“/API/me”，以匹配捆绑代理路由它们的方式。
- 密码管理器不再填写或保存保管库的登录字段。
- 当 Web 服务器的构建 id 不是普通时间戳时，它会拒绝启动，因此格式错误的 id 无法触及资产存档之外的文件。

### 添加

- 将 Word (.docx) 和 PowerPoint (.pptx) 文件附加到聊天中，机器人可以将它们返还。启用宏和旧版 Office 格式仍被拒绝。
- 例程的所有者可以打开**使用我的计算机**，以便安排运行、立即运行和@提及使用桌面应用程序中配对的计算机，并获得与聊天中相同的批准。更改例程的提示、所有者或机器人或配对的计算机会将其关闭。
- 私有安装上的 Webhook：设置“INGRESS_PROVIDER”（带有“INGRESS_PUBLIC_URL”或“tailscale”的“manual”）以在登录时仅在单独的公共地址发布入站 Webhook 路由，应用程序和 API 保持私有（Webhooks）。
- API 容器内的操作员管理命令：“admin.js bot webhook-key <bot-id>”发出机器人的 webhook 密钥，预览优先命令在给出“--confirm”（自托管）后删除帐户、取消订阅和退款发票。
- 由于用户必须修复的原因（例如他们自己的模型连接或配额），计划例程的运行连续失败五次，该例程会自行暂停，机器人会在例程的聊天中说明原因。
- 机器人可以查看他们获取或读取的图像，保存您在未经询问的情况下顺便提到的持久事实，从自定义连接中查看和选择模型，并根据请求更改更多聊天首选项，例如作曲家的模型选择器和回复流。
- 当机器人问问题时

<details><summary>查看原文</summary>

### Security

- Changing an MCP server's URL no longer carries its stored bearer token, header values or an OAuth client that never signed in to the new address. Before, the connection check after saving sent the old token to the new URL.
- `RAKAZO_NAV_LINKS` also rejects links to the app's own routes written in other letter cases or percent-encoded, such as `/API/me`, matching how the bundled proxy routes them.
- Password managers no longer fill or save in the vault's login fields.
- The web server refuses to start when its build id is not a plain timestamp, so a malformed id cannot touch files outside the asset archive.

### Added

- Attach Word (.docx) and PowerPoint (.pptx) files to a chat, and bots can hand them back. Macro-enabled and legacy Office formats are still refused.
- A routine's owner can switch on **Use my computer** so scheduled runs, Run now and @mentions use the computer paired in the desktop app, with the same approvals as in chat. Changing the routine's prompt, owner or bot, or the paired computers, turns it off.
- Webhooks on private installs: set `INGRESS_PROVIDER` (`manual` with `INGRESS_PUBLIC_URL`, or `tailscale`) to publish only the inbound webhook routes at a separate public address while sign-in, the app and the API stay private (webhooks).
- Operator admin commands inside the API container: `admin.js bot webhook-key <bot-id>` issues a bot's webhook key, and preview-first commands delete accounts, cancel subscriptions and refund invoices once given `--confirm` (self-hosting).
- A scheduled routine whose runs fail five times in a row for a reason the user must fix, such as their own model connection or quota, pauses itself and the bot says why in the routine's chat.
- Bots can see images they fetch or read, save lasting facts you mention in passing without being asked, see and pick models from custom connections, and change more chat preferences on request, such as the composer's model picker and reply streaming.
- When a bot asks a ques

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.8.1`

发布时间：2026-11-23（10 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.8.1)

## 特点

- **十四个共同行动**（#556，#558）
  - `toilet_together`、`smoke_together`、`fall_asleep_together`、`sex_together`、`walk_together`、`smoke_weed_together`、`jog_together`、`yoga_together`、`stargaze_together`、`ride_horse_together`、`streak_together`、 “一起喝酒”、“一起温泉”、“一起战斗”。每个行为都像“一起桑拿”：法官决定，接受放置匹配的事件类型（约会期间没有）并显示图片，拒绝则放弃化学反应。
  - 在法官面前排除：“sex_together”和“streak_together”对于不适合浪漫的情侣，“toilet_together”对于机器角色，“fight_together”当角色的“setting”不是“fantasy”时（拒绝不会掉落任何东西）。
  - “smoke_together”、“smoke_weed_together”和“drink_together”算作“给予”一根香烟、药草或饮料。
- **来自用户的提议、挑战和赌注** (#556, #558)
  - “提议”、“挑战”、“打赌”：由法官决定，拒绝不会造成任何损失。接受的“一起做爱”或“求婚”解决了她自己的同类要求。
- **两个主要秘密** (#561)
  - 在该功能自己的标头中，接受“SUPER_SECRET”代替每个功能秘密，并自行打开每个秘密门控功能。 `ADMIN_SECRET` 对除用户擦除之外的所有内容执行相同的操作。
  - 调用者秘密门仍然由“CALLER_SECRET”控制；一旦打开，主密钥就会通过它。 “ADMIN_SECRET”等于“SUPER_SECRET”或“USER_ERASE_SECRET”会拒绝启动。

## 修复

- **在保留聊天记录的同时擦除保持**（#562，关闭#555）
  - “engine.user_erasures”中的用户消失了：引擎不会为他们写入任何事实、配置文件、内存、见解或关系扫描，不会创建关联行，并且梦想回填不会读取其保留的历史记录。他们仍然发送的轮次会得到应答，并且不会进行提取或嵌入调用。
  - 擦除首先提交其逻辑删除，然后锁定用户的会话行并删除。擦除是永久性的；重新接纳

<details><summary>查看原文</summary>

## Features

- **Fourteen together actions** (#556, #558)
  - `toilet_together`, `smoke_together`, `fall_asleep_together`, `sex_together`, `walk_together`, `smoke_weed_together`, `jog_together`, `yoga_together`, `stargaze_together`, `ride_horse_together`, `streak_together`, `drink_together`, `hot_spring_together`, `fight_together`. Each behaves as `sauna_together`: the judge decides, an accept places the matching event kind (none during a date) and shows a picture, a refusal drops chemistry.
  - Ruled out before the judge: `sex_together` and `streak_together` for a pair that is not romance-compatible, `toilet_together` for a machine persona, `fight_together` when the persona's `setting` is not `fantasy` (that refusal drops nothing).
  - `smoke_together`, `smoke_weed_together` and `drink_together` count as a `give` of one cigarette, herb or drink.
- **A proposal, a challenge and a bet from the user** (#556, #558)
  - `propose`, `challenge`, `bet`: the judge decides, and a refusal drops nothing. An accepted `sex_together` or `propose` settles her own ask of the same kind.
- **Two master secrets** (#561)
  - `SUPER_SECRET` is accepted in place of every feature secret, in that feature's own header, and turns every secret-gated feature on by itself. `ADMIN_SECRET` does the same for everything except user erase.
  - The caller-secret gate stays governed by `CALLER_SECRET`; once it is on, a master key passes it. `ADMIN_SECRET` equal to `SUPER_SECRET` or `USER_ERASE_SECRET` refuses boot.

## Fixes

- **An erase holds while chat history is kept** (#562, closes #555)
  - A user in `engine.user_erasures` is gone: the engine writes no fact, profile, memory, insight or relationship scan for them, creates no affinity row, and the dreaming backfill leaves their kept history unread. A turn they still send is answered and makes no extraction or embedding call.
  - The erase commits its tombstone first, then locks the user's session rows and deletes. The erasure is permanent; readmit

</details>

---

### [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) `📝 提交` `0999cbf`

发布时间：2026-11-23（6 小时前）｜ [查看提交](https://github.com/freestylefly/awesome-gpt-image-2/commit/0999cbfa1f860086db384602ee5ee5485671cb58)

*（原文，翻译暂不可用）*

Merge pull request #33 from freestylefly/codex/add-gpt-image-2-cases-545-550

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.5`

发布时间：2026-11-23（4 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.5)

## 2.0.0 — 桌面版本 5

Build 5 无需重新启动服务即可启动新安装的市场插件，将 Wormhole 添加到捆绑的插件市场，并简化 WeType 共享空间配对。历史搜索逐步加载结果并在完整内容视图中突出显示匹配项。带有链接的操作结果现在显示设备上生成的二维码。设置和设备管理包括重新启动操作，更新说明是本地化和累积的。在 macOS 上，后台服务现在处理剪贴板集成、快速面板、配对通知以及更新下载和验证。在 Windows 上，安装程序使用本机标题栏。设置后主窗口围绕其中心展开。此版本还完善了插件市场布局，简化了快速面板中的状态消息，在设置中为快捷方式和快速面板提供了不同的图标，并修复了设备管理中的退出导航。所有配对的设备必须使用 v2。

**来源**：https://github.com/UniClipboard/UniClipboard/commit/a9aeb282ee933f26521e3779a2e36a786cd99403

**变更日志文件**：英文和中文注释

## 售前警告

这是用于测试的 alpha 版本。

所有配对的设备必须使用 v2。在启动 v2 之前退出 v1。使用“unic migrate”显式导入 v1 历史记录。

Windows 软件包未签名（没有生产 Authenticode 签名）。安装前验证附件校验和。

## 应用程序安装

## CLI 下载

独立 CLI：`cli/v2.0.0-build.4`。 Desktop 已经包含了自己的私有 CLI 和服务。

这些下载的是npm平台包。通过 npm 安装以使用启动器。

````嘘
npm install -g @uniclipboard/cli@2.0.0-build.4
````

|平台|建筑|下载 |
| --- | --- | --- |
| macOS | x86_64 | x86_64 uniclipboard-cli-darwin-x64-2.0.0-build.4.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.4.tgz | uniclipboard-cli-darwin-arm64-2.0.0-build.4.tgz
| Linux | x86_64 | x86_64 uniclipboard-cli-linux-x64-2.0.0-build.4.tgz | uniclipboard-cli-linux-x64-2.0.0-build.4.tgz
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2

<details><summary>查看原文</summary>

## 2.0.0 — Desktop build 5

Build 5 starts newly installed marketplace plugins without restarting the service, adds Wormhole to the bundled plugin marketplace, and simplifies WeType shared-space pairing. History search loads results progressively and highlights matches in the full content view. Action results with a link now show a QR code generated on the device. Settings and device management include restart actions, and update notes are localized and cumulative. On macOS, the background service now handles clipboard integration, the Quick Panel, pairing notifications, and update downloads and verification. On Windows, setup uses the native title bar. The main window expands around its center after setup. This build also refines the plugin marketplace layout, simplifies status messages in the Quick Panel, gives Shortcuts and Quick Panel distinct icons in Settings, and fixes Escape navigation in device management. All paired devices must use v2.

**Source**: https://github.com/UniClipboard/UniClipboard/commit/a9aeb282ee933f26521e3779a2e36a786cd99403

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## CLI Downloads

Standalone CLI: `cli/v2.0.0-build.4`. Desktop already includes its own private CLI and service.

These downloads are npm platform packages. Install through npm to use the launcher.

```sh
npm install -g @uniclipboard/cli@2.0.0-build.4
```

| Platform | Architecture | Download |
| --- | --- | --- |
| macOS | x86_64 | uniclipboard-cli-darwin-x64-2.0.0-build.4.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.4.tgz |
| Linux | x86_64 | uniclipboard-cli-linux-x64-2.0.0-build.4.tgz |
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2

</details>

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `71dca29`

发布时间：2026-11-23（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/71dca294f0dc2af27af02af6c8d6f1fa9d3f3436)

*（原文，翻译暂不可用）*

收录 pt-tools、Keepbay（程序员版面），HSKWin、OpenFMV（主版面）

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `52472ac`

发布时间：2026-11-23（46 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/52472ac0cc0c50a1b328985970785d5632f8223c)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `cc7f6e6`

发布时间：2026-11-23（8 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/cc7f6e6651994cd50681adc21722c352fa371cfc)

*（原文，翻译暂不可用）*

20261123

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.23.5-release`

发布时间：2026-11-23（9 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.23.5-release)

*（无更新说明）*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.23-8736.g0bff31a`

发布时间：2026-11-23（38 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.23-8736.g0bff31a)

源提交：0bff31a319fe96354a0c6fff591bf4357d3f3ccd

<details><summary>查看原文</summary>

Source commit: 0bff31a319fe96354a0c6fff591bf4357d3f3ccd

</details>

---

### [chen08209/FlClash](https://github.com/chen08209/FlClash) `🧪 测试版` `v0.9.5-rs.1`

发布时间：2026-11-23（12 小时前）｜ [查看 Release](https://github.com/chen08209/FlClash/releases/tag/v0.9.5-rs.1)

### 特点
- **一致** 当普通 DNS 服务器应答时，Android 应用程序不再在启动后大约一秒崩溃
- **一致** AnyTLS 下载占用更少的 CPU
- **核心** 无需配置文件即可启动：所有流量均直接传输，HTTPS 解密、模块和捕获仍然有效
- **更新** 检查并安装 rs 测试版本的更新
- **代理** 支持智能代理组，它为每个站点选择一个节点，并在失败时切换到下一个节点，并且配置编辑器为它们提供了自己的选项
- **请求** 连接的时间线显示列表中的哪个规则路由它，设置它的每个步骤发生时的 DNS 查找和握手时间，给出其地址的 DNS 查找，以及为什么它结束或为什么它的拨号失败； DNS 查询的详细信息列出了使用它的连接，应用程序发送的 DNS 查询将应用程序显示为其发起者，并且桌面核心重新启动后打开的连接不再从请求页面中丢失
- **请求** 捕获的 HTTP 请求显示每个请求的规则和链、回答或重写它们的内容以及进行每个更改的模块、它们的状态及其原因短语、起作用的标头重写行以及每个主体的大小和类型； HTTP 段仅在解密和捕获打开时显示，并且 HTTP 捕获移至请求菜单中
- **dns** 打开“附加系统 DNS”后，替换名称服务器的模块将不再删除系统解析器。
- **mitm** 重写 gRPC 响应的 MITM 脚本保留 grpc-status，要求全标头模式运行的脚本，脚本的最大大小可以超出主体的限制，脚本的 $notification.post 在应用程序中显示为横幅，在确认后打开其链接。
- **mitm** MITM 模块由核心读取、合并和获取：模块页面显示核心读取时的每一行，包括 SCRIPT 规则和规则以及 dns 脚本，列出每个模块的远程文件并再次获取它们，说明有多少路由规则要求扩展 ma

<details><summary>查看原文</summary>

### Features
- **concord** The Android app no longer crashes about a second after start when a plain DNS server answers
- **concord** AnyTLS downloads take less CPU
- **core** Start without a profile: all traffic goes direct, with HTTPS decryption, modules and capture still working
- **update** Check for and install updates from the rs test releases
- **proxies** Support smart proxy groups, which pick a node per site and switch to the next one when it fails, and the config editor offers them with their own options
- **requests** A connection's timeline shows which rule in the list routed it, when each step of setting it up happened with the DNS lookup and handshake times, the DNS lookups that gave its address, and why it ended or why its dial failed; a DNS query's details list the connections that used it, DNS queries that apps send show App as their initiator, and connections opened after the desktop core restarts no longer go missing from the requests page
- **requests** Captured HTTP requests show the rule and chain each took, what answered or rewrote them and which module made each change, their status with its reason phrase, the header rewrite lines that acted, and each body's size and type; the HTTP segment shows only while decryption and capture are on, and HTTP capture moves into the requests menu
- **dns** With "Append system DNS" on, a module that replaces the nameservers no longer drops the system resolver.
- **mitm** MITM scripts that rewrite gRPC responses keep grpc-status, scripts that ask for full-header-mode run, a script's max-size can exceed one body's limit, and a script's $notification.post shows as a banner in the app while it is in front, opening its link after a confirmation.
- **mitm** MITM modules are read, merged and fetched by the core: the module page shows each line as the core reads it, SCRIPT rules and rule and dns scripts included, lists each module's remote files and fetches them again, says how many routing rules ask for extended ma

</details>

---

### [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) `✅ 正式版` `26.11.23-1`

发布时间：2026-11-23（7 小时前）｜ [查看 Release](https://github.com/Openwrt-Passwall/openwrt-passwall/releases/tag/26.11.23-1)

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
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.23-8736.g0bff31a` | 正式版 | 2026-11-23 | 38 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-23 | 46 分钟前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-23 | 4 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.5` | 测试版 | 2026-11-23 | 4 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-23 | 6 小时前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 6 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-23 | 7 小时前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 7 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-23 | 8 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `21-1.21` | 正式版 | 2026-11-23 | 8 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.23.5-release` | 正式版 | 2026-11-23 | 9 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.1` | 正式版 | 2026-11-23 | 10 小时前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 10 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.480` | 正式版 | 2026-11-23 | 11 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.15.0` | 正式版 | 2026-11-23 | 11 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-rs.1` | 测试版 | 2026-11-23 | 12 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-23 | 13 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-6ffc6a3` | 正式版 | 2026-11-23 | 13 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.16` | 正式版 | 2026-11-23 | 13 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-23 | 13 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.1` | 测试版 | 2026-11-23 | 14 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 14 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 14 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-23 | 15 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-23_06-13` | 正式版 | 2026-11-23 | 16 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.10` | 正式版 | 2026-11-23 | 17 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v54` | 正式版 | 2026-11-23 | 18 小时前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 18 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-23 | 19 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-23 | 22 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-22 | 23 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611222234` | 正式版 | 2026-11-22 | 23 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.1` | 正式版 | 2026-11-22 | 1 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-22 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.0` | 正式版 | 2026-11-22 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 1 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `78-12.45.1-prod.01` | 正式版 | 2026-11-22 | 1 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.21` | 正式版 | 2026-11-22 | 1 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-22 | 1 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 2 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.30` | 正式版 | 2026-11-21 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 2 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 2 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 3 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.3` | 正式版 | 2026-11-20 | 3 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 3 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-20 | 3 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 3 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 3 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 3 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 4 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 4 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 4 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 4 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 4 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 4 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-19 | 4 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 5 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.4` | 正式版 | 2026-11-18 | 5 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 5 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 5 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 5 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 6 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 6 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 6 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 6 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 7 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 7 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 8 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 8 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 8 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 8 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 8 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 8 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 9 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 9 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 10 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 10 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 10 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 10 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 10 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 11 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 11 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 11 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 11 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 12 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 12 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 12 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 12 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 13 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 13 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 13 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 13 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 14 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 14 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 15 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 15 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 15 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 15 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 15 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 16 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 17 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 17 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 19 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 20 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 20 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 20 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 20 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 20 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 21 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 21 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 22 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 22 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 22 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 24 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 25 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 27 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 28 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 1 个月前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 1 个月前 |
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
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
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
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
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