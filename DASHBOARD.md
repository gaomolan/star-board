# ⭐ Star 动态看板

> 生成时间：2026-11-22 04:27:08 UTC ｜ 共 222 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（7）

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.477`

发布时间：2026-11-22（2 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.477)

*（原文，翻译暂不可用）*

## 路由器更新

- 修复 `sing-box` 分流模式下动态 ECH 的 `HTTPS` DNS 查询被回空导致节点失效的问题，并在测速失败时细化 `ech-dns` 排查提示（#956）。
- 修复 Cloudflare 订阅节点 DNS 自动检测误用通用上游、`ws-opts` 小写 `host` 头、热应用内存校验及切换 `mihomo` 内核状态刷新异常（#963）。
- 修复 `VLESS + XHTTP + REALITY` 伪装站因强制覆盖 ALPN 导致的 TLS 握手失败（#959，内置 `mihomo` 升级至 `v1.19.34-openbox.21`）。
- 增强双内核 ECH 兼容性：自动将不兼容 ECH 的 uTLS 指纹回退为 Chrome、自动转换 `sing-box` PEM 与 `mihomo` Base64 静态 ECH 配置、支持 CF 优选 IP 订阅与分享链接 `ech=` 参数自动识别节点 DNS（#966）。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `ece4b740`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) `✅ 正式版` `v0.4.21`

发布时间：2026-11-22（55 分钟前）｜ [查看 Release](https://github.com/zhu1090093659/dsh-web/releases/tag/v0.4.21)

本版是四个插件的可靠性修复版：`dsh-ssh` 修掉连接挂起、连接池竞态、终端回压卡死与传输清理问题，`dsh-task-board-ssh` 新增一次调用即可完成的 `task_board_ssh` 工具面，`dsh-remote-bridge` 改按目录项判定附件身份、修掉跨平台误拒，`dsh-task-board` 为执行记录补充可选字段。四个卫星仓（皮肤中心、宠物、社区插件索引、预设中心）与主仓统一发布 `0.4.21`。

> **卫星仓与主仓同版本发布**：`@linxin666/dsh-client-ui-skin-center`、`@linxin666/dsh-pet`、`@linxin666/dsh-client-ui-community-plugins` 与 `@linxin666/dsh-client-ui-preset-center` 均已发布 `0.4.21`，聚合包对它们的依赖范围同步更新至 `^0.4.21`。皮肤中心把市场内的 `remiel-starlit` 升到 0.1.2（面板不透明度按平台差异钉死），社区插件索引收录四个新插件并把 `dsh-man-031` 改名为 `dsh-man-report`，宠物与预设中心是纯版本对齐。

> **兼容性**：0.4.21 不含破坏性变更。npm 包名、聚合行 id（`web-ui-*`）、设置 section id、`/api/*` 路径、请求头与本地持久化键（`dsh.taskBoard.v1`、`$DSH_HOME/dsh-ssh.json`、`$DSH_HOME/task-board/ledger-v2.json`）全部沿用，从 0.4.19 或 0.4.20 升级无需任何迁移，更新后重启 DSH 即生效。`dsh.engines.dsh` 下限仍是 `>=0.2.2-rc.3`。社区插件索引里 `dsh-man-031` 已改名为 `dsh-man-report`，商店按 `id` / `npm` / `repo` 匹配且没有别名，装过旧包的用户升级后该条目显示为未安装，按 npm 的弃用提示改装新包即可。

> **退回旧版时的注意事项**：任务看板与 SSH 的既有记录仍按原字段读取，本版只新增可选字段（执行摘要、失败码、远端运行记录的执行 ID 与最近活动时间）。0.4.21 写下的远端执行记录含这些新键，0.4.20 的解析器会拒绝；如需退回 0.4.20，请先清掉 0.4.21 期间产生的远端执行记录。

### 新功能与架构调整

- [task-board-ssh] 新增 `task_board_ssh` 一次调用完成面：预检、运行句柄、阻塞状态与过滤日志
- [task-board] 外部执行记录新增可选执行摘要、失败码与重试提示；远端运行记录新增执行 ID、最近活动时间与失败码

### 修复

- [ssh] 连接建立不再挂起，修复连接池在并发下的竞态，UTF-8 解码按字节边界切分
- [ssh] 无关的易变配置改动（字体、主题等）不再拆掉活路由与终端会话
- [ssh] 终端回压恢复不再卡死，UTF-8 回滚缓冲改为常数时间且容量有界
- [ssh] 主机存储缓存不再被并发写入破坏，ssh-config 导入改为批量处理，加固主机 PATCH 与下载清理
- [ssh] 递归上传可创建嵌套远端目录，修正 SFTP 速率计算
- [ssh] 集群错误不再被吞，隧道通道与在途生命周期加守卫，代理定时器随会话清理
- [ssh] 修复表单清空、重复主机拉取、回滚缓冲重放与隧道/传输错误处理
- [ssh] 系统清理 `/tmp` 后传输暂存目录自动重建，下载附件文件名净化，下载读流中断时回收临时文件
- [remote-bridge] 附件身份改按目录项判定，修掉 Windows 8.3 短名与 macOS `/var` 路径导致的图片附件误拒
- [lint] 清理 `task-board-ssh` 与 `dsh-ssh` 的三处静态检查错误

### 其他改动

- [market] 钉版 `dsh-skins`（remiel-starlit 0.1.2 修复）与 `dsh-community-plugins`（2026-11-22 注册轮）
- [docs] README 贡献者名单同步；记录 `dsh-ssh` 可靠性与生命周期优化的决策
- [satellites] 对齐四个卫星仓 `0.4.21` 并重建市场产物
- [lib] 随版本号 `0.4.21` 重建 `dsh-market` 与 `dsh-web-all` 提交产物

<details><summary>查看原文</summary>

<details>
<summary>English</summary>

A reliability release across four plugins: `dsh-ssh` fixes hung connects, connection-pool races, terminal backpressure stalls and transfer cleanup; `dsh-task-board-ssh` adds the one-call `task_board_ssh` agent surface; `dsh-remote-bridge` judges attachment identity by the directory entry and stops rejecting valid attachments across platforms; `dsh-task-board` adds optional fields to execution records. The four satellite repositories (skin center, pet, community plugin index, preset center) and the main monorepo ship `0.4.21` together.

> **Satellites ship at the same version**: `@linxin666/dsh-client-ui-skin-center`, `@linxin666/dsh-pet`, `@linxin666/dsh-client-ui-community-plugins` and `@linxin666/dsh-client-ui-preset-center` are all published at `0.4.21`, and the aggregate's dependency ranges move to `^0.4.21`. Skin Center moves the market content of `remiel-starlit` to 0.1.2 (panel opacity pinned per platform), the community plugin index collects four new plugins and renames `dsh-man-031` to `dsh-man-report`, and Pet and Presets carry a version alignment only.

> **Compatibility**: no breaking changes in 0.4.21. Package names, aggregate row ids (`web-ui-*`), settings section ids, `/api/*` paths, request headers and local persistence keys (`dsh.taskBoard.v1`, `$DSH_HOME/dsh-ssh.json`, `$DSH_HOME/task-board/ledger-v2.json`) are unchanged, so upgrading from 0.4.19 or 0.4.20 needs no migration; restart DSH after the update. The `dsh.engines.dsh` floor stays `>=0.2.2-rc.3`. In the community plugin index `dsh-man-031` is now `dsh-man-report`; the store matches on `id` / `npm` / `repo` with no aliases, so anyone who installed the old package sees that entry as not installed and moves to the new package through the npm deprecation notice.

> **Rolling back**: existing board and SSH records still parse through their original fields; this release only adds optional ones (execution summary, error code, remote-run execution id and last-a

</details>

---

### [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) `🧪 测试版` `v0.1.8-preview.1`

发布时间：2026-11-22（1 小时前）｜ [查看 Release](https://github.com/nerkeler/exam2pdf/releases/tag/v0.1.8-preview.1)

本版仅供个人学习、技术研究和功能测试，请使用自制、获授权且已去标识化的资料。

## 更新内容

- **mac 安装修复**：修复打包产物中无效的临时签名（此前 macOS 首次打开报"已损坏，无法打开"的根源）。现在为有效的 adhoc 签名，提示降级为"无法验证开发者"（系统设置可放行）。安装说明见 README 第 5 行（含下载完整性核对方法）。
- 说明：安装包仍未公证——完整的"双击即用"体验需要 Apple Developer Program（付费），当前免费路线为 xattr / 系统设置放行（见 README）。

上一版（v0.1.7）的全部改进继续有效：多语言界面、手机上传暂存持久化（收件箱重放 / 24 页上限守卫 / 跨学生归属路由）、单张容错、作答照片导出 PDF 跳过自动裁边、更新链路修复（macOS 不再每次启动静默下载约 120MB 更新包）。

## 下载

- Mac M 系列：`mac-arm64.dmg` / `mac-arm64.zip`。
- Mac Intel：`mac-x64.dmg` / `mac-x64.zip`。
- Windows Intel/AMD 64 位：`win-x64.exe`。
- Linux Intel/AMD 64 位：`linux-x86_64.AppImage` / `linux-amd64.deb`。

安装包自带 Electron / Node 与 PDF 转换资源，无需另外安装 Node.js、Python 或 Poppler。`SHA256SUMS` 提供校验和，更新清单和 `.blockmap` 是辅助文件。

## 验证范围

本地 176 项自动化测试通过；mac 包签名经 codesign --verify --deep --strict 校验通过，并对带隔离属性的副本实测可启动。多平台构建工作流在各自系统执行自动化测试，并从实际应用归档验证 PDF 转图、头像和数学字体资源；构建与测试结果以对应 Actions 任务为准。

这是未签名、未经 macOS 公证的预览版本。自动化验证不等于各系统安装升级、真实小红书、AI 服务、跨设备手机上传及实体打印机均已完成人工验收。小红书登录与 AI 配置仍为本机家庭共用。

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-11-22（1 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [xgit01/sgkrank](https://github.com/xgit01/sgkrank) `📝 提交` `0a73fda`

发布时间：2026-11-22（2 小时前）｜ [查看提交](https://github.com/xgit01/sgkrank/commit/0a73fda139fc5287af4c3600e1a523f9df38c254)

免费社工库列表更新

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `74b1eee`

发布时间：2026-11-22（4 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/74b1eeede9071398450e8edfaa1229adc0e08ec9)

*（原文，翻译暂不可用）*

2026-11-22

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.22-8719.e1c0616`

发布时间：2026-11-22（2 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.22-8719.e1c0616)

*（原文，翻译暂不可用）*

Source commit: e1c06165c61a39b6e8bb3d65d63c4886497a71d8

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.21` | 正式版 | 2026-11-22 | 55 分钟前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 1 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-22 | 1 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.477` | 正式版 | 2026-11-22 | 2 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.22-8719.e1c0616` | 正式版 | 2026-11-22 | 2 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-22 | 2 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-22 | 4 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-21 | 5 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-21 | 5 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611212234` | 正式版 | 2026-11-21 | 5 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-21_22-33` | 正式版 | 2026-11-21 | 5 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-21 | 6 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-21 | 6 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-21 | 13 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-21 | 14 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `20-1.20` | 正式版 | 2026-11-21 | 14 小时前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 15 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.30` | 正式版 | 2026-11-21 | 17 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.1` | 正式版 | 2026-11-21 | 19 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 19 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-8ff6ff7` | 正式版 | 2026-11-21 | 20 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.9` | 正式版 | 2026-11-21 | 21 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 21 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.0` | 正式版 | 2026-11-21 | 1 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.5` | 测试版 | 2026-11-20 | 1 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.1` | 正式版 | 2026-11-20 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.4.7` | 正式版 | 2026-11-20 | 1 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 1 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.3` | 正式版 | 2026-11-20 | 1 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-20 | 1 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.14` | 正式版 | 2026-11-20 | 1 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 1 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 1 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.31` | 正式版 | 2026-11-20 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1904` | 测试版 | 2026-11-20 | 2 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 2 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc02` | 测试版 | 2026-11-19 | 2 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 2 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 2 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v53` | 正式版 | 2026-11-19 | 2 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.19.1-release` | 正式版 | 2026-11-19 | 2 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 2 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 2 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 2 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.4` | 正式版 | 2026-11-19 | 2 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-19 | 3 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.10.0` | 正式版 | 2026-11-18 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `122-1.2.2` | 正式版 | 2026-11-18 | 3 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 3 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 3 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.4` | 正式版 | 2026-11-18 | 3 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 3 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `77-12.44.0-prod.01` | 正式版 | 2026-11-18 | 4 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 4 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-18 | 4 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 4 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 4 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 4 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 4 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 5 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 5 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 5 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-16 | 5 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 6 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 6 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 6 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 6 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 6 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 6 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 7 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 7 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 7 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 8 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 8 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 8 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 8 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 8 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 9 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 9 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 9 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 9 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 10 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 10 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 10 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 10 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 10 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 10 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 11 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 11 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 11 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 11 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 11 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 12 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 12 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 12 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 13 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 13 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 13 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 14 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 14 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 14 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 15 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 15 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 15 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 17 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 18 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 18 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 18 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 18 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 18 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 19 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 19 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 20 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 20 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 21 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 22 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 23 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 25 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 26 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 28 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 29 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 1 个月前 |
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
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 2 个月前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-09-14 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 2 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 2 个月前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.1` | 正式版 | 2026-08-26 | 2 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 2 个月前 |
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
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `latest` | 测试版 | 2026-07-21 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 5 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 8 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 9 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 9 个月前 |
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