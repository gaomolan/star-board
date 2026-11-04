# ⭐ Star 动态看板

> 生成时间：2026-11-04 16:43:01 UTC ｜ 共 211 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（13）

### [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) `✅ 正式版` `13-1.13`

发布时间：2026-11-04（3 小时前）｜ [查看 Release](https://github.com/comewhy/com.comewhy.gtext/releases/tag/13-1.13)

GText v1.13 更新

新增
隐藏桌面图标：设置页新增开关，隐藏后桌面不再显示 GText，替换功能照常运行。
恢复方式：打开 LSPosed 管理器 → 模块列表 → 长按「GText」→ 进入「模块设置」→ 关闭「隐藏桌面图标」开关即可（隐藏前会弹窗确认并说明）
取词服务一键恢复：首页「取词」状态变红时，点它可直接「立即恢复」无障碍服务，不必再去系统设置里找
全局规则删除可撤销：删除全局规则后底部出现「撤销」，误删可一键恢复（与应用规则页体验一致）

修复
新添加的应用无需重启即生效：此前目标应用若先于规则启动，之后添加的规则在该应用内永远不生效（必须重启）；现在规则送达后直接生效
替换结果叠加：替换文包含原文的规则（如 A → AA）会被反复叠加放大（AA→AAAA），已修复
防止规则被意外清空：增加保护机制，程序异常导致的数据清空会被拦截并自动恢复；用户主动删除/清空不受影响
清空规则后目标应用仍按旧规则替换（无 Root 场景）：清空操作现在也能热更新生效
删除最后一个应用无效：界面上显示已删除，重启后应用又回来了
网页（H5）里的动态变量不刷新：{date} {random} 在网页通道下被固定成第一次的值；同时支持了 {date:yyyy年M月d日} 这类单字母格式
部分 Toast 规则失效：应用以资源 ID 方式弹出提示时替换不生效
取词预填重复弹窗：取词选字返回后旋转屏幕，会再次弹出添加规则窗口
备份时旋转屏幕导致备份失败
「重启该应用」后立刻退出应用会崩溃
首页状态轮询失效/叠加：反复进出首页会堆积多条轮询任务，且第二次进入后状态不再自动刷新
检查更新被 GitHub 限流：限流期间每次启动都会重复请求，现已正确记录检查时间
页面自检误报：「当前页面」不再显示 android.widget.FrameLayout 这类控件类名
规则 ID 冲突：极快连续添加两条规则时 ID 可能重复，导致删除/编辑命中错误的规则

优化
保存规则不再卡顿：规则写入与同步全部移到后台执行
列表滚动更流畅：优化高频文本通道的重复计算，缓存常见文本的匹配结果
搜索更跟手：首页搜索增加防抖，减少逐字符的全量计算
备份 / 恢复不再卡界面：文件读写移到后台，超大配置也不会卡顿
取词面板打开更快：候选文字限量展示，点「取词」不再掉帧
删除反馈更清爽：删除规则只保留底部提示条（含撤销），不再叠加第二条提示
问题可排查性：规则同步各通道失败时记录日志，后续反馈问题更容易定位

---

### [yt1988/who-are-you](https://github.com/yt1988/who-are-you) `📝 提交` `500160f`

发布时间：2026-11-04（5 小时前）｜ [查看提交](https://github.com/yt1988/who-are-you/commit/500160f9b463bc4bfb776860bbdb6371bcb76e18)

*（原文，翻译暂不可用）*

README: me2cloud measures timeouts, not packet loss

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.7.0`

发布时间：2026-11-04（3 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.7.0)

### 安全

- 将 Better Auth 更新至 1.7.16，以修复 11 月份的安全问题。最严重的问题是移动登录，授权代理可以签署它未发出的值。其他修复了 OAuth 登录将未经验证的提供商电子邮件视为已验证的问题、可以竞争尝试限制的电子邮件代码、在地址易手后仍然有效的电子邮件更改链接以及跳过来源和用户验证的密钥检查。
- 注销、登录另一个帐户或在移动设备上切换服务器现在会停止朗读并清除仍在等待阅读的回复。之前，手机会在登录屏幕上不断读取上一个帐户的机器人回复。
- 即使登录尚未完成（包括首次登录服务器），断开 MCP 服务器的 OAuth 连接仍然有效。迟到的令牌不再将服务器标记为再次连接，并且无法完成断开连接结束的登录。
- 名为“delete_bot”的连接工具现在在其自己的服务上运行。之前，它被发送到 Rakazo 的内置机器人存档。
- 在手机上以另一个帐户登录后，电话卡不再显示之前帐户的姓名首字母。
- Android 应用程序限制通知检查可以在后台下载的量，因此有故障的服务器或代理无法使其使用无限内存。
- 当计算机保存的文件在保留期后被删除时，缓存在计算机主机上的副本也会被删除。
- 同时到达的两台计算机配对不能再超过每个帐户十台计算机的限制。
- 在 Incus 上，停止或删除计算机会检查该实例是否属于该计算机，因此错误的存储引用无法破坏另一个机器人的计算机。

### 添加

- 一个登录可以拥有多个组织，例如“个人”和“工作”，每个组织都有自己的账单。在 **设置 → 组织** 中创建一个，然后从帐户菜单在它们之间切换。
- Rakazo 可在网络、桌面和移动设备上使用波兰语，包括 ac

<details><summary>查看原文</summary>

### Security

- Updated Better Auth to 1.7.16 for its November security fixes. The most serious one was in mobile sign-in, where the authorization proxy could sign values it did not issue. The others fix OAuth sign-in treating an unverified provider email as verified, email codes whose attempt limit could be raced, email-change links that stayed valid after the address changed hands, and passkey checks that skipped origin and user verification.
- Signing out, signing in to another account, or switching server on mobile now stops read-aloud and clears the replies still waiting to be read. Before, the phone kept reading the previous account's bot replies over the sign-in screen.
- Disconnecting an MCP server's OAuth stays in effect even when a sign-in was still finishing, including the first sign-in to a server. A late token no longer marks the server as connected again, and a sign-in the disconnect ended can't be completed.
- A connected tool named `delete_bot` now runs on its own service. Before, it was sent to Rakazo's built-in bot archiving instead.
- After signing in as another account on mobile, the call card no longer shows the previous account's initial.
- The Android app limits how much a notification check can download in the background, so a faulty server or proxy can't make it use unbounded memory.
- When a computer's saved files are deleted after the retention period, a copy cached on a computer host is deleted too.
- Two computer pairings that arrive at the same moment can no longer both get past the limit of ten computers per account.
- On Incus, stopping or deleting a computer checks that the instance belongs to it, so a wrong stored reference can't tear down another bot's computer.

### Added

- One login can own several organizations, such as "Personal" and "Work", each with its own billing. Create one in **Settings → Organization** and switch between them from the account menu.
- Rakazo is available in Polish on web, desktop and mobile, including ac

</details>

---

### [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) `✅ 正式版` `14.6.3`

发布时间：2026-11-04（32 分钟前）｜ [查看 Release](https://github.com/HmnDev-Tech/shevery/releases/tag/14.6.3)

* 修复：解决 PR #362 审查阻止程序（身份验证门控、路径验证、URI 优先级）
*功能：仅显示特权/添加的应用程序并展开添加应用程序设置
*修复：严格过滤应用程序管理以仅添加/特权应用程序并消除延迟
* 琐事：将 Shevery 和 API 升级到 14.6.3（版本代码 49）

<details><summary>查看原文</summary>

* fix: address PR #362 review blockers (auth gating, path validation, URI precedence)
* feat: show only privileged/added apps and expand Add App settings
* fix: strictly filter Application Management to only added/privileged apps and eliminate lag
* chore: bump Shevery and API to 14.6.3 (versionCode 49)

</details>

---

### [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) `📝 提交` `6aee46e`

发布时间：2026-11-04（1 小时前）｜ [查看提交](https://github.com/paipiange/nvzhuang/commit/6aee46ebeb2fede4c9325babfedeb08f9b3cb9a3)

test: 添加 ComfyUI 离线多模特换装集成测试脚本并忽略 output 目录

---

### [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) `📝 提交` `42f7adc`

发布时间：2026-11-04（3 小时前）｜ [查看提交](https://github.com/yijixiuxin/chanlun-pro/commit/42f7adca938f0da6a29565cd6efbf13a3b49e153)

*（原文，翻译暂不可用）*

add update 同花顺api

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.1.7-released`

发布时间：2026-11-04（4 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.1.7-released)

MinerU 4.1.7 添加了对本地文档库的持久身份验证并改进了布局检测。

- Doclib HTTP 端点需要持久的承载令牌。 SDK自动读取本地凭证；直接 HTTP 集成必须发送令牌。
- 使用私有 POSIX 权限和本机 macOS/Windows ACL 保护凭证文件。
- 在 ONNX 和 Torch 后端一致地恢复每类布局输出阈值。
- 根据读取顺序中的几何形状放置吸收的图像区域。
- 将 DocVortex 依赖项升级到 `>=0.6.13,<0.7`。

使用`pip install -U "mineru==4.1.7"`升级。

完整更改：https://github.com/opendatalab/MinerU/compare/mineru-4.1.6-released...mineru-4.1.7-released

<details><summary>查看原文</summary>

MinerU 4.1.7 adds persistent authentication for the local document library and improves layout detection.

- Require a persistent bearer token for Doclib HTTP endpoints. The SDK reads local credentials automatically; direct HTTP integrations must send the token.
- Protect credential files with private POSIX permissions and native macOS/Windows ACLs.
- Restore per-class layout output thresholds consistently across the ONNX and Torch backends.
- Place absorbed image regions according to their geometry in the reading order.
- Upgrade the DocVortex dependency to `>=0.6.13,<0.7`.

Upgrade with `pip install -U "mineru==4.1.7"`.

Full changes: https://github.com/opendatalab/MinerU/compare/mineru-4.1.6-released...mineru-4.1.7-released

</details>

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `5aa9f9c`

发布时间：2026-11-04（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/5aa9f9cb898bb901fdea242fcfa49a2ecedf2919)

容量搬迁：2025 年 6 月 22~25 号区块移入分册

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `3f3e527`

发布时间：2026-11-04（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/3f3e527525638c0bea53f2b823285ed3580fe176)

*（原文，翻译暂不可用）*

feat(rules): generate Tailscale STUN address providers

---

### [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) `✅ 正式版` `v1.15.1`

发布时间：2026-11-04（2 小时前）｜ [查看 Release](https://github.com/lfnovo/open-notebook/releases/tag/v1.15.1)

**安全版本 - 我们建议所有用户升级。** v1.15.1 缩小了源处理方式方面的差距，并且需要 content-core 2.2.1，这会强化 URL 获取。它还提供了文档重写和一些小修复。使用后端和前端套件进行了验证，并亲自实践了已发布的 1.15.1 映像。

## 安全

- 源处理现在在后台工作程序本身中强制执行上传目录和 URL 检查，因此它们适用于处理源的每个路径，而不仅仅是在创建源时。
- 需要 `content-core` 2.2.1 或更高版本，在获取 URL 时拒绝每个重定向跃点上的链接本地和云元数据地址。
- 删除了通用“提交任何后台命令”端点“POST /api/commands/jobs”。 Open Notebook 中没有任何内容使用它；每个操作都有自己的端点。作业状态（`GET /api/commands/jobs/{job_id}`）未更改。

包含详细信息的安全公告将发布在此存储库上。

## 文档

“docs/”下的每个页面都根据 v1.15.0 检查并重写，其中描述了较旧的或想象的产品（#1458、#1459、#1460、#1461）：一个基于附带的“docker-compose.yml”构建的规范安装路径、以工作聊天结束的首次运行流程、完整的环境变量参考、根据应用程序显示的确切错误消息进行故障排除，以及从代码重写的开发文档。

## 值得注意的修复

- 超时不再被解读为连接失败：在“ESPERANTO_LLM_TIMEOUT”内不回答的模型现在表示提供程序花费的时间太长以及如何提高限制
- 错误提示指向存在的屏幕（管理 → 模型、播客 → 配置文件）（#1457）
- 可以在语言菜单中选择意大利语，日期格式为意大利语 (#1457)
- `make start-all` 再次启动 SurrealDB；旧版 `SURREAL_ADDRESS` / `SURREAL_PORT` 后备构建有效的数据库 URL (#1457)
- 文档不再推荐不执行任何操作的设置（`API_CLIENT_TIMEOUT`，editin

<details><summary>查看原文</summary>

**Security release — we recommend all users upgrade.** v1.15.1 closes gaps in how sources are processed and requires content-core 2.2.1, which hardens URL fetching. It also ships the documentation rewrite and a handful of small fixes. Validated with the backend and frontend suites and a hands-on pass over the published 1.15.1 image.

##  Security

- Source processing now enforces the uploads-directory and URL checks in the background worker itself, so they apply on every path that processes a source, not only when a source is created.
- Requires `content-core` 2.2.1 or later, which refuses link-local and cloud-metadata addresses on every redirect hop when fetching URLs.
- `POST /api/commands/jobs`, the generic "submit any background command" endpoint, is removed. Nothing in Open Notebook used it; every operation has its own endpoint. Job status (`GET /api/commands/jobs/{job_id}`) is unchanged.

Security advisories with the details will be published on this repository.

##  Documentation

Every page under `docs/` was checked against v1.15.0 and rewritten where it described an older or imagined product (#1458, #1459, #1460, #1461): one canonical install path built on the shipped `docker-compose.yml`, a first-run flow that ends in a working chat, a complete environment-variable reference, troubleshooting keyed on the exact error messages the app shows, and development docs rewritten from the code.

##  Notable fixes

- Timeouts no longer read as connection failures: a model that doesn't answer within `ESPERANTO_LLM_TIMEOUT` now says the provider took too long and how to raise the limit
- Error hints point to screens that exist (Manage → Models, Podcasts → Profiles) (#1457)
- Italian is selectable in the language menu, with dates formatted in Italian (#1457)
- `make start-all` starts SurrealDB again; the legacy `SURREAL_ADDRESS` / `SURREAL_PORT` fallback builds a valid database URL (#1457)
- Docs no longer recommend settings that do nothing (`API_CLIENT_TIMEOUT`, editin

</details>

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `f884419`

发布时间：2026-11-04（4 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/f884419b17ca797a626455a64846a2ec9f3ee3f2)

*（原文，翻译暂不可用）*

20261104

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.04-8572.30aacfa`

发布时间：2026-11-04（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.04-8572.30aacfa)

源提交：30aacfaa355e45896c4de3ded4f0f1da148565ea

<details><summary>查看原文</summary>

Source commit: 30aacfaa355e45896c4de3ded4f0f1da148565ea

</details>

---

### [fw876/helloworld](https://github.com/fw876/helloworld) `✅ 正式版` `v198.3`

发布时间：2026-11-04（5 小时前）｜ [查看 Release](https://github.com/fw876/helloworld/releases/tag/v198.3)

# 你好世界 v198.3

自 v198.2 以来的变化：

- luci-app-ssr-plus：将版本提升到 v198.3 (`81c6320`)
- naiveproxy：更新到154.0.8037.49-5（`c66d5d3`）
- luci-app-ssr-plus：添加 MASQUE 支持（Xray）（`8b632b5`）
- mihomo：修复源镜像哈希以避免重复重建（`b130d22`）
- xray-core：更新至 26.10.31 并强化 EIP93 后端回退（`04fe559`）
- mihomo：升级至 1.19.33 并支持 Linux 7.3 EIP93 (`aaef491`)
- xray-core：更新至 26.10.29 并刷新补丁（`41959d1`）
- xray-core：支持旧版和库 GHASH EIP93 后端（`09afd16`）
- luci-app-ssr-plus：修复 Xray Finalmask 中 mkcp-legacy 条目的层顺序（`31b180d`）
- xray-core，mihomo：在打包过程中重复使用 UPX 二进制文件（`20756ea`）
- luci-app-ssr-plus：添加 Hysteria2 领域 UPnP 选项和 Xray 260601+ KCP 支持（`652714b`）
- luci-app-ssr-plus：修复 v2ray 节点的内置 DNS 检测。 (`69840fb`)
- mihomo：添加自动 AN7581 EIP93 混合 AES-GCM 加速（`9213963`）
- luci-app-ssr-plus：标准化空格和缩进（`c2a6340`）

套餐：
- luci-app-ssr-plus
- X射线核心
- 米霍莫
- luci-i18n-ssr-plus-zh-cn

<details><summary>查看原文</summary>

# helloworld v198.3

Changes since v198.2:

- luci-app-ssr-plus: bump version to v198.3 (`81c6320`)
- naiveproxy: update to 154.0.8037.49-5 (`c66d5d3`)
- luci-app-ssr-plus: add MASQUE support (Xray) (`8b632b5`)
- mihomo: fix source mirror hash to avoid repeated rebuilds (`b130d22`)
- xray-core: update to 26.10.31 and harden EIP93 backend fallback (`04fe559`)
- mihomo: bump to 1.19.33 and support Linux 7.3 EIP93 (`aaef491`)
- xray-core: update to 26.10.29 and refresh patches (`41959d1`)
- xray-core: support legacy and library GHASH EIP93 backends (`09afd16`)
- luci-app-ssr-plus: fix layer order of mkcp-legacy entries in Xray finalmask (`31b180d`)
- xray-core,mihomo: reuse UPX binaries during packaging (`20756ea`)
- luci-app-ssr-plus: add Hysteria2 realm UPnP option and Xray 260601+ KCP support (`652714b`)
- luci-app-ssr-plus: fix builtin DNS detection for v2ray nodes. (`69840fb`)
- mihomo: add automatic AN7581 EIP93 hybrid AES-GCM acceleration (`9213963`)
- luci-app-ssr-plus: normalize whitespace and indentation (`c2a6340`)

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
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.3` | 正式版 | 2026-11-04 | 32 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.04-8572.30aacfa` | 正式版 | 2026-11-04 | 1 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-11-04 | 1 小时前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-04 | 2 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 3 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `13-1.13` | 正式版 | 2026-11-04 | 3 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.7.0` | 正式版 | 2026-11-04 | 3 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.7-released` | 正式版 | 2026-11-04 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-04 | 4 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-04 | 4 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | — | 提交 | 2026-11-04 | 5 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 5 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 8 小时前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.2` | 正式版 | 2026-11-04 | 9 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-04 | 10 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.0` | 测试版 | 2026-11-04 | 10 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-04 | 12 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.2-beta.10` | 测试版 | 2026-11-04 | 12 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3062` | 测试版 | 2026-11-04 | 13 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-04 | 15 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-04 | 16 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.15` | 正式版 | 2026-11-03 | 17 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-03 | 17 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611032234` | 正式版 | 2026-11-03 | 18 小时前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.1.1-beta15` | 测试版 | 2026-11-03 | 19 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-03 | 22 小时前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 1 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v37` | 正式版 | 2026-11-03 | 1 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0-beta-7` | 测试版 | 2026-11-03 | 1 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 1 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-03 | 1 天前 |
| [DimensionDev/Flare](https://github.com/DimensionDev/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.3-1` | 正式版 | 2026-11-03 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-03 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `73-12.40.0-prod.01` | 正式版 | 2026-11-03 | 1 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-03 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.5` | 正式版 | 2026-11-03 | 1 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 1 天前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-03 | 1 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 1 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta04` | 测试版 | 2026-11-03 | 1 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.324` | 正式版 | 2026-11-03 | 1 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.1` | 正式版 | 2026-11-03 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 测试版 | 2026-11-03 | 1 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-03 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.22.0` | 正式版 | 2026-11-02 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.0` | 正式版 | 2026-11-02 | 2 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 2 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.1.0` | 测试版 | 2026-11-02 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.5` | 正式版 | 2026-11-02 | 2 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 2 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 2 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.1` | 正式版 | 2026-11-01 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-01_22-33` | 正式版 | 2026-11-01 | 2 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 2 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `119-1.1.9` | 正式版 | 2026-11-01 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.4` | 测试版 | 2026-11-01 | 3 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 3 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 3 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.4` | 正式版 | 2026-11-01 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-01 | 3 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.73.0` | 正式版 | 2026-11-01 | 3 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 3 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.3.5` | 正式版 | 2026-11-01 | 3 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 3 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 3 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 4 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 4 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `530-5.3.0` | 正式版 | 2026-10-31 | 4 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 4 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 4 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 4 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.1` | 正式版 | 2026-10-30 | 4 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.3` | 正式版 | 2026-10-30 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 5 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 5 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-10-30 | 5 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 5 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-10-29 | 6 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.5.0` | 正式版 | 2026-10-28 | 7 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 7 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `23-0.0.22` | 正式版 | 2026-10-28 | 7 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 8 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 8 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 8 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 8 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.8.0` | 正式版 | 2026-10-26 | 8 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `3-1.1.1` | 正式版 | 2026-10-26 | 9 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 9 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 9 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-10-26 | 9 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 9 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 9 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 10 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 10 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 10 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 11 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 11 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 13 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.7` | 正式版 | 2026-10-22 | 13 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 13 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 15 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 17 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 19 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 19 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 20 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 20 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 21 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-10-14 | 21 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 22 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 25 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 26 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 27 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-10-07 | 27 天前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.9.30.1` | 正式版 | 2026-09-30 | 1 个月前 |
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
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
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
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 3 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 3 个月前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-08-03 | 3 个月前 |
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
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v1.11.0` | 正式版 | 2024-09-30 | 2 年前 |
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