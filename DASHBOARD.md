# ⭐ Star 动态看板

> 生成时间：2026-11-24 06:38:49 UTC ｜ 共 224 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（17）

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-11-24（2 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：796d9fa0ae02之前
提交：796d9fa0ae02299aed3c857a1228fdec40bc380a

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-796d9fa0ae02
Commit: 796d9fa0ae02299aed3c857a1228fdec40bc380a

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.481`

发布时间：2026-11-24（5 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.481)

## 路由器更新

- 新增自定义 FakeIP 网段配置：可在「设置 → DNS 设置」直接编辑当前生效的 IPv4 CIDR 网段；关闭 FakeIP 时输入框保留并置灰禁用，布局保持左对齐一致。
- 统一全站交互、校验与状态提示到右上角通知区域，移除各页面与弹窗内零散的页内提示。
- 带宽测试选择「按天」周期时，新增每日开始小时设置。
- 扩大 Sing-Box / Mihomo 双核热加载范围并修复误报重启提示：终端分流调整排序、启停规则、修改放行端口与直连放行等变更可直接热生效，无需频繁重启内核。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `12381b9c`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [StevenBlack/hosts](https://github.com/StevenBlack/hosts) `✅ 正式版` `3.16.132`

发布时间：2026-11-24（3 小时前）｜ [查看 Release](https://github.com/StevenBlack/hosts/releases/tag/3.16.132)

* 来自 personwhocares.org 和 KADhosts 的更新。 (76ea5f6d1)
* 合并来自 gwerneckp/hisense-vidaa-acr (42c2e56ce) 的拉取请求 #3305
* 添加海信VIDAA ACR（Nexxen）指纹主机（257564727）

<details><summary>查看原文</summary>

* Updates from someonewhocares.org and KADhosts. (76ea5f6d1)
* Merge pull request #3305 from gwerneckp/hisense-vidaa-acr (42c2e56ce)
* Add Hisense VIDAA ACR (Nexxen) fingerprint hosts (257564727)

</details>

---

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v55`

发布时间：2026-11-24（6 小时前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v55)

## WorkBuddy Daily v55（国际版等级任务修复 + 积分到期查询）· 2026-11-24

本版处理两个公开 Issue：#62 的国际版等级任务网页对话 HTTP 400，以及 #61 的主脚本积分到期时间查询。

### 国际版等级任务

- 网页任务会话改走 `/console/webchat/conversations`，与每日活跃使用的 `/console/as/conversations/` 分离。
- 对齐网页任务请求头：根路径 Referer、`X-Client-Platform: web`、`X-Requested-With`、`X-CodeBuddy-Request`、`X-Product` 与英文语言头。
- `/console/chat/completions` 非 200 时带出脱敏后的服务端 `code / msg / text[:200]`，便于定位后续上游校验。
- `template_used` 场景表改用公开的 `/v2/as/support/scenes?locale=en`，修复 `en-US` 空列表导致的“场景表未返回可用模板”。
- 任务完成仍以服务端状态回读为准；HTTP 200、动作响应或本地事件上报都不单独算完成。

### 积分到期查询

- 主脚本积分查询新增 `get-user-resource` 到期明细：月度套餐显示月底清零，活动赠送积分显示逐笔到期时间。
- 到期结果追加到账号积分日志和推送摘要，并保留 7 天内到期预警；`credits_report.py` 独立报告继续可用。

### 验证

- `228` 项测试通过，含 `100` 个子测试。
- 新增网页任务会话路径、400 响应体透出、英文场景表、积分到期解析与查询集成回归。
- `py_compile`、工作流 YAML 解析、`git diff --check` 与新增代码敏感扫描通过。
- 自动化测试使用假响应；真实国际版账号的 400 响应体与 5 项任务最终入账仍需下一轮线上日志确认。
- Release 不包含 Token、Cookie、手机号、设备标识或本机路径。

---

### [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) `✅ 正式版` `22-1.22`

发布时间：2026-11-24（6 小时前）｜ [查看 Release](https://github.com/comewhy/com.comewhy.gtext/releases/tag/22-1.22)

更新日志
- 修复切换应用后，尚未完成的规则编辑、批量操作或设置可能作用到错误应用的问题。
- 改善服务连接和重连时的规则同步，避免监听冲突导致同步异常。
- 修复部分合法正则规则导出的备份无法恢复的问题，继续兼容旧版规则。
- 修复部分网页下拉选项替换文字时，可能同时改变表单提交值的问题。
- 恢复已核实旧版 ExoPlayer 的文字字幕兼容，保留字幕位置、字号、背景、时间和优先级。
- 优化网页大量重复文字的匹配处理，增加工作量、输出长度和缓存保护，减少计算与内存放大。

---

### [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) `✅ 正式版` `v0.25.0`

发布时间：2026-11-24（46 分钟前）｜ [查看 Release](https://github.com/rootSunc/CNEquity/releases/tag/v0.25.0)

**数据、修订和抓取台账全部收进湖目录，旧目录布局退役，升级需运行一次 `cne upgrade --apply`**

CNEquity 0.25.0 已发布至 PyPI。开源 A 股本地数据湖，用于量化研究、回测与 AI Agent。

```bash
python -m pip install --upgrade cnequity==0.25.0
```

- **升级步骤（不兼容变更）：** 升级后运行一条命令：`cne upgrade --apply`（不加 `--apply` 先预览）。它先检查这台机器能不能完成升级（湖目录需要的 DuckDB 扩展、磁盘空间），检查未通过时停止迁移并报告原因；然后把湖的记录备份到 `backups/upgrade-<时间>/`，把每个已发布的数据集登记进湖目录、逐行核对，全部一致后才切换，再运行其余还欠的迁移（其中 `revision-records` 把修订记录导入湖目录，`drop-generations` 删除旧发布方式留下的目录，不可恢复，见下），全程显示进度。支持硬链接时链接数据文件，否则需要空间复制；中途停下可以重跑，从停下的地方继续。升级完成前 `cne run`、`cne backfill`、`cne derive`、`cne repair --apply` 都拒绝写入并提示运行 `cne upgrade`，读取不受影响，定时任务在升级后的下一次运行自动恢复。升级会清理旧布局，需要回退时使用升级前的数据副本。扩展首次使用自动下载；官方扩展站点连不上时设置 `EQUITYLAKE_EXTENSION_DIR` 或 `EQUITYLAKE_EXTENSION_MIRROR`。
- **升级路线**：0.25.x 是能升级 0.24.0 及更早湖的最后一个版本系列。之后的版本只升级 0.25.0 起的湖格式；更早的湖先装 0.25.x 并完成 `cne upgrade --apply`，再继续升级。
- 新增升级到 0.25.0 页面：是否需要升级、升级前准备、步骤、每个迁移做什么、升级后需要调整的用法和出问题时怎么办。
- 新迁移 `archive-held-revisions`（`cne upgrade` 会运行，排在 `drop-generations` 之后）：仍被保留（`cne storage hold` 或案例依赖）的 0.25.0 之前的修订，各自转进湖目录里的一张表，文件链接而不复制，逐行核对一致后删除旧目录和回执；之后按修订号读取同样从湖目录读。保留解除后，湖目录的保留清理会删掉这张表。此前它们一直留在 `meta/revisions/data` 下，只能从磁盘目录读。
- **不兼容变更**：直接读 `curated/`、`derived/` 目录的外部工具请改用 `cne storage export`。升级会删除这两个目录下各数据集的文件。`[storage].publish` 不再决定发布方式（由湖自己的 `meta/storage.json` 决定），配置里保留它不会报错。
- **不兼容变更**：快照（`cne snapshot create`）改为新格式：每个数据集只存一份当前修订的文件，修订号和修订 id 写进 manifest，不再附带指针、回执和一份代目录副本（此前湖目录里的数据集在快照里存了两份）。只能对已在湖目录上的湖建快照，旧湖先运行 `cne upgrade --apply`。`cne snapshot restore` 恢复出的是能直接写入的湖目录湖，每个数据集保留原来的修订号和修订 id，研究里按 `revision_map` 固定的读取在恢复后的湖上照样读得到。0.25.0 之前做的快照仍能校验和恢复：恢复时会自动登记旧格式的修订和只有 Parquet 文件的数据集，再清理旧布局。其余欠下的迁移（有的要联网）留给 `cne upgrade`。
- **不兼容变更**：删除增量包命令 `cne snapshot delta create`、`verify`、`apply`。它逐字节比对 `curated/` 目录并读 `meta/revisions` 下的回执，这些在湖目录上都已不存在，在任何已升级的湖上都用不了；有保留登记的湖上它本来就拒绝运行。同步一个湖改用完整快照或 `cne storage export`。
- 修复：配置了有效 Tushare 令牌后，所有 Tushare 数据集的回补逐日返回 404、一行都写不进（#64）。请求改为按官方协议 POST 到 `api_url` 根地址、`api_name` 放在请求体里；此前请求 `{api_url}/{api_name}`，官方服务器对有效令牌返回 404，

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-24（19 分钟前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) `✅ 正式版` `v1.9.7`

发布时间：2026-11-24（2 小时前）｜ [查看 Release](https://github.com/black-ant/Ant-Browser/releases/tag/v1.9.7)

- 更新：支持应用内检查更新、代理选择下载、SHA256 校验与退出后安装，发布流水线同步生成更新清单。
- 更新：侧边栏新增「检测更新」入口，有可用更新时显示红色圆点。
- 修复：更新代理配置错误不再静默直连，检查与下载会明确失败。
- 修复：更新模拟状态不再粘滞，待安装重新打开失败时显示明确提示。
- 修复：重启后可以继续安装已下载的更新包，不再需要重新下载；安装包丢失时显示明确提示而不是静默隐藏。
- 修复：重复点击安装不会重复拉起安装程序。
- 修复：更新包下载失败不再残留 .part 临时文件。

---

### [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) `📝 提交` `f654cf8`

发布时间：2026-11-24（4 小时前）｜ [查看提交](https://github.com/tingaicompass/AI-Compass/commit/f654cf897702c694bd6d8e01c00e1ba23077e0ef)

AI-Compass：同步第66期前沿周报与专题目录归档

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `c896ab2`

发布时间：2026-11-24（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/c896ab26092371b92b1dedb941507a40196ff618)

搬迁 2025-10-31 ~ 11-04 五个区块到分册

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.31`

发布时间：2026-11-24（6 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.31)

# Studio 0.8.31

本版基于 `61cda7e6c1d0b7b17f6394a8c4f3822e6dd36944`，上一正式版为 `v0.8.30`。

- 部分依赖外部命令行工具的插件 Agent 会在未安装时提供安装指南，可直接从 Agent 列表打开。返回 Studio 或点击刷新后，列表会重新检查安装状态。 (#3902)
- 插件 Agent 每轮回复结束后，聊天输入区会立即刷新会话的累计 Token 用量。全局模式优先使用 Agent 报告的用量，缺少时使用估算值。 (#3905)
- 移除了打开 Studio 群聊时弹出的停用迁移提示。 (#3899)
- 添加远程设备的弹窗会适应窄窗口。删除按钮及删除、切换设备的确认弹窗会沿用 Studio 主题主色。 (#3900)
- 修复 macOS 桌面端连接服务失败后，恢复页面上的「重试」和「切换回本机（重启）」按钮可能无法点击的问题。 (#3901)
- 修复桌面内置浏览器面板隐藏后，后台截图可能变得极小或空白的问题。Studio 和插件的后台截图会沿用最近一次有效的视口尺寸。 (#3904)

本版经发版 PR #3908 合入。#3907 完整撤回了 #3906 的 Junie 图标改动。

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `5b46c4e`

发布时间：2026-11-24（5 小时前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/5b46c4ebccd3f696460bd0893e7484b0dc2301f3)

修改天机阁社工库

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202611232234`

发布时间：2026-11-23（8 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202611232234)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `3e45431`

发布时间：2026-11-24（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/3e4543195cc138068869f9de1fe7ab0287f3163d)

*（原文，翻译暂不可用）*

20261124

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `5dbd4ec`

发布时间：2026-11-23（7 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/5dbd4ecd960560172ed0578f202654b3d87b759b)

*（原文，翻译暂不可用）*

Update 2026/11/24

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `bf02808`

发布时间：2026-11-24（6 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/bf028081fd8589df5d7857fbb06abaa16c5dbfe3)

*（原文，翻译暂不可用）*

2026-11-24

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.24-8741.g12a61d1`

发布时间：2026-11-24（2 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.24-8741.g12a61d1)

*（原文，翻译暂不可用）*

Source commit: 12a61d14657a94bb6c1b5ad957593ede3bb74f85

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.24-8741.g12a61d1` | 正式版 | 2026-11-24 | 2 分钟前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-24 | 19 分钟前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.25.0` | 正式版 | 2026-11-24 | 46 分钟前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.7` | 正式版 | 2026-11-24 | 2 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-24 | 2 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.132` | 正式版 | 2026-11-24 | 3 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-24 | 3 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-24 | 4 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-24 | 4 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.481` | 正式版 | 2026-11-24 | 5 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-24 | 5 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.31` | 正式版 | 2026-11-24 | 6 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v55` | 正式版 | 2026-11-24 | 6 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-24 | 6 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `22-1.22` | 正式版 | 2026-11-24 | 6 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-23 | 7 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611232234` | 正式版 | 2026-11-23 | 8 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-23 | 9 小时前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 10 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.5` | 测试版 | 2026-11-23 | 13 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-23 | 14 小时前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 14 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-23 | 16 小时前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.23-1` | 正式版 | 2026-11-23 | 16 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.23.5-release` | 正式版 | 2026-11-23 | 17 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.1` | 正式版 | 2026-11-23 | 18 小时前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 18 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.15.0` | 正式版 | 2026-11-23 | 19 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-rs.1` | 测试版 | 2026-11-23 | 20 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-23 | 21 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-6ffc6a3` | 正式版 | 2026-11-23 | 21 小时前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.16` | 正式版 | 2026-11-23 | 21 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-11-23 | 21 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.32-beta.1` | 测试版 | 2026-11-23 | 22 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.6` | 测试版 | 2026-11-23 | 22 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc03` | 测试版 | 2026-11-23 | 22 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-23_06-13` | 正式版 | 2026-11-23 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.10` | 正式版 | 2026-11-23 | 1 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-11-23 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.1` | 正式版 | 2026-11-22 | 1 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-22 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.0` | 正式版 | 2026-11-22 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 1 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `78-12.45.1-prod.01` | 正式版 | 2026-11-22 | 1 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.21` | 正式版 | 2026-11-22 | 2 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 2 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 2 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 3 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 3 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.3` | 正式版 | 2026-11-20 | 3 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 3 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 3 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 4 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 4 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 4 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 4 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 4 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 4 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 4 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 4 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 4 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 4 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-19 | 5 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 5 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 5 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 6 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 6 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 6 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 6 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 6 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 7 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 7 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 7 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 7 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 8 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 8 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 8 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 8 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 9 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 9 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 9 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 10 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 10 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 10 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 10 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 11 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 11 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 12 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 12 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 12 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 12 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 12 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 12 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 13 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 13 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 13 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 13 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 14 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 15 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 15 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 15 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 15 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 16 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 16 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 16 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 17 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 17 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 19 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 20 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 20 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 20 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 20 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 21 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 21 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 22 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 22 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 22 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 23 天前 |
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