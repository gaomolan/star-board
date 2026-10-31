# ⭐ Star 动态看板

> 生成时间：2026-10-31 18:57:52 UTC ｜ 共 191 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（9）

### [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) `📝 提交` `0a25541`

发布时间：2026-10-31（1 小时前）｜ [查看提交](https://github.com/paipiange/nvzhuang/commit/0a25541a51dcd838ede7871b3782224e9c562374)

*（原文，翻译暂不可用）*

docs: 更新 README Star 增长趋势为动态 Star History 图表

---

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `✅ 正式版` `v1.6.6`

发布时间：2026-10-31（37 分钟前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.6)

## 简体中文

1.6.6 新增设置守护、备份与迁移，以及新装应用默认模板的后台自动套用，并改进多用户支持、界面布局和新版 Android 兼容性。可直接从 1.6.5 覆盖安装升级。

### 新增

- 新增“设置守护”（实验性功能）。修改权限时可勾选“守护此设置”，检测到设置与目标模式不一致时发出通知。检查方式可选“每小时检查”或“实时监听”，实时监听需要常驻通知。每条规则可单独开启“自动恢复”，在 24 小时内最多尝试恢复 3 次。
- 新增“备份与迁移”。可将模板、部分偏好设置、访问监测配置，以及设置守护的规则和检查方式导出为文件。导入前显示变更预览，确认后应用。备份不包含已保存的历史记录。
- 新增“安装后立即套用”。启用“自动套用到新装应用”和此选项后，Shizuku 中的常驻进程会监听应用安装并触发默认模板套用，无需手动打开 AppOpsNext。功能保持开启且 Shizuku 授权有效时，监听进程会在 Shizuku 重新启动后恢复。
- 新增主题设置，可选择跟随系统、浅色或深色。
- 新增应用列表排序，支持按名称、安装时间或更新时间排序（#19）。
- 加入对不同用户应用权限管理的支持。
- 设置守护开启时，批量套用模板可勾选“应用后守护这些设置”，为成功应用的设置添加守护规则。此选项仅适用于当前用户。

### 改进

- 改进了部分 UI 设计。
- 自动套用开启时，后台会定期检查并补处理新装应用。检查间隔设为 15 分钟，实际执行时间受系统调度影响，套用时需要 Shizuku 正在运行。允许通知后，处理结果发生变化时会发送通知。
- 在兼容的设备上，优先通过系统接口读取权限状态，读取失败时回退到文本解析。启用前会抽样比对两种方式的结果，通过比对后才启用对应的读取能力。诊断报告显示各项数据当前使用的读取方式。
- 支持从设备读取权限列表。“按权限”页面会补充显示设备上可识别、但 AppOpsNext 内置列表尚未收录的权限项，并使用系统名称显示。
- 改进权限修改失败时的提示。对于不关联运行时权限的权限项，若系统未保留所选模式，提示会说明此次修改可能受到系统或厂商策略限制。

### 修复

- 修复 Android 16 QPR2 及以上版本中“按权限”页面提示“Unexpected AppOps dump”、无法加载的问题（#13）。
- 修复 Android 16 QPR2 及以上版本中访问监测无法确认监听是否注册成功的问题。
- 修复 Android 17 中权限历史无法读取逐条访问记录的问题。Android 17 在当前使用的历史输出中不再包含汇总统计，因此依赖汇总数据的权限项（例如读取剪贴板）暂时无法显示历史记录。
- 修复 GitHub API 达到访问频率上限时检查更新失败的问题。遇到限流时，改用 GitHub 最新发布页面查询最新正式版。

<details><summary>查看原文</summary>

## English

1.6.6 adds Setting guard, Backup and migration, and background application of new app defaults. It also improves multi-user support, the interface, and compatibility with newer Android versions. It can be installed directly over 1.6.5.

### New

- Added “Setting guard” (experimental). Select “Guard this setting” when changing a permission to receive a notification if its mode differs from the target. Choose “Hourly check” or “Realtime” checking. Realtime checking requires a persistent notification. Each rule can optionally restore its target mode automatically, with at most three restore attempts per rule within 24 hours.
- Added “Backup and migration.” Export templates, selected preferences, Access monitor configuration, and Setting guard rules and check mode to a file. Imports show a preview of the changes before confirmation. Backups do not include saved history records.
- Added “Apply right after install.” When both “Automatically apply to new apps” and this option are enabled, a persistent Shizuku process watches for app installations and triggers application of the default template. There is no need to open AppOpsNext manually. The watcher resumes after Shizuku restarts, provided the feature remains enabled and Shizuku authorization is still valid.
- Added a theme selector with “Follow system,” “Light,” and “Dark” options.
- Added app list sorting by name, installation time, or update time (#19).
- Added support for managing app permissions across different users.
- When Setting guard is enabled, selecting “Guard these settings after applying” during a batch template operation adds guard rules for settings that were applied successfully. This option is available only for the current user.

### Improved

- Improved parts of the UI design.
- When automatic application is enabled, periodic background checks handle new apps that have not yet been processed. The interval is set to 15 minutes, but actual timing depends on system scheduling. S

</details>

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.323b`

发布时间：2026-10-31（4 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.323b)

*（原文，翻译暂不可用）*

改进备份与恢复流程的临时文件管理，完善取消和异常中断处理，提升运行稳定性。建议更新至最新版本。

Improved temporary-file management in backup and restore operations, including cancellation and interruption handling.

### 更新方式说明

本次为 **1.0.323b 补丁**，沿用 **1.0.323** 的数字版本号。现有应用内“检查更新”按数字版本比较，因此已安装 **1.0.323** 的用户不会收到本次补丁提示。请从本页面下载适合设备架构的 APK 并直接覆盖安装，**无须先卸载原应用**。

本次安装包的完整版本号为 **1.0.323-26103112-99**；安装后显示这个版本号即为本次补丁包。

### Update notice

This is the **1.0.323b patch**, which keeps the numeric version **1.0.323**. The existing in-app update check compares numeric versions, so users already on **1.0.323** will not receive an update prompt for this patch. Download the APK for your device architecture from this release and install it over the existing app, **without uninstalling first**.

The APK's full version is **1.0.323-26103112-99**, which identifies this patch build.

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.12.4`

发布时间：2026-10-31（2 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.12.4)

**简体中文** · English

- **修复 macOS 长截图闪退**：在 macOS 上框选区域点「长截图」后，程序会在读取第一帧画面时直接退出（#39）。现在改为整屏读取画面后在本地裁出选区，系统采集接口出错时给出提示，不再让程序退出；采集过程分阶段记入诊断日志，万一仍然失败，可以直接看出停在哪一步。
- **修复 macOS 保存位置错误**：在 macOS 上保存项目、带批注图片、调整效果或原图时，保存对话框曾打开在磁盘根目录，保存必然失败。现在默认落在「文稿」或「图片」文件夹。

---

<details><summary>查看原文</summary>

## English

- **Fix a macOS long-capture crash**: on macOS, starting a scrolling capture and reading the first frame could close the app (#39). The frame is now read for the whole display and the selection is cropped locally, and an error from the system capture interface is reported instead of ending the process. Each stage of the capture is written to the diagnostics log, so a remaining failure shows exactly where it stopped.
- **Fix macOS save locations**: saving a project, an annotated image, a layout preview or the original image opened the dialog at the root of the file system, where the write always failed. Suggestions now start in Documents or Pictures.

* fix: 长截图改为整屏采集后本地裁剪，修复读第一帧时闪退（#39）并发布 0.12.4

</details>

---

### [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) `✅ 正式版` `v0.21.0`

发布时间：2026-10-31（2 小时前）｜ [查看 Release](https://github.com/rootSunc/CNEquity/releases/tag/v0.21.0)

**修订改为硬链接并默认只留 5 代，验收只看核心数据集**

CNEquity 0.21.0 已发布至 PyPI。开源 A 股本地数据湖，用于量化研究、回测与 AI Agent。

```bash
python -m pip install --upgrade cnequity==0.21.0
```

- **升级步骤：** `pip install -U cnequity` 后重启 `cne serve` 和已在运行的 `cne mcp`。`share_structure` 升到 schema 版本 2，新增可空列 `float_a_shares`（见下文）；已有行为空，按窗口 `cne backfill share_structure` 补，不为这一列做迁移。`economic_calendar` 也升到 schema 版本 2：历史从“只能积累快照”改为可以回补，并新增可空列 `indicator_code`、`withdrawn`；已有行不用改写，缺的日子用 `cne backfill economic_calendar` 补，说明见 `contracts/migrations/0.21.0/economic_calendar.md`。旧湖运行 `cne migrate` 预览、再 `cne migrate --apply`，补齐本版三步：`delist-dates`、`bar-listing-window`、`financial-comparatives`。升级后第一次 `cne backfill` 或 `cne run daily` 会删掉每个数据集第 5 代以前、没有 hold 的代目录；要留住更老的代，先 `cne storage hold`，或把 `[storage.retention].keep_generations` 设为 `0`。`extends = "builtin"` 的配置里，尽力而为档默认不再调度，要继续采集就在 `[datasets] best_effort` 列出，或写 `["all"]`；完整展开的旧配置行为不变。`financial_statement_items` 和 `share_structure` 进入默认 core 组，完整展开的旧配置运行 `cne config upgrade`。自定义了 `corporate_actions` 主备源的配置，把通达信改为主源、东财改为备源。读取收据里 `coverage.gaps` 整份列表的脚本改读 `sample` 或数据集状态。`list_datasets()` 多了 `support` 和 `enabled` 两列。
- 通达信除权除息记录里的金额和比例不再带着单精度浮点尾巴：这些数是 float32，转成双精度后会多出不超过 4e-8 的误差（0.42 变成 0.41999998688697815，3.348 变成 3.3480000495910645）。写入前按四舍五入收到 6 位小数，每 10 股的分红、送转、配股再除以 10；配股价和份额折算比例同样收到 6 位小数。下次日更和每周复扫会把因此变化的行重写一次。
- 每次发布新版本不再整份复制未变化的分区：新一代与上一代以硬链接共享这些文件，并沿用已记录的校验和，只有本次变化的分区写入新文件。此前在 Linux（ext4 等不支持写时复制的文件系统）上，`daily_bars` 每补一批就新增一份约 87MB 的完整副本（#54）。文件系统不支持硬链接时照旧复制。快照和增量包仍把这些文件复制成独立副本，不把硬链接带出数据湖。
- `cne run clean` 在交互终端里预览之后分两次询问，默认都不删。第一次只删超出保留数的历史版本，第二次只删已经合并且不在使用中的 staging。正在使用的一代、hold、收据不能用的代、正在运行或被锁住的 staging、orphan、未合并的 run、来源快照和日志都不删。回补和日更不会删 staging，也不会删当前正在使用的一代。`--dry-run`、管道和定时任务不提问。`cne storage apply --phase purge` 仍然不能绕过网页确认。
- 磁盘放不下这次发布时，回补会说明缺多少空间，而不是只退出 1：发布前按“这次要新写的文件 + 1MB 收据余量”和磁盘剩余比较，不够就报 `DiskSpaceError`，并删掉写了一半的代。硬链接沿用的文件不计入需要的空间。写入中途空间耗尽同样报这个错，并清掉未发布的代。`cne storage inspect` 的每一代增加 `exclusive_bytes`，表示删掉这一代能腾出的字节，和其他代共享的硬链接不计（#54）。
- 回补和日更之后只保留每个数

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `b376cb0`

发布时间：2026-10-31（3 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/b376cb0f6a1ad79faf61bf733a1347f32f92c906)

*（原文，翻译暂不可用）*

添加 jev-subtitle-translator：开源 LLM SRT 字幕翻译与质检工具 (#1714)

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `afff2ed`

发布时间：2026-10-31（4 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/afff2ed51a87556adad309c4eb35182d1db4a6a8)

*（原文，翻译暂不可用）*

20261031

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.10.31-8514.3afc108`

发布时间：2026-10-31（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.10.31-8514.3afc108)

*（原文，翻译暂不可用）*

Source commit: 3afc108d0bf486930037d615a4cd29f16a98e9d4

---

### [gkd-kit/gkd](https://github.com/gkd-kit/gkd) `🧪 测试版` `v1.13.0-beta-4`

发布时间：2026-10-31（2 小时前）｜ [查看 Release](https://github.com/gkd-kit/gkd/releases/tag/v1.13.0-beta-4)

# 更新内容

- 支持在规则组弹窗中查看最近一次触发的精确时间
- 完善匹配诊断中的无障碍事件与节点摘要关联，方便追踪节点来源
- 调整工作模式切换时机，切换应用后再交接服务
- 修复部分仅产生内容变化事件的窗口识别问题
- 完善无障碍服务启用流程与开机恢复
- 修复透明悬浮窗保活因窗口令牌失效而无法添加的问题
- 修复可编辑排序列表的数据同步问题
- 统一页面加载提示，保留加载失败的具体错误信息

## 更新方式

- GKD - 设置 - 关于 - 检测更新
- 下列方式之一

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 37 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.10.31-8514.3afc108` | 正式版 | 2026-10-31 | 1 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-10-31 | 1 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.21.0` | 正式版 | 2026-10-31 | 2 小时前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0-beta-4` | 测试版 | 2026-10-31 | 2 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.4` | 正式版 | 2026-10-31 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-10-31 | 3 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.323b` | 正式版 | 2026-10-31 | 4 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-10-31 | 4 小时前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.1` | 正式版 | 2026-10-31 | 5 小时前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 5 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.2-beta.6` | 测试版 | 2026-10-31 | 5 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.11` | 正式版 | 2026-10-31 | 6 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-10-31 | 6 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 6 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-10-31 | 7 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-10-31 | 12 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 12 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 13 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `72-12.39.0-prod.01` | 正式版 | 2026-10-31 | 14 小时前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 15 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-10-31 | 17 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.3.17` | 正式版 | 2026-10-31 | 18 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-10-31 | 18 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-10-30 | 19 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202610302234` | 正式版 | 2026-10-30 | 20 小时前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.145` | 正式版 | 2026-10-30 | 21 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.1` | 正式版 | 2026-10-30 | 23 小时前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.5-preview.1` | 测试版 | 2026-10-30 | 1 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-10-30 | 1 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.3-released` | 正式版 | 2026-10-30 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-10-30 | 1 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1802` | 测试版 | 2026-10-30 | 1 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.3.4` | 正式版 | 2026-10-30 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.3` | 正式版 | 2026-10-30 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-10-30 | 1 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.72.3` | 正式版 | 2026-10-29 | 1 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 2 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-10-29 | 2 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3012` | 测试版 | 2026-10-29 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.10.29-1` | 正式版 | 2026-10-29 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-10-28 | 3 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 3 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-10-28 | 3 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-10-28 | 3 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.10.0` | 测试版 | 2026-10-27 | 4 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 4 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 4 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 4 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 4 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.0-beta.1` | 测试版 | 2026-10-27 | 4 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta03` | 测试版 | 2026-10-26 | 4 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `3-1.1.1` | 正式版 | 2026-10-26 | 5 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 5 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.3` | 正式版 | 2026-10-26 | 5 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 5 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-10-26 | 5 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.5.0` | 正式版 | 2026-10-26 | 5 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 5 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.46` | 正式版 | 2026-10-25 | 5 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 5 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.3` | 测试版 | 2026-10-25 | 6 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 6 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 6 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 6 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 7 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.2` | 正式版 | 2026-10-24 | 7 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 7 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.0` | 正式版 | 2026-10-23 | 8 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 9 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.7` | 正式版 | 2026-10-22 | 9 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.2` | 正式版 | 2026-10-22 | 9 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 10 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-8b7ec40` | 测试版 | 2026-10-21 | 10 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `macos-source-runtime-39523784335-3` | 正式版 | 2026-10-21 | 10 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 11 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.0.0` | 测试版 | 2026-10-20 | 11 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.7.1` | 正式版 | 2026-10-18 | 13 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 13 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v6.5.2` | 正式版 | 2026-10-16 | 15 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 15 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 15 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 16 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 16 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 17 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-10-14 | 17 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.0.9` | 正式版 | 2026-10-12 | 19 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-10-11 | 20 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 21 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.8` | 正式版 | 2026-10-09 | 22 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 23 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 23 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-10-07 | 23 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v1.43.1` | 正式版 | 2026-10-07 | 24 天前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 26 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 26 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.0` | 正式版 | 2026-10-04 | 26 天前 |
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