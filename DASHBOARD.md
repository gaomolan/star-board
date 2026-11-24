# ⭐ Star 动态看板

> 生成时间：2026-11-24 18:31:26 UTC ｜ 共 224 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（21）

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-11-24（3 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：6a99fde51fc8之前
提交：6a99fde51fc850f3f835809e3f628a03eeeeab95c

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-6a99fde51fc8
Commit: 6a99fde51fc850f3f835809e3f628a03eeeab95c

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.483`

发布时间：2026-11-24（57 分钟前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.483)

## 路由器更新

- 修复全新安装或恢复出厂设置时默认节点组（「所有-自动」「所有-手动」）误生成空静态组的问题，并在升级后自动修复已受影响的默认组；同时为默认明文直连 DNS 下的动态 ECH 节点新增内置加密 DoH 自动兜底（覆盖 `sing-box`、`mihomo`、节点测速探针及客户端共享配置），并补齐动态 ECH 订阅的节点 DNS 自动识别与保存链路（#992）。
- 修复修改或关闭自动更新计划时调度状态未重置的问题，并增强更新镜像缓存校验与异常隔离（#993）。
- 修复切换至 Mihomo 内核时 `dnsmasq` DNS 转发未对齐及双内核切换后 FakeIP 池残留干扰问题（#996）。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `825dc1aa`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `f9b3836`

发布时间：2026-11-24（4 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/f9b383683ae9594534e6f3bb7c7352aa5fcff651)

*（原文，翻译暂不可用）*

Refine Perplexity, PlayStation2, PlayStation3, Google, and Macau icons

---

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.22`

发布时间：2026-11-24（9 小时前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.22)

*（原文，翻译暂不可用）*

本版将全仓 SDK 基线推进到 `@deepseek-ai/dsh@0.2.3-alpha.2` 并完成对应插件适配，同时带来任务看板执行内容快照与已结卡片编辑（#2080）、插件管理器按精确版本号忽略更新（#2078）、Mermaid 错误图泄漏抑制（#2084）与远程界面构建外置修复（#2082）。四个卫星仓（皮肤中心、宠物、社区插件索引、预设中心）与主仓统一发布 `0.4.22`。

> **卫星仓与主仓同版本发布**：`@linxin666/dsh-client-ui-skin-center`、`@linxin666/dsh-pet`、`@linxin666/dsh-client-ui-community-plugins` 与 `@linxin666/dsh-client-ui-preset-center` 均已发布 `0.4.22`，聚合包对它们的依赖范围同步更新至 `^0.4.22`。皮肤中心包含 `hooks.mjs` 绝对 URL 解析修复（`dsh-skins#109`）及市场内的 `remiel-starlit` 0.1.3（恢复系统降低透明度适配并清理失效选择器，`dsh-skins#110`）；社区插件索引新增 `dsh-session-color`、`dsh-sixlayer-memory`、`dsh-connectors`、`dsh-t3-inbox` 四个社区插件（索引增至 151 条）并补充投稿准入校验；宠物与预设中心为纯版本对齐。

> **兼容性与升级前提**：本版将全部工作区包的 `dsh.engines.dsh` 与 `@deepseek-ai/dsh` peer 下限由 `>=0.2.2-rc.3` 抬升至 `>=0.2.3-alpha.2`，宿主包 `engines.node` 抬升至 `^24.22.3 || >=26.13.1`。`dsh-plugin-manager` 会在自动更新前执行与官方启动门禁一致的 semver 校验，低于 `0.2.3-alpha.2` 的宿主将被拦截（`host-too-low`），请先升级 `@deepseek-ai/dsh` 宿主版本再执行插件更新。已处于 `0.2.3-alpha.2` 的用户从 `0.4.21` 升级无需数据迁移：npm 包名、聚合行 id（`web-ui-*`）、设置 section id、`/api/*` 路径、请求头与既有本地持久化键全部保持不变；已随上游移除的 `ui-settings-plugins` 裸覆盖行从 `cordis.patch.yml` 清理，避免启动告警。直接执行 `dsh web` 不运行任何迁移器（旧名 `@linxin666/dsh-web-ui-all` 到 `@linxin666/dsh-web-all` 的迁移只在 `plugin-manager` 更新任务中执行；若旧 profile 绕过更新任务，请手动把 profile 中 `@linxin666/dsh-web-ui-all` 替换为 `@linxin666/dsh-web-all` 或重装 `@linxin666/dsh-web-all`）。

> **退回旧版时的注意事项**：`dsh-task-board` 在执行记录新增的 `promptSnapshot` / `titleSnapshot` 为可选字段，`0.4.21` 的账本解析器可容错读取；`dsh-plugin-manager` 新增的浏览器 `localStorage` 键 `dsh.plugin-manager.ignored-updates.v1` 在旧版本中会被自然忽略，退回 `0.4.21` 无需清理本地数据。仍需停留在 `0.2.2-rc.x` 宿主的环境中请保持安装 `0.4.21`。

### 新功能与架构调整

- [sdk] 全仓对齐 `@deepseek-ai/dsh@0.2.3-alpha.2`（`dsh.engines.dsh >= 0.2.3-alpha.2`、Node `^24.22.3 || >=26.13.1`、`@deepseek-ai/cordis ~4.2.0-alpha.1`、`@deepseek-ai/schemastery ~3.20.0-alpha.1`），并补齐 `@deepseek-ai/dsh-launch-environment` 宿主 peer 依赖
- [shared] 客户端打包预设接入官方 `DocumentStyles` 的 `meta().stylesheets` 生命周期，停止在模块 `factory` 内直接向 `document.head` 注入 `<style>` 标签
- [task-bo

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.30`

发布时间：2026-11-24（5 分钟前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.30)

预构建的无可挑剔的引擎二进制文件（engine-v0.1.30）。启动器、npm shim 和完美安装会在第一次运行时下载它们。文档：https://impeccable.style

<details><summary>查看原文</summary>

Prebuilt impeccable engine binaries (engine-v0.1.30). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

</details>

---

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v58`

发布时间：2026-11-24（7 小时前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v58)

# WorkBuddy Daily v58

脚本版本：`v3.55`（业务逻辑未变更）

## 文档修订

- 统一中文主 README 与英、繁中、日、韩、葡六语文档的国际版任务口径。
- 国际版等级任务默认只读核对；只有 `--experimental-intl-tasks` 才会尝试执行 `first_chat / skill_installed / expert_summoned / template_used`。
- 明确事件被服务端接收不等于任务完成或积分结算。
- 修正旧文档中“默认执行国际版等级任务”的误导性表述。

## 验证

- `233` 项测试通过，含 `100` 个子测试
- Python 编译检查通过
- 10 个 Markdown 文件相对链接检查通过
- 已扫描六语文档，旧的默认执行口径无残留

## 升级

脚本与 v57 相同，可继续使用 v57 的脚本文件；完整包包含本次文档修订。

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `bae95ec`

发布时间：2026-11-24（29 分钟前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/bae95ecb87c48f8856b49f6cc05826a8a1c5f4b4)

同步引擎

---

### [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) `✅ 正式版` `23-1.23`

发布时间：2026-11-24（6 小时前）｜ [查看 Release](https://github.com/comewhy/com.comewhy.gtext/releases/tag/23-1.23)

更新日志
- 捕获组中的 {random}、`{time:ss}`、`$2`、中文和 emoji 现在按字面插入，只有替换模板本身的动态变量会求值。
- 支持网页焦点、焦点内部、勾选、不确定、启用和禁用六种状态定位。
- 状态变化后重新核验目标，离开范围或目标不再唯一时恢复原文。
- 修复开放 Shadow DOM 伪元素及自定义属性更新后的旧文字残留。
- 无法可靠监测网页状态时，仅跳过相关规则并显示原因。
- 状态变化只重验对应规则，替换模板改为预编译，减少无关扫描和重复解析。
- 修复零应用时无法进入全局规则，以及暂停状态提示不刷新的问题。
- 暂停或恢复只刷新首页概览，不再重建应用列表和图标。
- 发布验收检查必需附图、固定宿主页面和至少 15 秒观察。
- 验收结果使用运行时间、构建、设备和运行 ID 隔离，旧证据不能混入新运行。
- 配置与备份继续使用 schema 3。

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.16.0`

发布时间：2026-11-24（2 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.16.0)

### 安全

- 浏览器从部署不信任的页面发送的登录 API 请求现在会被拒绝。以前，同级子域上的页面可以使登录用户的浏览器调用 API。网络、桌面和移动应用程序不受影响。
- 生产服务器不再信任本地 Expo 开发服务器地址作为浏览器来源。
- `AUTH_RATE_LIMIT_ENABLED` 显式打开或关闭登录、注册、密码重置、电子邮件代码和密钥的速率限制。之前，该限制仅在“NODE_ENV=生产”时运行，因此在没有该变量的情况下启动的服务器没有任何配置（配置）。
- 使用其设置令牌运行 Claude Code 的服务器不再告诉模型操作员的帐户电子邮件，因此机器人无法将其重复给与之交谈的人（模型）。
- 自行运行的机器人（例程、网络钩子、来自其他机器人的消息、新机器人的第一个任务、票证）现在可以使用机器人管理工具。读取机器人列表就可以了，每次更改都会等待新的所有者批准卡，**始终允许**不会跳过。
- 保存 MCP 服务器和可以使用它的机器人现在是全有或全无，因此失败的保存不再让服务器对每个机器人开放。在列表打开时存档的机器人不再获得隐藏访问权限。

### 添加

- 当该提供商可以生成媒体时，机器人会使用成员自己的模型连接来制作图像和视频，否则会回退到部署的媒体提供商。连接此类密钥的会员会在“模型”设置中获得“图像模型”和“视频模型”选择器，并且媒体费用会在“设置”>“使用情况”中显示。
- `MEDIA_GENERATION_PROVIDER=openrouter` 通过 OpenRouter（模型）发送机器人图像和视频生成。
- DeepInfra 可用作托管模型连接：粘贴 API 密钥并从其聊天模型中进行选择。
- 模型设置有一个**思考**下拉列表（关闭、最小、低、中、高、超高、最大）来代替“支持思考”复选框。它设置当聊天、机器人或角色没有选择时模型使用的级别。
-B

<details><summary>查看原文</summary>

### Security

- Signed-in API requests sent by a browser from a page the deployment does not trust are now refused. Before, a page on a sibling subdomain could make a signed-in user's browser call the API. The web, desktop and mobile apps are unaffected.
- Production servers no longer trust the local Expo dev-server addresses as browser origins.
- `AUTH_RATE_LIMIT_ENABLED` turns the rate limit on sign-in, sign-up, password reset, email codes and passkeys on or off explicitly. Before, the limit ran only when `NODE_ENV=production`, so a server started without that variable had none (configuration).
- Servers that run Claude Code with its setup token no longer tell the model the operator's account email, so a bot can't repeat it to people it talks to (models).
- Bots running on their own (routines, webhooks, messages from other bots, a new bot's first task, tickets) can now use bot management tools. Reading the bot list just works, and every change waits on a fresh owner approval card that **Always allow** does not skip.
- Saving an MCP server and the bots that can use it is now all or nothing, so a failed save no longer leaves the server open to every bot. A bot archived while the list was open no longer gets hidden access.

### Added

- Bots make images and videos with the member's own model connection when that provider can generate media, and fall back to the deployment's media provider otherwise. Members who connect such a key get an **Image model** and a **Video model** picker in Model settings, and what that media costs shows in Settings > Usage.
- `MEDIA_GENERATION_PROVIDER=openrouter` sends bot image and video generation through OpenRouter (models).
- DeepInfra is available as a hosted model connection: paste an API key and pick from its chat models.
- Model settings has a **Thinking** dropdown (Off, Minimal, Low, Medium, High, Extra high, Max) in place of the "Supports thinking" checkbox. It sets the level a model uses when a chat, bot or role picks none.
- B

</details>

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-24（58 分钟前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `🧪 测试版` `v1.6.8-beta2`

发布时间：2026-11-24（11 小时前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.8-beta2)

## 简体中文

本测试版基于 1.6.8-beta1，新增临时允许，并为设置守护增加恢复次数上限、恢复延迟和离开应用后再恢复。可从 1.6.8-beta1 或 1.6.7 直接覆盖安装升级。

### 新增与改进

- 新增临时允许。将单项权限改为“允许”时，可在确认框勾选“临时允许”。
  - 应用尚未打开时，须在 2 分钟内打开，超时未打开则恢复原模式。
  - 检测到离开应用或锁屏约 15 秒后，恢复为原模式。期间返回应用可继续使用。
  - 应用详情标出临时允许的权限和将要恢复的模式，可选择“立即收回”。通知列出应用和权限，点按进入对应的应用详情。
  - 设置守护关闭时也可使用。按 UID 修改会影响其他应用时，不提供临时允许。
- 设置守护新增“恢复次数上限”，可设置每条规则在 24 小时内最多尝试恢复的次数，默认 3 次，范围 1～20 次（#32）。
- 设置守护的规则可设置恢复延迟，范围 0～1440 分钟，从发现改动时开始计时（#32）。等待期间在“最近的改动”中显示“等待恢复”，不发送通知。
- 设置守护的规则可开启“离开应用后再恢复”。应用显示在屏幕上时先不恢复，离开后再恢复，适用于启动时检查权限的应用（#32）。
- 设置守护页调整：
  - “受守护的设置”移到最前。还没有规则时显示“选择应用”入口。
  - 自动恢复开关、恢复延迟和取消守护移入规则的设置面板。
  - “最近的改动”先显示结果，例如“已恢复为‘忽略’”“未恢复 · 已达恢复次数上限”，再显示检测到的模式。
- 设置页的“实验性功能”改名为“高级功能”。访问监测卡片显示开关状态和已选应用数，通知权限未开启时才显示提示。
- 有新版本时，应用内通知列出新版本，可打开 GitHub 发布页或忽略。设置页“关于 AppOpsNext”的版本号旁显示黄点。
- 改进了部分 UI 设计。

### 修复

- 修复在 AppOpsNext 中修改受守护的设置时，写入耗时较长可能被设置守护改回的问题。

<details><summary>查看原文</summary>

## English

This beta builds on 1.6.8-beta1. It adds temporary allowances, and Setting guard gets a restore limit, a restore delay and restoring after you leave the app. You can install it over 1.6.8-beta1 or 1.6.7.

### New and improved

- Added temporary allowances. When you change a single operation to Allow, select Allow temporarily in the confirmation.
  - If the app is not open yet, open it within 2 minutes. If you do not, the previous mode is restored.
  - About 15 seconds after AppOpsNext detects that you left the app or locked the screen, the previous mode is restored. Return to the app during that time to keep the allowance.
  - App details show the temporary allowance and the mode it returns to, with Revoke now to end it early. The notification names the app and the operation, and opens the app details.
  - Temporary allowances work with Setting guard turned off. They are not offered when a UID change would also affect other apps.
- Setting guard has a Restore limit: the maximum number of restore attempts for each rule in 24 hours. The default is 3, and the range is 1 to 20 (#32).
- A Setting guard rule can have a restore delay from 0 to 1440 minutes, counted from when the change is found (#32). While it waits, Recent changes shows Waiting to restore, and no notification is sent.
- A Setting guard rule can use Restore after leaving the app. The change is not restored while the app is on screen, and is restored after you leave it. This helps with apps that check a permission when they start (#32).
- Changes to the Setting guard page:
  - Guarded settings comes first. With no rules, the page shows Choose an app.
  - Restore automatically, the restore delay and Stop guarding are in each rule's panel.
  - Recent changes shows the outcome first, for example Restored to “Ignore” or Not restored · Restore limit reached, then the mode that was found.
- Experimental features in Settings is now Advanced features. The access monitor card shows whether it is on and h

</details>

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.8`

发布时间：2026-11-24（2 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.8)

## 2.0.0 — 桌面版本 8

Build 8 修复了从 macOS Finder 复制文件的问题，因此复制的文件（包括多个选择和长路径）会出现在历史记录中并可靠同步。它还可以防止文件副本在不支持文件的外部剪贴板通道上报告错误。所有配对的设备必须使用 v2。

**来源**：https://github.com/UniClipboard/UniClipboard/commit/38704d814be6aeb0702caabc44a12772f945410c

**变更日志文件**：英文和中文注释

## 售前警告

这是用于测试的 alpha 版本。

所有配对的设备必须使用 v2。在启动 v2 之前退出 v1。使用“unic migrate”显式导入 v1 历史记录。

Windows 软件包未签名（没有生产 Authenticode 签名）。安装前验证附件校验和。

## 应用程序安装

## CLI 下载

独立 CLI：`cli/v2.0.0-build.7`。 Desktop 已经包含了自己的私有 CLI 和服务。

这些下载的是npm平台包。通过 npm 安装以使用启动器。

````嘘
npm install -g @uniclipboard/cli@2.0.0-build.7
````

|平台|建筑|下载 |
| --- | --- | --- |
| macOS | x86_64 | x86_64 uniclipboard-cli-darwin-x64-2.0.0-build.7.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.7.tgz |
| Linux | x86_64 | x86_64 uniclipboard-cli-linux-x64-2.0.0-build.7.tgz | uniclipboard-cli-linux-x64-2.0.0-build.7.tgz
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2.0.0-build.7.tgz | uniclipboard-cli-linux-arm64-2.0.0-build.7.tgz
|窗户 | x86_64 | x86_64 uniclipboard-cli-win32-x64-2.0.0-build.7.tgz |
|窗户 | ARM64 | uniclipboard-cli-win32-arm64-2.0.0-build.7.tgz |

## 验证

下载“SHA256SUMS.txt”并根据它验证下载的附件字节。
本机更新程序存档具有单独的“.sig”文件。它们包含存档 SHA-256 摘要上的原始 Ed25519 签名。
操作系统代码签名和更新程序签名是单独的检查。

桌面源：`38704d814be6aeb0702caabc44a12772f945410c`。
锁定的 CLI 清单 SHA-256：“83c5652e46d23d25f21cb1db5969cf9193858c51a56d271145b618593e6512ae”。

<details><summary>查看原文</summary>

## 2.0.0 — Desktop build 8

Build 8 fixes copying files from macOS Finder so copied files, including multiple selections and long paths, appear in history and sync reliably. It also prevents file copies from reporting errors on external clipboard channels that do not support files. All paired devices must use v2.

**Source**: https://github.com/UniClipboard/UniClipboard/commit/38704d814be6aeb0702caabc44a12772f945410c

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## CLI Downloads

Standalone CLI: `cli/v2.0.0-build.7`. Desktop already includes its own private CLI and service.

These downloads are npm platform packages. Install through npm to use the launcher.

```sh
npm install -g @uniclipboard/cli@2.0.0-build.7
```

| Platform | Architecture | Download |
| --- | --- | --- |
| macOS | x86_64 | uniclipboard-cli-darwin-x64-2.0.0-build.7.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.7.tgz |
| Linux | x86_64 | uniclipboard-cli-linux-x64-2.0.0-build.7.tgz |
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2.0.0-build.7.tgz |
| Windows | x86_64 | uniclipboard-cli-win32-x64-2.0.0-build.7.tgz |
| Windows | ARM64 | uniclipboard-cli-win32-arm64-2.0.0-build.7.tgz |

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `38704d814be6aeb0702caabc44a12772f945410c`.
Locked CLI manifest SHA-256: `83c5652e46d23d25f21cb1db5969cf9193858c51a56d271145b618593e6512ae`.

</details>

---

### [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) `✅ 正式版` `v2.0.0`

发布时间：2026-11-24（9 小时前）｜ [查看 Release](https://github.com/reeden-org/reeden-app/releases/tag/v2.0.0)

### 新闻
- 【AI】AI助手支持阅读习惯分析、选书及解答
- 【AI】AI聊天支持云同步、查看上下文使用情况、压缩上下文
- [AI]人工智能翻译支持书籍和全球词汇表
- [AI] PDF支持向AI询问该书
- [AI] 支持原生 Claude 协议和每个模型的思考工作
- [外观]添加了20个主页组件，包括即将完成、本月完成和阅读日历
- [外观]添加了主题组合，可在一处查看和交换颜色、图库、字体和效果
- 【外观】新增玄白、暖米、夜墨等电子纸主题和阅读方案
- [外观]分享模板支持自定义参数
- [外观]侧边栏支持自定义导航项、库部分和快速过滤器
- [iOS] [外观] 支持iPhone Duo内外显示及折叠
- [书架]添加了书籍艺术、最小封面和标题页默认封面以及带有 SVG 图案的布局画廊
- [书架]添加了带有装订样式和类别带的书脊布局
- [书架]添加更新可用标签和书架标记，可批量下载较新的云版本
- [书架]书架支持合并同系列书籍
- [书架]书架支持按原文件名搜索并显示译者
- [Android] [编辑] EPUB编辑器添加全书搜索、大纲、错误提示和更改审核
- [Android] [编辑] TXT 编辑器添加章节抽屉、更改审阅和整理预览
- [编辑] 添加了 EPUB 参考检查，一键修复错误路径
- [编辑] EPUB支持一键图像压缩并删除未使用的样式和媒体
- [编辑]新EPUB章节支持页面模板、AI编写模板和随机字段
- [HarmonyOS] [编辑] EPUB编辑器增加全书搜索、大纲、错误提示和修改审核
- [HarmonyOS] [编辑] TXT编辑器添加章节抽屉、更改审阅和整理预览
- [iOS] [编辑] EPUB编辑器添加书籍-

<details><summary>查看原文</summary>

###  News
- [AI] AI assistant supports reading habit analysis, book picks and how-to answers
- [AI] AI chat supports cloud sync, viewing context usage and compressing context
- [AI] AI translation supports book and global glossaries
- [AI] PDF supports asking AI about the book
- [AI] Supports the native Claude protocol and per-model thinking effort
- [Appearance] Added 20 Home components including Almost Finished, Finished This Month and Reading Calendar
- [Appearance] Added Theme Mix to view and swap colors, galleries, font and effects in one place
- [Appearance] Added the E-Paper app theme and reading schemes such as Xuanbai, Warm Beige and Night Ink
- [Appearance] Share templates support custom parameters
- [Appearance] Sidebar supports custom navigation items, library sections and quick filters
- [iOS] [Appearance] Support iPhone Duo inner and outer displays and folding
- [Bookshelf] Added book-art, minimal and title-page default covers and layout galleries with SVG patterns
- [Bookshelf] Added spine layout with binding styles and category bands
- [Bookshelf] Added the Update Available tag and shelf mark with batch download of newer cloud versions
- [Bookshelf] Bookshelf supports combining books in the same series
- [Bookshelf] Bookshelf supports searching by original filename and showing translators
- [Android] [Editing] EPUB editor adds book-wide search, outline, error hints and change review
- [Android] [Editing] TXT editor adds a chapter drawer, change review and tidy-up previews
- [Editing] Added EPUB reference check with one-tap fixes for wrong paths
- [Editing] EPUB supports one-tap image compression and removing unused styles and media
- [Editing] New EPUB chapters support page templates, AI-written templates and random fields
- [HarmonyOS] [Editing] EPUB editor adds book-wide search, outline, error hints and change review
- [HarmonyOS] [Editing] TXT editor adds a chapter drawer, change review and tidy-up previews
- [iOS] [Editing] EPUB editor adds book-

</details>

---

### [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) `✅ 正式版` `v1.20.0`

发布时间：2026-11-24（9 小时前）｜ [查看 Release](https://github.com/appshubcc/Bettbox/releases/tag/v1.20.0)

- 支持合并订阅选择自定义覆写脚本，并在合并时自动剔除无法解析的节点
- 新增 仅订阅 备份与恢复范围，我给他自定义节点的备份恢复逻辑
- 优化内置托管脚本，自定义添加分流优先匹配，子母项共存时子项自动靠前
- 自定义分流列表展示关联规则集，快速添加规则后支持一键跳转查看
- 优化应用内更新流程、下载通知与顶栏状态徽标展示
- 仪表盘 IP 隐藏由星号打码改为隐私保护占位信息展示
- 关于页面新增贡献者气泡墙展示
- Android TV 输入框改为仅按确认键时唤起软键盘，修复工具箱输入框误触发安全键盘的问题
- 缓存 Android 电池优化开关状态避免闪烁，移动端页面微调侧滑返回动画，更加丝滑
- Windows 与 Linux 适配系统原生细标题栏控制按钮与尺寸
- 修复macOS端因内核提权原因导致的更新订阅权限异常问题
- 新增 Windows标准便携版构建
- 同步上游 Mihomo 内核更新（域名规则匹配优化，升级 Mieru 至 v3.40.0等）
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

### [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) `📝 提交` `8451db1`

发布时间：2026-11-24（5 小时前）｜ [查看提交](https://github.com/myikuns/jichangtz-tuijian/commit/8451db11a2c5c885d617ea689943139ee80b1fbb)

*（原文，翻译暂不可用）*

Add files via upload

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `53f7e2d`

发布时间：2026-11-24（5 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/53f7e2d96acb38565efbdd701277ac79ef8fca1a)

整理：Rake 条目移到 11 月 24 号区块顶部

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `4c24a48`

发布时间：2026-11-24（4 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/4c24a48171ff24a5301e2ffb0c81a42b9ff5b121)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) `✅ 正式版` `v1.0.0`

发布时间：2026-11-24（7 小时前）｜ [查看 Release](https://github.com/TauricResearch/TradingAgents/releases/tag/v1.0.0)

- TradingAgents：迈向代理金融研究。

### 研究

- 代理：股票研究、宏观策略、量化研究和风险分析并行研究并报告。
- 技能：十六种内置研究方法，从收益审查到 DCF 估值。
- 您自己的代理和技能，作为 Markdown 文件。
- 计划模式：在研究计划运行之前对其进行审查和修改。
- 来源：每个数字均引用其来源数据。

### 数据和模型

- 数据：使用 Tauric API 密钥、市场数据、基本面、文件、新闻、经济系列和预测市场赔率。
- 计算：根据读取的数据进行统计、风险、技术指标、估值和投资组合构建。
- 模型：Tauric AI、OpenAI、Anthropic、Google、DeepSeek、OpenRouter、AI 订阅 (ChatGPT) 或自托管模型。

### 会话和输出

- 会话：恢复任何会话，并将会话同步到您的 Tauric 帐户。
- 导出：PDF报告或Markdown； `/copy` 复制答案。
- 脚本：`tradingagents -p` 回答一个问题； `--json` 流事件； `--limit` 限制时间、令牌和步骤。

### 安装

- `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` 或 `npm i -g @tauric/tradingagents`；更新在开始时提供。

<details><summary>查看原文</summary>

- TradingAgents: Towards Agentic Finance Research.

### Research

- Agents: Equity Research, Macro Strategy, Quant Research and Risk Analysis research in parallel and report back.
- Skills: sixteen built-in research methods, from an earnings review to a DCF valuation.
- Your own agents and skills, as Markdown files.
- Plan mode: review and revise a research plan before it runs.
- Sources: every figure is cited to the data it came from.

### Data and models

- Data: with a Tauric API key, market data, fundamentals, filings, news, economic series and prediction-market odds.
- Compute: statistics, risk, technical indicators, valuation and portfolio construction over the data read.
- Models: Tauric AI, OpenAI, Anthropic, Google, DeepSeek, OpenRouter, AI subscriptions (ChatGPT), or self-hosted models.

### Sessions and output

- Sessions: resume any session, and sync sessions to your Tauric account.
- Export: a PDF report or Markdown; `/copy` copies the answer.
- Scripting: `tradingagents -p` answers one question; `--json` streams events; `--limit` caps time, tokens and steps.

### Install

- `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` or `npm i -g @tauric/tradingagents`; updates are offered at start.

</details>

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `8b4eb90`

发布时间：2026-11-24（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/8b4eb90682194eedef8e5a8d0fac5879bc5ff73c)

*（原文，翻译暂不可用）*

20261124

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.24.1-release`

发布时间：2026-11-24（7 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.24.1-release)

*（无更新说明）*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.24-8752.ga8c0f05`

发布时间：2026-11-24（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.24-8752.ga8c0f05)

源提交：a8c0f05ace2973acd0bac773d49ac3dab18d6cb1

<details><summary>查看原文</summary>

Source commit: a8c0f05ace2973acd0bac773d49ac3dab18d6cb1

</details>

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.30` | 正式版 | 2026-11-24 | 5 分钟前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-24 | 29 分钟前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.483` | 正式版 | 2026-11-24 | 57 分钟前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-24 | 58 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.24-8752.ga8c0f05` | 正式版 | 2026-11-24 | 1 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.16.0` | 正式版 | 2026-11-24 | 2 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.8` | 测试版 | 2026-11-24 | 2 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-24 | 3 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-24 | 3 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-24 | 4 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-24 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-24 | 5 小时前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-24 | 5 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `23-1.23` | 正式版 | 2026-11-24 | 6 小时前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.0` | 正式版 | 2026-11-24 | 7 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v58` | 正式版 | 2026-11-24 | 7 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.24.1-release` | 正式版 | 2026-11-24 | 7 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 9 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.0` | 正式版 | 2026-11-24 | 9 小时前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0` | 正式版 | 2026-11-24 | 9 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta2` | 测试版 | 2026-11-24 | 11 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-24 | 12 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 12 小时前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.7` | 正式版 | 2026-11-24 | 13 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 15 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-24 | 16 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 17 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.31` | 正式版 | 2026-11-24 | 18 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-24 | 18 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-23 | 19 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611232234` | 正式版 | 2026-11-23 | 19 小时前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 22 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-23 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 1 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.1` | 正式版 | 2026-11-23 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 1 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-rs.1` | 测试版 | 2026-11-23 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-23 | 1 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-6ffc6a3` | 正式版 | 2026-11-23 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.16` | 正式版 | 2026-11-23 | 1 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-23 | 1 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.1` | 测试版 | 2026-11-23 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-23_06-13` | 正式版 | 2026-11-23 | 1 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.0` | 正式版 | 2026-11-22 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 2 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `78-12.45.1-prod.01` | 正式版 | 2026-11-22 | 2 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 2 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 2 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 2 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 3 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 3 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 3 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 4 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 4 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.3` | 正式版 | 2026-11-20 | 4 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 4 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 4 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 4 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 4 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 4 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 5 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 5 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 5 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 5 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 5 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 5 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 6 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 6 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 6 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 6 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 6 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 7 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 7 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 7 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 7 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 8 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 8 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 8 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 9 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 9 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 9 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 10 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 10 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 11 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 11 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 11 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 11 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 12 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 12 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 12 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 12 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 13 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 13 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 13 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 13 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 13 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 14 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 14 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 14 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 15 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 15 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 16 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 16 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 16 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 16 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 16 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 17 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 18 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 18 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 20 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 21 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 21 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 21 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 21 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 22 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 22 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 23 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 23 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 23 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 25 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 26 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 29 天前 |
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