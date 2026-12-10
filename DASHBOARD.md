# ⭐ Star 动态看板

> 生成时间：2026-12-10 05:23:04 UTC ｜ 共 227 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（23）

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-12-10（1 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：9c3d013531de 之前
提交：9c3d013531de01f47d535198026a241f206ed2d9

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-9c3d013531de
Commit: 9c3d013531de01f47d535198026a241f206ed2d9

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.511`

发布时间：2026-12-10（2 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.511)

## 路由器更新

- 修复关闭 IPv6 时部分节点与自建订阅域名不可达的问题：
  - 路由器关闭 IPv6（`ipv4_only`）时，保持局域网客户端 DNS 仅解析 IPv4，但节点服务器与 WireGuard 端点域名解析改为优先 IPv4 并支持回退 IPv6（`prefer_ipv4`），同步覆盖内核配置、节点探测与 DNS 诊断；
  - 订阅导入、配置生成与分享导出自动清洗 TLS `server_name` 与 XHTTP `download-settings.servername` 尾部误带的 `:端口` 后缀，避免 SNI 校验失败；
  - 全量部署配置或跨内核切换（`sing-box` ↔ `mihomo`）完成后自动刷新本地 DNS 缓存（`dnsmasq` 与内核缓存），减少改配置后旧解析残留。
- 目标分流与共享地区分流规则编辑新增域名格式化按钮：
  - 支持对域名后缀、完整域名与关键词规则一键提取清洗域名，并识别常见二级公共后缀避免误截断。

本次仅更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box 1.14.4-openbox-68` 与 `mihomo v1.19.34-openbox.29` 双内核，Geo 快照 `da831ff5`，附 x64 / arm64 Docker 离线镜像包）；客户端未更新，仍沿用 `0.1.457.1` 正式版。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `ext-v1.5.0`

发布时间：2026-12-10（4 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/ext-v1.5.0)

- **侧面板取代了 DevTools 面板。** 单击任何页面上的 Impeccable 图标即可直接在 Chrome 侧面板中运行检查。

- **统一检查列表。** 从一个面板运行倾斜、聚焦（模糊和单色）、对齐（边缘和光学对齐）和本地视觉热图检查，并为您的编码代理提供页面覆盖和一键复制。

- **更清晰的本地检测。** 检查现在检查开放的阴影根，添加散乱、不平衡标题和硬偏移阴影规则，将重复的低对比度和嵌套卡结果与计数分组，并取消布局转换规则。

- **跨路线和更新进行可靠的检查。**对齐等待路线转换绘制，在打开的页面上重新加载扩展后倾斜轮廓工作，工具栏图标使用更新的完美标记。

<details><summary>查看原文</summary>

- **Side panel replaces the DevTools panel.** Click the Impeccable icon on any page to run checks directly in Chrome's side panel.

- **Unified Check list.** Run Slop, Focus (blur and monochrome), Align (edge and optical alignment), and local visual Heat map checks from one panel, with page overlays and one-click copy for your coding agent.

- **Sharper local detection.** Checks now inspect open shadow roots, add straggler, unbalanced-heading, and hard-offset-shadow rules, group repeated low-contrast and nested-card findings with counts, and retire the layout-transition rule.

- **Reliable checks across routes and updates.** Align waits for route transitions to draw, Slop outlines work after extension reloads on open pages, and the toolbar icon uses the updated Impeccable mark.

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `8e30d45`

发布时间：2026-12-09（6 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/8e30d4567f678cff182e578d31b34b53bb489f68)

同步引擎

---

### [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) `✅ 正式版` `backup-2026-12-10_04-51`

发布时间：2026-12-10（32 分钟前）｜ [查看 Release](https://github.com/HenryChiao/MIHOMO_YAMLS/releases/tag/backup-2026-12-10_04-51)

*（原文，翻译暂不可用）*

##  Auto Backup
>  **Time:** 2026-12-10_04-51
>  **This release contains configs from:** THEYAMLS, THEINI, THEOPENCLASH

###  YAML 配置目录 (THEYAMLS)
| Path | Size |
| :--- | :--- |
| `Smart_Mode/echs-top/mihomo_smart.yaml` | 15.1 KB |
| `Smart_Mode/liandu2024/clash-all-fallback-smart.yaml` | 18.2 KB |
| `Smart_Mode/liandu2024/clash-all-smart.yaml` | 15.1 KB |
| `Smart_Mode/liandu2024/clash-fallback-smart-std.yaml` | 17.7 KB |
| `Smart_Mode/HenryChiao/MihomoSmartAIO.yaml` | 30.2 KB |
| `Smart_Mode/HenryChiao/MihomoSmartProMax.yaml` | 23.6 KB |
| `Smart_Mode/HenryChiao/MihomoSmartProPlus.yaml` | 24.1 KB |
| `Smart_Mode/HenryChiao/THESmart.yaml` | 37.3 KB |
| `Smart_Mode/HenryEdited/MihomoSmartConfig.yaml` | 31.0 KB |
| `Smart_Mode/edison/OneSmartProMCX.yaml` | 37.9 KB |
| `Smart_Mode/qichiyuhub/smart.yaml` | 13.7 KB |
| `Smart_Mode/666OS/OneSmart_Config.yaml` | 20.1 KB |
| `Smart_Mode/666OS/OneSmart_Lite_Config.yaml` | 12.4 KB |
| `Smart_Mode/gogyt/GeoSmart.yaml` | 45.6 KB |
| `Smart_Mode/gogyt/RuleSmart.yaml` | 53.6 KB |
| `Mobile_Modules/AkashaProxy/config.yaml` | 32.6 KB |
| `Mobile_Modules/ClashMix/config.yaml` | 5.6 KB |
| `Mobile_Modules/Surfing/config.yaml` | 18.9 KB |
| `Mobile_Modules/BoxProxy/config.yaml` | 4.2 KB |
| `Official_Examples/Metacubex/geox_config.yaml` | 5.1 KB |
| `Official_Examples/Metacubex/rule-set_config.yaml` | 7.7 KB |
| `General_Config/YiXuanZX/mihomo.yaml` | 6.2 KB |
| `General_Config/SHICHUNHUI88/Clash-Airport.yaml` | 17.5 KB |
| `General_Config/SHICHUNHUI88/us_la.yaml` | 18.5 KB |
| `General_Config/lvbibir/mihomo.yaml` | 15.7 KB |
| `General_Config/bgpeer/Clashmi-fx.yaml` | 19.6 KB |
| `General_Config/bgpeer/Clashmi.yaml` | 20.3 KB |
| `General_Config/echs-top/mihomo.yaml` | 14.6 KB |
| `General_Config/liandu2024/clash-all-fallback.yaml` | 17.2 KB |
| `General_Config/liandu2024/clash-fallback-all.yaml` | 18.6 KB |
| `General_Config/liandu2024/clash-fallback-dialer.yaml` | 16.3 KB |
| `General_Config/liandu2024/clash-fallback-std.yaml` |

---

### [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) `✅ 正式版` `15.0.r1151`

发布时间：2026-12-09（13 小时前）｜ [查看 Release](https://github.com/HmnDev-Tech/shevery/releases/tag/15.0.r1151)

## 变化

- 通过同时写入进程 ID 和换行符，修复了 ColorOS 和 KernelSU 上报告的根启动挂起问题 (#417)。
- 修复了 Stealth APK 中的自定义启动器名称 (#418) 并更正了主题启动器图标 (#413)。
- 改进了 ADB 发现和启动恢复，并添加了对无头系统用户模式 ​​(HSUM) 的支持 (#416)。
- 通过兼容性存根改进了 Dhizuku 权限转发，验证了已安装调用者的授权，并加强了 Binder 权限检查。
- 添加了运行时权限管理器，恢复了设备所有者设置控件，并引入了重新设计的日志屏幕。
- 扩展了简体中文和繁体中文翻译 (#411) 并更新了波斯语、俄语和哈萨克语翻译。
- 将 Kotlin 更新至 2.5.0，将 Coil 更新至 3.7.0，以及用于 ADB 和 APK 处理的 Rust 依赖项。

**完整变更日志：** https://github.com/HmnDev-Tech/shvery/compare/15.0.r1102...15.0.r1151

<details><summary>查看原文</summary>

## Changes

- Fixed a root startup hang reported on ColorOS and KernelSU by writing the process ID and newline together (#417).
- Fixed custom launcher names in Stealth APKs (#418) and corrected the themed launcher icon (#413).
- Improved ADB discovery and boot recovery, and added support for Headless System User Mode (HSUM) (#416).
- Improved Dhizuku permission forwarding through the compatibility stub, validated grants against the installed caller, and tightened Binder permission checks.
- Added a runtime Permission Manager, restored Device Owner settings controls, and introduced a redesigned Logs screen.
- Expanded Simplified and Traditional Chinese translations (#411) and updated Farsi, Russian, and Kazakh translations.
- Updated Kotlin to 2.5.0, Coil to 3.7.0, and the Rust dependencies used for ADB and APK processing.

**Full changelog:** https://github.com/HmnDev-Tech/shevery/compare/15.0.r1102...15.0.r1151

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.11.3`

发布时间：2026-12-09（7 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.11.3)

## 特点

- **分手需要化学反应**（#679，文档#680）。当分手被接受并且状态转移到“前”时，无论在哪条路径上，相同的写入都会使化学线落在第 -1 层的中间（“亲密”和“紧张”均为“-0.075”）。已经低于“0”的分数将保留，并且债券不会受到影响。移动的一个“关系”事件携带增量和两个状态快照。请参阅分手的成本。
- **前关系**（#679）。虽然状态为“ex”，但该对的关系名称来自其自己的 3 × 4 表：从“severed_ex”到“mending_ex”的 12 个键。回复提示会阅读它并获得一行关于她与前任的关系；关联快照的“composed_relation”报告 ex 键。
- **四个共同行动** (#679)：`farm_together`、`catch_fish_together`、`catch_fish_naked_together`（自然主义团体）和`seafood_together`（一种习惯行动，如`bbq_together`）。
- **三个社交活动** (#679)：“挑战”/“赌注”系列中的“play_mahjong”、“play_poker”和“challenge_cooking”。没有放置任何东西，拒绝也不会掉落任何东西；两场比赛在裁判面前滚动“下注”键。
- **角色卡 1.6.2**（#678，文档#680）。 `spec_version` `"1.6.2"` 被接受；卡片页面为 docs/eros-character/eros-character-v1.6.2.md。
  - **另外三十七个世界**，总共六十五个：“巫师学校”、“高级幻想”、“技术统治”、“文人”、“剧变”、“战争蹂躏”、“重建”、“外星人到来”、“上传”、“创造黎明”、“卡片决斗列表”、“烹饪决斗”、“淹没世界”、 `土地`、`稀树草原`、`不可思议的力量`、`艺术家`、`哲学家`、`科学家`、`经济学家`、`黑暗时代`、`永恒之夜`、`永恒的白天`、`冰雪奇缘`、`动漫`、`雨林`、`harmony_ru`、`harmony_dao`、`harmony_fo`、`爆发`、 `survival_crisis`、`body_cult`、`ai_rule`、`last_train`、`boom_years`、`simulation`、`arabian_nights`。
  - **四个世界规则：** “爆发”将缺失的“卫生”读取为“真实”； “boom_years”将“loves_money”读取为“true”，除非卡片上写的是“false”；

<details><summary>查看原文</summary>

## Features

- **A break-up costs chemistry** (#679, docs #680). When a break-up is accepted and the status moves to `ex`, on either path, the same write lands the chemistry line in the middle of tier −1 (`intimacy` and `tension` both `−0.075`). A score already below `0` stays, and bond is untouched. The one `relationship` event of the move carries the deltas and the two state snapshots. See What a break-up costs.
- **The ex relations** (#679). While the status is `ex`, the pair's relation name comes from a 3 × 4 table of its own: twelve keys from `severed_ex` to `mending_ex`. The reply prompt reads it and gains one line on how she is with an ex; the affinity snapshot's `composed_relation` reports the ex key.
- **Four together actions** (#679): `farm_together`, `catch_fish_together`, `catch_fish_naked_together` (naturism group) and `seafood_together` (a habit action, as `bbq_together`).
- **Three social actions** (#679): `play_mahjong`, `play_poker` and `challenge_cooking`, of the `challenge` / `bet` family. Nothing is placed and a refusal drops nothing; the two games roll the `bet` key before the judge.
- **Character card 1.6.2** (#678, docs #680). `spec_version` `"1.6.2"` is accepted; the card page is docs/eros-character/eros-character-v1.6.2.md.
  - **Thirty-seven more worlds**, sixty-five in all: `wizard_school`, `high_fantasy`, `technocracy`, `literati`, `upheaval`, `war_torn`, `rebuilding`, `alien_arrival`, `uploaded`, `dawn_of_creation`, `card_duelists`, `cooking_duels`, `drowned_world`, `agrarian`, `savanna`, `uncanny_powers`, `artists`, `philosophers`, `scientists`, `economists`, `dark_age`, `eternal_night`, `eternal_day`, `frozen`, `anime`, `rainforest`, `harmony_ru`, `harmony_dao`, `harmony_fo`, `outbreak`, `survival_crisis`, `body_cult`, `ai_rule`, `last_train`, `boom_years`, `simulation`, `arabian_nights`.
  - **Four world rules:** `outbreak` reads an absent `hygienic` as `true`; `boom_years` reads `loves_money` as `true` unless the card writes `false`;

</details>

---

### [morluto/rea](https://github.com/morluto/rea) `✅ 正式版` `rea-agents-7.1.0`

发布时间：2026-12-09（5 小时前）｜ [查看 Release](https://github.com/morluto/rea/releases/tag/rea-agents-7.1.0)

## 7.1.0 (2026-12-09)

### 亮点

- 大结果适合代理可以读取的内容。当完整结果太大时，PE 导入和资源以及 Debian 软件包清单会返回摘要，并且在其字节预算内有更多视图页面。超预算摘要及其交付事实在结构化结果和文本中一起到达，因此无论客户转发哪一个，代理都可以看到它们。
- 失败告诉代理下一步该做什么。每个错误都有一个“retry_class”，代码遵循实际原因，并限制拒绝表明请求需要多少。
- 进一步分析原始固件。对未知 blob 的可能 CPU、字节顺序和加载地址进行排名。查找跨九个指令集的内存映射 I/O 访问并对特权硬件指令进行分类。阅读更多向量表、MCUboot 映像和 ESP32 映像。
- 查看 .NET 应用程序内部：嵌入式资源、WPF BAML 文档、编译到程序集中的 protobuf 架构以及枚举和 GUID 文字。
- 在 Ghidra 中搜索分析指令并调整其分析器选项。识别 Nim、Zig、Haskell、OCaml 和 D 版本，并从 Rust 库恢复 UniFFI 接口。在 Windows 上，观察应用程序的 UI 并对正在运行的进程进行采样而不对其进行更改。
- 离线检查更多格式，包括 Unix `ar` 存档、Flash SWF 文件、Android 超级映像、Windows 事件日志、PyTorch 检查点（无需解包）、Game Boy 和 PlayStation 可执行文件以及 MetaTrader 程序。
- 设置更容易遵循。它用简单的语言解释其变化，预先选择它找到的代理，命名下一步，并在没有准备好时建议添加分析工具。 `npx rea-agents@latest setup` 在 npm 清除其 npx 缓存后修复注册。

### 变化

- 使用“REA_GHIDRA_ANALYZER_OPTIONS”设置 Ghidra 分析器子选项，这是一个由分析器和选项名称键入的 JSON 对象。在设置任何值之前，都会根据 Ghidra 为程序注册的选项检查每个值。 #18432 莫鲁托/rea#18239。谢谢@gen

<details><summary>查看原文</summary>

## 7.1.0 (2026-12-09)

### Highlights

- Large results fit what the agent can read. PE imports and resources and Debian package inventories return a summary when the complete result is too large, and many more views page within their byte budget. An over-budget summary and its delivery facts arrive together in both the structured result and the text, so the agent sees them whichever one its client forwards.
- Failures tell the agent what to do next. Each error has one `retry_class`, codes follow the actual cause, and limit refusals state how much the request needs.
- Analyze raw firmware further. Rank likely CPUs, byte orders, and load addresses for an unknown blob. Find memory-mapped I/O accesses across nine instruction sets and classify privileged hardware instructions. Read more vector tables, MCUboot images, and ESP32 images.
- Look inside .NET applications: embedded resources, WPF BAML documents, protobuf schemas compiled into the assembly, and enums and GUID literals.
- Search analyzed instructions in Ghidra and tune its analyzer options. Identify Nim, Zig, Haskell, OCaml, and D builds, and recover UniFFI interfaces from Rust libraries. On Windows, observe an app's UI and sample a running process without changing it.
- Inspect more formats offline, including Unix `ar` archives, Flash SWF files, Android super images, Windows event logs, PyTorch checkpoints (without unpickling), Game Boy and PlayStation executables, and MetaTrader programs.
- Setup is easier to follow. It explains its changes in plain words, preselects the agents it finds, names the next step, and suggests the analysis tool to add when none is ready. `npx rea-agents@latest setup` repairs a registration after npm clears its npx cache.

### Changes

- Set Ghidra analyzer sub-options with `REA_GHIDRA_ANALYZER_OPTIONS`, a JSON object keyed by analyzer and option name. Every value is checked against the options Ghidra registered for the program before any is set. #18432 morluto/rea#18239. Thanks @gen

</details>

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.334`

发布时间：2026-12-10（2 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.334)

# Monica Android 1.0.334 · Hanekawa Tsubasa

发布日期 / Released: 2026-12-10

## 中文

### 跨库移动与复制

- **确认哪些内容能带走**：目标库不能完整保存内容时，可在写入前按条目查看并选择；后来发现的损失需要重新确认。确认弹窗遵循防截图设置。复制始终保留原件；移动时若源库已锁定、条目已变或绑定无法保留，不会删除受影响的原件。中途取消会停止后续删除，结果分别列出已删和保留的数量；恢复不完整时会提示重新检查（PR #201）。
- **本地密码与 Bitwarden 往返**：emoji 图标可加密同步，在另一台设备的 Monica 中还原；上传的图片图标仍会提示不兼容。绑定笔记可选带一份加密副本，原笔记留在本地。移回时可恢复绑定，不覆盖后来修改的笔记。带图片、附件或过大的笔记不会作为残缺的副本上传。服务器已完整确认的密码可以直接移回，否则会提示先同步。
- **批量操作与附件**：移入免费 Bitwarden 账号时，带附件的密码只复制条目，原件和文件留在源库，同批其他可转移条目照常处理。如果选中了带图片或附件的独立笔记，转往 Bitwarden 会先说明原因，整批不写入。笔记和验证码只在目标写入成功后计数；复制验证码到 KeePass 会保留所选分组。两个 Bitwarden 账号之间请先复制，确认目标已同步后再删原件。
- **KeePass 与 MDBX**：批量复制保留目标能存储的自定义字段、空值和保护标记。独立本地密码可连同历史移入可写的内部 KeePass 库，读回核对后才删除原件。原生 KeePass 历史不在转换范围内；无法保留的重复字段、保留名称、插件字段或原生引用会阻止相应操作。MDBX 跨库复制可处理多层本地密文；将已归档条目移到 Monica 分类时，失败或取消会恢复未移走条目的归档状态。

### Bitwarden、备份与解锁

- **同步与重试**：普通登录条目有自定义字段不可读时，会提示并同步已验证的部分，保留原密文与本地修改，暂停该条目上传（PR #198）。单条失败不再阻断其他可读条目，也不会更新上次成功时间。上传和确认使用同一已验证账号；新建登录的回执未齐或匹配不唯一时不会重复创建，服务器账号不符时需重新登录（PR #202）。
- **加密格式**：支持 Type 7（XChaCha20-Poly1305、XAES-256-GCM）和第 1 版整条加密的登录、笔记、卡片、身份及 SSH 密钥。编辑保留原格式和未知数据；旧 Type 2 继续可用，重新加密后也能匹配密码历史和删除回执。不会自动转换密码库或升级账号安全状态。无法完整保留的整条记录不能复制或跨库移动，但仍可移到同一账号的其他文件夹。
- **WebDAV 与文件夹备份**：可直接备份到所填的 WebDAV 地址，也可指定子目录。修复了特殊字符、IPv6 地址和目录大小写问题；旧配置保留默认目录（PR #197）。备份页适配宽屏、大字号和从右到左的布局。修改 KeePass WebDAV 地址或凭据后，下次连接从根目录开始，旧目录和待确认操作会清除。Android 8、9 会先确认已在所选目录新建文件，再写入备份内容。
- **本地主密码**：继续使用 PBKDF2-SHA256（60 万次）。旧版 10 万次凭据在成功解锁后升级，原数据密钥和记录密文不变。移除了未发布的本地 Argon2id 格式；备份、KeePass 和 Bitwarden 的加密格式不受影响。

### 密码详情与编辑

- **多账号条目**：本地或已解锁的 Bitwarden 条目详情完整载入后，点编辑即可输入，验证码从第一帧就显示在所属账号下。可在来源核对通过后保存，核对不会覆盖刚输入的内容。详情与编辑往返沿用列表进入详情的淡入淡出和轻微缩放；取消返回时账号和验证码保持原位。需要重新读取时，标题栏会显示进度。
- **密码与图片附件**：长密码平滑展开，点隐藏立即收起；密码和验证码共用点按菜单。图片附件解码完成就显示，不再先闪出灰色图标，也没有额外的等待动画。同一前台会话再次打开本地密码时，可直接显示未变的缩略图。
- **二维码与扫码**：详情里可在同一面板切换二维码和条形码。编辑二维码时可从「添加内容」加入笔记、证件和账单地址，已保存的内容仍直接显示。普通、通行密钥和 Steam 扫码共用取景框和操作区，横屏可用侧栏选择操作。
- **笔记、生成器与导入**：笔记编辑和预览切换更平滑，全屏控件更易点按。修复密码生成器弹层接近全屏时下拉反复回跳；导入页移除了常驻提示卡和文件选择框描边。

### 自动填充与验证

- **身份与银行卡填充**：「身份填充增强」默认关

<details><summary>查看原文</summary>

## English

### Moving and copying between vaults

- **Review what each entry can carry.** If a destination cannot store everything, review the affected fields before writing. A newly detected loss needs fresh approval. The dialog respects screenshot protection. Copies keep the source. A locked vault, a changed entry or a link that cannot be preserved prevents removal of the affected original. Cancelling stops further deletions. The result counts originals removed and retained and flags any incomplete recovery (PR #201).
- **Local logins and Bitwarden.** Emoji icons sync in an encrypted field and can be restored in Monica on another device; uploaded image icons still trigger a warning. You can include an encrypted copy of a linked note. The original stays local, and restoring the link on return does not overwrite a note edited since the transfer. Notes with images or files, or too large to fit, are never uploaded as partial copies. You can move the login back once the server confirms the full record; otherwise Monica asks you to sync first.
- **Batches and attachments.** Moving a login with attachments to a free Bitwarden account copies the login without files and leaves the original and files in place. Other eligible items continue. Selecting a separate note with images or files for transfer to Bitwarden stops the batch with an explanation before writing. Notes and authenticators count only after the destination write; KeePass authenticator copies use the selected group. Between Bitwarden accounts, copy first and verify sync before deleting the original.
- **KeePass and MDBX.** Batch copies keep custom fields the destination can store, including empty values and protection flags. A standalone local login can carry its history into a writable internal KeePass file; Monica reads it back before removing the source. This does not convert native KeePass history. KeePass operations stop if they cannot preserve duplicate, reserved or plugin fields or native references. Po

</details>

---

### [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) `✅ 正式版` `v4.30.4`

发布时间：2026-12-09（13 小时前）｜ [查看 Release](https://github.com/AstrBotDevs/AstrBot/releases/tag/v4.30.4)

## [4.30.4] - 2026-12-09

v4.30.0 中包含大量更新。如果你正在从 v4.30.0 之前的版本升级，建议先查看 v4.30.0 更新日志。

v4.30.0 introduced many updates. If you are upgrading from an earlier version, we recommend reading the v4.30.0 release notes first.

## v4.30.3 → v4.30.4

### 插件与扩展

- 提供插件间服务调用的能力。支持注册服务、按需调用、组件依赖注入，以及插件卸载和重载时的服务失效与自动重新绑定等功能，详见插件间服务调用文档。 (#11686)
- 插件可在 `metadata.yaml` 中按 `author/plugin_name` 声明依赖及 PEP 440 版本范围；按依赖顺序初始化，检查缺失、禁用、版本不兼容与循环依赖，并保护正在使用服务的插件免受依赖卸载或不兼容更新影响，详见插件依赖声明文档。 (#11687)
- 插件配置新增嵌入、重排序和判断模型选择器，只列出对应类型中已启用的实例，无需手动复制提供商 ID，详见模型选择器文档。 (#11681)
- 在导入插件前补齐缺失依赖；将 pip 安装移至独立 Python 子进程，协调依赖安装与插件导入，避免 pip 26.x 的导入阻断和安装后持续警告。 (#11554, #11589)

### Agent、会话与模型

- 修复专职子代理声明的工具不在父代理当轮工具集中时无法解析的问题，保留既有工具权限边界。 (#11575)
- 修复空 @ 唤醒后追加消息丢失的问题，并在处理空 @ 时遵循 LLM 唤醒前缀设置。 (#10940, #9890)
- 修复保存消息对时丢失临时消息标记的问题。 (#11410)
- 限制注入上下文的工具结果图片大小及每批图片总量，保留磁盘原图，并避免并发图片缓存文件名冲突；多模态上下文压缩失败时可重试纯文本压缩。 (#11758)
- 修复 Gemini 工具 Schema 包含 `anyOf` 时丢失对象类型与属性的问题。 (#11030)
- 修复 OpenAI 自定义参数中误嵌套 `extra_body` 导致请求异常的问题，并处理响应内容解析时 `ast.literal_eval` 抛出的 `TypeError`。 (#11615, #11080)
- 跳过空且无签名的思考内容；完善 Anthropic 请求清理，移除空用户消息与没有匹配结果的 `tool_use` 块。 (#11041, #11760)
- 修复 System One 判断模型的概率舍入边界问题，使舍入处理受选项数量约束。 (#11678)
- FishAudio TTS 新配置及未指定模型时默认使用 `s3-pro`，已有明确指定的模型保持不变。 (#11633)
- 修复嵌入和重排序提供商重载、删除及关闭时的实例清理，避免残留已关闭实例。 (#11741)
- 使用消息字典浅拷贝替代整段会话深拷贝，减少模型请求准备开销。 (#11763)

### 备份与知识库

- 加强备份替换恢复的主数据库事务处理，避免恢复失败后原数据已被清空；完善知识库导出、恢复及旧目录清理，防止静默遗漏文档。 (#11724)
- 校验备份文件的 SHA-256 校验和与重复 ZIP 条目，完善备份内容标识，并在导出、恢复时同步待写入数据和刷新 SharedPreferences 缓存。 (#11724)
- 主数据库任一表导出失败时终止备份，避免生成看似成功但数据不完整的备份。 (#11738)
- 恢复知识库备份时保留文档 ID；修复更换数据目录后备份附件无法正确恢复的问题。 (#10530, #10793)
- 修复知识库分块列表被过期请求响应覆盖的问题，并在 EPUB 清理时保留外部链接。 (#11662, #11723)

### 消息平台与管理面板

- QQ 官方 Webhook 适配器发送全部拆分后的媒体消息；无法路由发送目标时抛出错误，全部发送失败时不再触发 `OnAfterMessageSentEvent`。 (#11703, #11751)
- 修复飞书流式回复遗漏非文本消息组件的问题。 (#11750)
- 修正平台消息排行榜统计，并及时刷新平台适配器图标。 (#11644)
- 修复移动端会话面板背景透明，以及进入 ChatUI 时重复打开首次引导的问题。 (#11666, #11691)
- 修复 TOTP 受信任设备 Cookie 未传递到 v1 登录接口的问题。 

<details><summary>查看原文</summary>

## English

### Plugins and extensions

- Provide inter-plugin service calls, including service registration, on-demand calls, component dependency injection, service invalidation on unload, and automatic rebinding after reload. See the plugin services documentation for details. (#11686)
- Allow plugins to declare dependencies and PEP 440 version ranges by `author/plugin_name` in `metadata.yaml`. Initialize providers before consumers, report missing, disabled, incompatible, or cyclic dependencies, and protect active consumers against dependency removal or incompatible updates. See the plugin dependency documentation for details. (#11687)
- Add embedding, rerank, and decision provider selectors to plugin configuration, listing enabled instances of the corresponding type instead of requiring users to copy provider IDs. See the model selector documentation for details. (#11681)
- Install missing plugin requirements before import. Run pip in a separate Python subprocess and coordinate installation with plugin imports to avoid pip 26.x import blocking and persistent post-install warnings. (#11554, #11589)

### Agents, conversations, and providers

- Resolve explicitly declared subagent tools even when they are absent from the parent turn’s tool set, while preserving the existing tool authorization boundary. (#11575)
- Preserve follow-up messages after empty mentions and respect the LLM wake-prefix setting when handling empty mentions. (#10940, #9890)
- Preserve temporary-message markers when saving message pairs. (#11410)
- Bound tool-result image previews and their per-batch size in context, preserve original files, and prevent concurrent cache filename collisions. Retry failed multimodal context compaction with text-only input when applicable. (#11758)
- Preserve object types and properties in Gemini tool schemas containing `anyOf`. (#11030)
- Unwrap accidentally nested `extra_body` in OpenAI custom parameters and handle `TypeError` from `ast.literal_eval`

</details>

---

### [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) `✅ 正式版` `v0.28.0`

发布时间：2026-12-09（6 小时前）｜ [查看 Release](https://github.com/rootSunc/CNEquity/releases/tag/v0.28.0)

**快讯换源、通达信恢复、升级与新湖验收修复**

CNEquity 0.28.0 已发布至 PyPI。开源 A 股本地数据湖，用于量化研究、回测与 AI Agent。

```bash
python -m pip install --upgrade cnequity==0.28.0
```

- 改进：在 quick 档新建的湖上，init 不再打出 `trading_calendar only covers … in 1999-05-13..` 的 WARNING。它来自 `instruments` 推算早年退市股票的最后交易日，湖里只发布了近几年的日历，其余日期由内置日历补齐，这是预期行为；结果不变。
- 改进：`[trade_ticks]`、`[minute_bars]` 的范围配置有误（例如 `index:` 需要的指数成分还没有数据，或 `watchlist` 没填股票）时，控制台只打印一行说明哪项设置要改、怎么改，不再附带整段 Python traceback。
- 改进：`[trade_ticks]` 或 `[minute_bars]` 没有开启时，`cne backfill trade_ticks`、`cne backfill minute_bars` 等不再显示“成功、0 行”却不说原因，而是直接说明采集未开启，并提示在配置里打开，或用 `--symbols` 做一次性抓取。
- 修复：刚用默认 `cne init` 建好的湖，`cne check` 不再判定失败。init 只建市场数据包，财报、股本结构、估值、指数成分等由日更的其他组建立；原先审计把它们“没有数据”算作 error，让每个新湖第一次验收都是 。现在这个湖还没有任何一次运行尝试过的数据集，单独列为“尚未建立，不计入判定”；一旦有运行尝试过却仍然没有数据，照旧判为 error。init 必定会建的市场数据包（日线、复权因子、交易状态等）始终参与判定，缺了就是失败。
- 修复：同一天里换了 Python 版本（例如升级时 `uv tool` 或 pip 换到 3.12 以上）后再次运行，上交所、北交所的交易状态看板会因 `immutable raw payload bytes changed` 整块丢弃，当天的 `trading_status` 缺失且补不回来。原因是 Python 3.11 与 3.12+ 对同一内容压缩出的 gzip 字节不同；原始归档现在按解压后的内容核对，内容相同就沿用已存的那份，内容真的变了仍会拒绝。
- 改进：第一次运行 `cne init`、自动生成配置时，提示改为说明 init 会直接用这份配置开始，想换湖的位置就按 Ctrl-C 停下、改配置后重跑。原先的提示让人以为 init 已经停下、需要再跑一次。
- 修复：`load(..., config="configs/cnequity.toml")` 这样传配置文件路径时不再报 `AttributeError: 'str' object has no attribute 'data_root'`。`config=` 现在和命令行的 `--config` 一样接受配置文件路径（字符串或 `Path`），也仍可传入已加载的配置对象；路径不存在时会直接说明。
- 变更：`[sources.eastmoney]` 的 `news_breaker`、`news_breaker_strikes` 已失效：快讯改从新浪获取后，东方财富快讯的熔断随之删除，`cne sources limits` 里也不再显示它。配置里留着这两项不会报错，会被忽略。
- 修复：快讯（`news_headlines`、`flash_news_wire`）自 11 月 4 日起没有新数据：东方财富快讯接口从 11 月 13 日起每天拒绝本机请求（HTTP 403），之后整天停发。现在日常快讯改从新浪 7×24 获取（每天约 2,000 条，日间约六成带 A 股代码）；`cne backfill news_headlines --start … --end …` 改从同花顺快讯补历史，最多回溯约 25 天。新行的 `news_id` 带来源前缀（如 `sina:5268610`、`ths:5862547`），`source` 列记录来源，`channel` 仍为 `fast_news`；`flash_news_wire` 的 `wire_source` 随之为 `sina` 或 `ths`。11 月 5 日至 9 日的快讯已超出这两个来源能回溯的范围，补不回来。
- 变更：不分市场的引擎核心改动湖的存储格式时，不再在写入时悄悄完成。湖需要这类迁移时，写入会被拒绝，并提示运行 `cne upgrade

---

### [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) `📝 提交` `1fefa7e`

发布时间：2026-12-09（14 小时前）｜ [查看提交](https://github.com/tradingeconomics/tradingeconomics/commit/1fefa7e6e7f86a536ce3e7df414a76403d215a41)

*（原文，翻译暂不可用）*

Excel - New version (v1.26.12.09)

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.15.11`

发布时间：2026-12-10（19 分钟前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.15.11)

*（原文，翻译暂不可用）*

Douzy 最新版 / Latest Douzy release

Douzy Desktop 0.15.11

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- **本版未签名**，首次启动会被系统拦截，这是预期行为：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：每次升级后 macOS 都可能询问是否允许 Douzy 访问「douyin-downloader-desktop Safe Storage」，
    请选「始终允许」。误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
b9270c5dbbb7c5b7975cca98f8114a7a2e7a6aab1a728f519d0e148f1db3dd8e  Douzy-x64.dmg
470f7e1667a922e9bcd5e2d763d151c4a9a9c6089b1a522f41177875142edd97  Douzy-Setup.exe
```

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `nix/v2.4.0-build.6`

发布时间：2026-12-10（1 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/nix/v2.4.0-build.6)

Desktop 2.4.0-build.6 的包管理器资源。

<details><summary>查看原文</summary>

Package-manager assets for Desktop 2.4.0-build.6.

</details>

---

### [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) `🧪 测试版` `4.3.0-rc06`

发布时间：2026-12-09（8 小时前）｜ [查看 Release](https://github.com/T8RIN/ImageToolbox/releases/tag/4.3.0-rc06)

* 修复了更新表行为#3429
* 如果所选图像在 QR 工具中不包含条形码，则添加错误消息 #3430
* 添加了从颜色工具导出调色板的功能#3432
* 添加了在识别文本工具中直接选择图像上文本的功能#3433
* 添加了在文档扫描仪中导入图像的裁剪器#3434
* 添加了手柄以快速调整大小和旋转图层#3439
* 添加了控制默认绘制 alpha 的设置#3448
* 改进的用户界面和性能

<details><summary>查看原文</summary>

* Fixed updates sheet behavior by #3429
* Added error message if selected image contains no barcode in QR tools by #3430
* Added ability to export palettes from Color Tools by #3432
* Added ability to select text directly on image in Recognize Text tool by #3433
* Added cropper for imported images in Document Scanner by #3434
* Added handles to quickly resize and rotate layers by #3439
* Added setting to control default draw alpha by #3448
* Improved UI and performance

</details>

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `69c9fbd`

发布时间：2026-12-10（1 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/69c9fbde06893c45a0c863b4123714b7aff057ab)

*（原文，翻译暂不可用）*

Add BosAPI to Programmer Edition (#2240)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `c18c9db`

发布时间：2026-12-10（1 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/c18c9db50ff09ea189204e3ce7ccae3f2de709fd)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `bc6a884`

发布时间：2026-12-09（6 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/bc6a884922cd167a0edc18affca7d5c4390768ea)

*（原文，翻译暂不可用）*

Update 2026/12/10

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `257d670`

发布时间：2026-12-10（5 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/257d670253da54c652bc23e8ef84178cf59c10b9)

*（原文，翻译暂不可用）*

2026-12-10

---

### [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) `🧪 测试版` `autogpt-platform-beta-v0.12.3`

发布时间：2026-12-09（13 小时前）｜ [查看 Release](https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.12.3)

## 亮点

- **更多 AI 模型和模块。** 尝试 GLM 5.4、MiniMax M4、DeepSeek V4 Pro、Command A+、MiniMax M3.1 Flash 和 GLM 5.3 Flash。 AI 文本生成器现在可以读取图像和 PDF 文件，并且有新的 HeyGen 头像视频以及 Google 开发人员文档和 Maps Platform 文档块。 （＃17710，＃17764，＃17723，＃17747，＃17933，＃14917）
- **从 AI 应用程序登录 AutoGPT。** ChatGPT 等 MCP 客户端可以使用 OAuth 登录 AutoGPT 的 MCP 服务器，并且 Ramp 和 Higgsfield 加入 MCP 目录。 （＃16337，＃17879，＃17499，＃17792）
- **调整侧边栏的大小。** 应用程序侧边栏可调整大小，并带有一个手柄，您可以擦洗以将其折叠到导轨上。 (#17740)

正在进行的工作：

- **本地 PC 更易于安装和使用。** 在 Windows 上安装本地 PC 应用程序，或者使用一个命令在 Mac 或 Linux 计算机上安装本地 PC 应用程序，该命令也可以登录并在登录时启动它。在 Windows 上，它显示在托盘中，并且连接的计算机打开屏幕控制和命令，并带有用于将其关闭的开关。 （#17644、#17659、#17819、#17806）
- **从与 Otto 的访谈开始。** 现在，入职培训可以通过打字或语音通话的方式与 Otto 进行访谈，新的“连接工具”步骤可帮助您连接工具。 （＃16759，＃17656）
- **移动应用程序。** 本机移动应用程序可登录 Apple、Google 和 Microsoft，发送推送通知、拍照并根据姓名和区域创建专家。 （＃17678，＃17763，＃17859，＃17590）

---

## 也在这个版本中

### 奥托和自动驾驶仪

- Zara 通过 Exa、Parallel 和 ZenRows 获得实时数据帐户来源（#17746，@ntindle）
- 告诉专家等待所有者同意的专家文本被拒绝（#17749，@ntindle）
- 发布者文本不受 Otto 提示的影响，cron 解析受到限制，并且 CSV 公式被中和（#17683，@0ubbe）
- 在 Whisper-1 和 gpt-4o-transcribe 关闭之前，语音转文本功能移至 gpt-transcribe（#17583，@Bentlybro）
- CLI 压缩聊天后，Otto 重新发送第一条消息的上下文（#17838，@ntindle）
- 侧面板

<details><summary>查看原文</summary>

##  Highlights

- **More AI models and blocks.** Try GLM 5.4, MiniMax M4, DeepSeek V4 Pro, Command A+, MiniMax M3.1 Flash and GLM 5.3 Flash. The AI Text Generator can now read images and PDF files, and there are new HeyGen avatar video and Google developer docs and Maps Platform docs blocks. (#17710, #17764, #17723, #17747, #17933, #14917)
- **Sign in to AutoGPT from your AI apps.** MCP clients such as ChatGPT can sign in to AutoGPT's MCP server with OAuth, and Ramp and Higgsfield join the MCP catalog. (#16337, #17879, #17499, #17792)
- **Resize your sidebar.** The app sidebar is resizable, with a handle you can scrub to collapse it to a rail. (#17740)

Work in progress:

- **Local PC is easier to install and use.** Install the Local PC app on Windows, or on a Mac or Linux computer with one command that also signs it in and starts it at login. On Windows it shows in the tray, and a connected computer has screen control and commands on, with switches to turn them off. (#17644, #17659, #17819, #17806)
- **Start with an interview with Otto.** Onboarding can now be an interview with Otto, typed or on a voice call, and a new Connect Tools step helps you connect your tools. (#16759, #17656)
- **Mobile app.** The native mobile app signs in with Apple, Google and Microsoft, sends push notifications, takes photos, and creates an expert from a name and an area. (#17678, #17763, #17859, #17590)

---

##  Also in this release

### Otto and AutoPilot

- Zara gets live-data account sourcing with Exa, Parallel and ZenRows (#17746, @ntindle)
- Expert text that tells an expert to wait for the owner's yes is refused (#17749, @ntindle)
- Publisher text stays out of Otto prompts, cron parsing is bounded, and CSV formulas are neutralised (#17683, @0ubbe)
- Speech-to-text moves to gpt-transcribe before whisper-1 and gpt-4o-transcribe shut down (#17583, @Bentlybro)
- Otto re-sends the first message's context after the CLI compacts a chat (#17838, @ntindle)
- The side panel

</details>

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.10.2-release`

发布时间：2026-12-09（12 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.10.2-release)

### 更新内容

- feat: 重构设置页面为标签页布局并优化配置项分组 (e49d40a)
- feat: 重构设置页面为标签页布局并优化配置项分组 (87027fe)
- feat: 优化设置页面布局并增加飞书机器人状态轮询 (783c17b)
- feat: 为币安交易添加信号自动下单与风险管理配置 (432f466)
- release: v2026.12.10.2-release (27c0b92)

**完整变更**: v2026.12.10.1-release...v2026.12.10.2-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.10-8833.gd9fed43`

发布时间：2026-12-10（3 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.10-8833.gd9fed43)

源提交：d9fed43cea9457758a238b831f4f30369250c521

自 v2026.12.9-8832.gcdffd72 以来的更改：
- d9fed43 修复：使用户 pin 会话可选 (#24195)
- 218f659 更新凭证列表
- 30caff5 更新 VOUCHED 列表

<details><summary>查看原文</summary>

Source commit: d9fed43cea9457758a238b831f4f30369250c521

Changes since v2026.12.9-8832.gcdffd72:
- d9fed43 fix: make user pin session optional (#24195)
- 218f659 Update VOUCHED list
- 30caff5 Update VOUCHED list

</details>

---

### [concord-net/FlClash](https://github.com/concord-net/FlClash) `🧪 测试版` `v0.9.6-pre.2`

发布时间：2026-12-10（1 小时前）｜ [查看 Release](https://github.com/concord-net/FlClash/releases/tag/v0.9.6-pre.2)

### 特点
- macOS 上的 **concord** TUN 模式在重负载下丢弃更少的数据包
- **concord** 无法编译的覆盖模块不再阻碍其他模块
- 从顶层运行返回的 **concord** MITM 脚本
- **concord** 具有无效 UTF-8 导入行的订阅而不是失败
- **concord** 流程规则再次匹配流量通过系统代理到达的应用程序
- **使用情况** 流量统计页面会记住您上次查看是天、周还是月
- **帮助程序** 从 Program Files 下的副本注册 Windows 服务
- **图标、网站** 刷新的应用程序和托盘图标
- **应用程序** 新的橙红色默认口音、可重新排列的仪表板卡、更平滑的工作表和页面过渡，以及在没有配置文件的情况下启动，直接发送所有流量
- **代理、配置文件** 延迟测试显示每个节点的结果一到达，大型代理列表排序、过滤和搜索速度更快
- **仪表板** 出站 IP 获得纯度分数，第二个状态卡显示运行时间、配置文件和模式，并且开始按钮具有新的动画
- **使用情况** 流量统计页面，包含总计、代理份额和应用程序、域和节点排名，以及用于当前使用情况的可选仪表板卡
- **请求** 请求页面显示每个连接的规则、链和时间线，并按流量或速度对连接进行排序
- **mitm** Surge、Loon 和 Quantumult X 格式的 HTTPS 解密模块，每个模块的主机和更改显示在其页面上
- **tailscale** 通过 Tailscale 从其自己的设置页面加入 tailnet，并具有实时状态
- **核心** 基于新的 Concord 核心构建，具有 NaiveProxy、OpenVPN 和 Tailscale 代理、智能组、来自配置文件的入站侦听器以及数十万个节点的配置文件

### 错误修复
- **托盘** macOS 菜单栏“查看应用程序中的所有内容”条目可打开代理页面
- **代理** 代理页面从一个核心会话内重复的数据错误中恢复
- **个人资料** A

<details><summary>查看原文</summary>

### Features
- **concord** TUN mode on macOS drops fewer packets under heavy load
- **concord** An override module that fails to compile no longer holds back the other modules
- **concord** MITM scripts that return from their top level run
- **concord** A subscription with a line that is not valid UTF-8 imports instead of failing
- **concord** Process rules match apps whose traffic arrives through the system proxy again
- **usage** The traffic statistics page remembers whether you last looked at the day, week or month
- **helper** Register the Windows service from a copy under Program Files
- **icons,site** Refreshed app and tray icons
- **app** A new orange-red default accent, dashboard cards that rearrange in place, smoother sheets and page transitions, and starting without a profile sends all traffic direct
- **proxies,profiles** Delay tests show each node's result as soon as it arrives, and large proxy lists sort, filter and search faster
- **dashboard** The outbound IP gets a purity score, a second status card shows run time, profile and mode, and the start button has a new animation
- **usage** A traffic statistics page with totals, the proxied share and rankings by app, domain and node, and an optional dashboard card for today's usage
- **requests** The Requests page shows each connection's rule, chain and timeline, and orders connections by traffic or speed
- **mitm** HTTPS decryption modules in the Surge, Loon and Quantumult X formats, with each module's hosts and changes shown on their pages
- **tailscale** Join a tailnet with Tailscale from its own settings page, with live status
- **core** Built on the new Concord core, with NaiveProxy, OpenVPN and Tailscale proxies, smart groups, inbound listeners from profiles, and profiles of hundreds of thousands of nodes

### Bug Fixes
- **tray** The macOS menu bar "view all in app" entry opens the proxies page
- **proxies** The proxies page recovers from repeated data errors within one Core session
- **profile** A

</details>

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.11` | 正式版 | 2026-12-10 | 19 分钟前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-10_04-51` | 正式版 | 2026-12-10 | 32 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-10 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-10 | 1 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `nix/v2.4.0-build.6` | 测试版 | 2026-12-10 | 1 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-10 | 1 小时前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.6-pre.2` | 测试版 | 2026-12-10 | 1 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.334` | 正式版 | 2026-12-10 | 2 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.511` | 正式版 | 2026-12-10 | 2 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.10-8833.gd9fed43` | 正式版 | 2026-12-10 | 3 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `ext-v1.5.0` | 正式版 | 2026-12-10 | 4 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-10 | 5 小时前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.1.0` | 正式版 | 2026-12-09 | 5 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-09 | 6 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.28.0` | 正式版 | 2026-12-09 | 6 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-09 | 6 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.11.3` | 正式版 | 2026-12-09 | 7 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc06` | 测试版 | 2026-12-09 | 8 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.10.2-release` | 正式版 | 2026-12-09 | 12 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1151` | 正式版 | 2026-12-09 | 13 小时前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.3` | 测试版 | 2026-12-09 | 13 小时前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.4` | 正式版 | 2026-12-09 | 13 小时前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-12-09 | 14 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.79.0` | 正式版 | 2026-12-09 | 15 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-09 | 16 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4` | 正式版 | 2026-12-09 | 17 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-12-09 | 17 小时前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `2500` | 正式版 | 2026-12-09 | 18 小时前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.9` | 正式版 | 2026-12-09 | 19 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.1-released` | 正式版 | 2026-12-09 | 19 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.9` | 正式版 | 2026-12-09 | 19 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.16` | 正式版 | 2026-12-09 | 20 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-12-09 | 20 小时前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.3` | 正式版 | 2026-12-09 | 22 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.2` | 正式版 | 2026-12-09 | 23 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-09 | 23 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.23.0` | 正式版 | 2026-12-09 | 23 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-09 | 23 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.136` | 正式版 | 2026-12-09 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.40` | 正式版 | 2026-12-09 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4` | 正式版 | 2026-12-09 | 1 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0` | 正式版 | 2026-12-08 | 1 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.24` | 正式版 | 2026-12-08 | 1 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 1 天前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.9` | 正式版 | 2026-12-08 | 1 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 1 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-08 | 1 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.0` | 正式版 | 2026-12-07 | 2 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 2 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.2` | 测试版 | 2026-12-07 | 2 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.3` | 正式版 | 2026-12-07 | 2 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `126-1.2.6` | 正式版 | 2026-12-07 | 2 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.0` | 正式版 | 2026-12-07 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 2 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 3 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 3 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 3 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 3 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 3 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 3 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 3 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 3 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 3 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 4 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 4 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 4 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 5 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 5 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 5 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 5 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 6 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 6 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 6 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 6 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 6 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 6 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 7 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 7 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 7 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 7 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 7 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 7 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 8 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 8 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 8 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 8 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 8 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 8 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 9 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 10 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 12 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 12 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 13 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 13 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 13 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 13 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 13 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 13 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 13 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 14 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 14 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 14 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 16 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 17 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 17 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 18 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 19 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 19 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 20 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 22 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 22 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 25 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 25 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 26 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 26 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 27 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 27 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 28 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 28 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 29 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 29 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 1 个月前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 1 个月前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 1 个月前 |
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
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 2 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 3 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 3 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 3 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 4 个月前 |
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
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 8 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 9 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 10 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 11 个月前 |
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