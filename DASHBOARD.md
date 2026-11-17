# ⭐ Star 动态看板

> 生成时间：2026-11-17 01:23:16 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（12）

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `3c44d42`

发布时间：2026-11-16（6 小时前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/3c44d42a974b10fc5660bf1d9905ecd551dac33a)

同步引擎

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.12.0`

发布时间：2026-11-16（5 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.12.0)

### 安全

- 云代理工具在使用连接的帐户之前强制执行机器人当前的集成分配和允许的工具。
- 入站电子邮件需要收件人签名后才能被视为所有者的指示；中继报告的 SPF 通行证已经不够了。电子邮件例程仍然可以接受签名邮件作为外部数据（入站电子邮件）。
- 读取外部内容后节省内存遵循运行的批准模式和**始终允许**列表，包括在运行恢复（批准）之后。
- 包含“是”和“否”的口头回答不能批准某项操作。短信“是”或“否”仅适用于在回复之前发送的群组邀请或代理连接请求。
- 不明确的结帐总额需要手动付款，包括再次检查已批准的操作时。 “0.99 美元”等金额被解读为美分，并且付款方式控制不包含在购买审批中。
- 模型连接错误和日志隐藏更多凭证格式，包括引用和编码值、自定义标头、URL 密码、cookie 和嵌套 JSON。卡编辑还涵盖分组的美国运通卡和大莱卡号码。
- 团队聊天发送者和频道名称无法逃脱其提示标签。格式错误的存储审批、插件和计费配置将被拒绝，意外的内部错误不再显示为客户端错误详细信息。
- 删除连接并替换机密会在暂时失败后重试外部清理。桌面工具服务器将登录 cookie 彼此以及应用程序分开，断开连接会清除该服务器的浏览器。
- 本机剪贴板写入需要 HTTPS 或环回源。应用程序登录链接在到达本机处理程序之前会拒绝格式错误的地址和非 Web 方案。
- 私有内存端点（包括环回地址）需要适配器边界以及 API 的操作员同意。
- 计费数据库触发器可抵抗临时对象阴影，并且组织删除在替换删除时使空间无法访问

<details><summary>查看原文</summary>

### Security

- Cloud-agent tools enforce the bot's current integration assignments and allowed tools before using a connected account.
- Inbound email needs signed recipients before it can be treated as the owner's instructions; an SPF pass reported by a relay is no longer enough. Email routines can still accept signed mail as outside data (inbound email).
- Saving memory after reading outside content follows the run's approval mode and **Always allow** list, including after a run resumes (approvals).
- Spoken answers containing both yes and no cannot approve an action. A texted YES or NO applies only to a group invite or agent connection request delivered before the reply.
- Ambiguous checkout totals require manual payment, including when an approved action is checked again. Amounts such as `$.99` are read as cents, and payment-method controls are excluded from purchase approval.
- Model connection errors and logs hide more credential formats, including quoted and encoded values, custom headers, URL passwords, cookies and nested JSON. Card redaction also covers grouped American Express and Diners Club numbers.
- Team-chat sender and channel names cannot escape their prompt labels. Malformed stored approval, plugin and billing configuration is rejected, and unexpected internal errors are no longer shown as client error details.
- Removing connections and replaced secrets retries external cleanup after temporary failures. Desktop tool servers keep sign-in cookies separate from each other and the app, and disconnecting clears that server's browser.
- Native clipboard writes require HTTPS or a loopback origin. App sign-in links reject malformed addresses and non-web schemes before reaching native handlers.
- Private memory endpoints, including loopback addresses, require operator consent at the adapter boundary as well as the API.
- Billing database triggers resist temporary-object shadowing, and organization deletion keeps Spaces inaccessible when a replacement delet

</details>

---

### [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) `✅ 正式版` `v1.5.71`

发布时间：2026-11-16（7 小时前）｜ [查看 Release](https://github.com/Lotuszn/piggyhand-fish/releases/tag/v1.5.71)

上一发行版 v1.5.7。本版是三份用户日志的针对性修复，四处改动全部以「不影响正常用户」为前提：

**修复**
- 鱼塘任务：自动跑失败后不再被记成「今日已做」，当天自动重试（同日 3 次封顶，手动点击不受限）；任务全做完/余额本来空仍照旧落账，正常用户行为不变
- 失败归因：弱网/换网/深夜断连（连接层 -205/-405）不再误报为「网关拒绝」，报告分开写
- 余额探针：拒绝潮里 10/30/60 分钟阶梯退避，深夜凌晨与晚间高峰自动降频
- 弹窗：任务报告只在模块主页弹 Dialog，日志页等其他页面改顶部提示，不再叠弹窗

**安装**
覆盖安装即可，签名未变，LSPosed 勾选状态保留。

---

### [crimera/piko](https://github.com/crimera/piko) `🧪 测试版` `v3.12.0-dev.1`

发布时间：2026-11-17（1 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.12.0-dev.1)

## 3.12.0-dev.1 (2026-11-17)

### 错误修复

* **Instagram：** 隐藏自己故事中的内联下载按钮 (394149b)
* **Instagram：** 保存整个图像而不是截断的图像 (#2294) (09cc0a5)

### 新功能

* **Instagram：** 添加已下载媒体的选项 (13d6ccb)
* **Twitter：** 添加对较新 Twitter 版本的支持 (7cd08a3)

<details><summary>查看原文</summary>

## 3.12.0-dev.1 (2026-11-17)

###  Bug Fixes

* **Instagram:** Hide inline download button on own stories (394149b)
* **Instagram:** Save whole images instead of truncated ones (#2294) (09cc0a5)

###  New Features

* **Instagram:** Add options for already downloaded media (13d6ccb)
* **Twitter:** Add support for newer twitter versions (7cd08a3)

</details>

---

### [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) `📝 提交` `9ad0cac`

发布时间：2026-11-17（35 分钟前）｜ [查看提交](https://github.com/yijixiuxin/chanlun-pro/commit/9ad0cac4db386ef7c4aacfa7eeb7417ab860b206)

显示、隐藏同花顺工具条

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.2.3-released`

发布时间：2026-11-16（7 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.2.3-released)

## 4.2.3

- **新增单文件执行超时与托管恢复**。WebUI、Router 和 API Server 支持 `--task-timeout`，默认 `3600` 秒，从取得解析名额开始计时，覆盖解析和服务端产物打包。超时任务返回 `task_timeout`，独立 API 停止接收新任务，由部署方重建服务。Router 通过父进程监督回收超时 worker 及模型子进程，并重新启动服务，即使执行线程、事件循环或取消清理挂起也能触发恢复。
- **改善 WebUI 恢复体验与进程清理**。本地 WebUI 由 Router 托管唯一 worker，恢复期间显示状态，尚未提交的排队请求在服务就绪后继续。旧 worker 上其他未完成请求返回 `worker_restarted`，问题文件可手动重试。完善 Windows 进程树、临时目录与控制通道回收，明确报告模型预加载失败，并在连续三次启动恢复失败后停止自动重试。
- **修复 Doclib 全文检索被图片载荷挤占**。构造检索文本时提取正文、公式和图表说明，再应用字符预算，避免内嵌图片的 base64 内容占满索引而遗漏正文。升级后从解析缓存重建已有索引，并保留跨页内容续接。缓存不完整的文档会记录迁移原因，补齐缓存或重新解析后重启 Doclib 可继续迁移。
- **提前检查 vLLM 与 Transformers 兼容性**。启动引擎前识别 `vllm<0.29.0` 与 `transformers>=5.23.0` 的不兼容组合，并给出升级 vLLM 或调整 Transformers 版本范围的明确提示，减少模型加载阶段难以定位的失败。
- **更新 DocVortex 依赖**。最低版本提升至 `0.6.24`，同步原生文档解析与共享渲染能力的改进。

**配置提示**。Router 的 `--worker-tier` 默认改为 `auto`，由各 worker 根据自己的设备环境确定档位上限。需要固定上限时可显式指定 `flash`、`basic`、`standard` 或 `advanced`。`--task-timeout` 必须为正整数，上传、排队、客户端下载及模型启动预加载各自使用独立的等待与生命周期设置。

<details><summary>查看原文</summary>

## 4.2.3

- **Add per-file execution timeouts and managed recovery**. WebUI, Router, and API Server support `--task-timeout`, defaulting to `3600` seconds from acquiring an execution slot through parsing and server-side artifact packaging. Timed-out tasks return `task_timeout`. A standalone API stops accepting new work and relies on its deployment host to recreate the service. Router supervises local workers from the parent process, reclaims timed-out workers and model subprocesses, and restarts the service even when execution threads, the event loop, or cancellation cleanup stall.
- **Improve WebUI recovery and process cleanup**. Local WebUI uses Router to manage a single worker, displays recovery status, and resumes queued requests awaiting submission once the service is ready. Other unfinished requests on the replaced worker return `worker_restarted`, and affected files can be retried manually. Improve Windows process-tree, temporary-directory, and control-channel cleanup, surface model preload failures, and stop automatic recovery after three consecutive startup failures.
- **Keep image payloads out of Doclib full-text indexes**. Build search text from body content, formulas, and figure or table descriptions before applying the character budget, preventing embedded image base64 data from crowding out searchable text. Rebuild existing indexes from cached parse results during upgrade while preserving cross-page continuations. Documents with incomplete caches record a migration reason and can resume migration after restoring or reparsing the cache and restarting Doclib.
- **Check vLLM and Transformers compatibility before startup**. Detect the incompatible combination of `vllm<0.29.0` and `transformers>=5.23.0` before engine initialization, with actionable guidance to upgrade vLLM or select a compatible Transformers range.
- **Update DocVortex**. Raise the minimum version to `0.6.24` for native document parsing and shared rendering improvements.

**Configuration no

</details>

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `54d93b7`

发布时间：2026-11-16（5 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/54d93b7949269cd63559e496c89f816f775bf17a)

添加 Telo、Elunvi Games，同事AI 订单台账核查技能归入程序员版面

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `a0613aa`

发布时间：2026-11-16（5 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/a0613aad909f7b2dcdc87b1d9b51eff5544ab93a)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202611162234`

发布时间：2026-11-16（2 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202611162234)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `f5de5df`

发布时间：2026-11-16（7 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/f5de5dffe792b8253406587b92cc4296bef36560)

*（原文，翻译暂不可用）*

20261116

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `bc6f768`

发布时间：2026-11-16（2 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/bc6f7680e137f297032a6485328ca4aee60c4960)

*（原文，翻译暂不可用）*

Update 2026/11/17

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `24e8fea`

发布时间：2026-11-17（1 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/24e8fea365f8a827fb5471dbdfd281a6dbac0dd4)

*（原文，翻译暂不可用）*

2026-11-17

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 35 分钟前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-17 | 1 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.1` | 测试版 | 2026-11-17 | 1 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-16 | 2 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611162234` | 正式版 | 2026-11-16 | 2 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.12.0` | 正式版 | 2026-11-16 | 5 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-16 | 5 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-16 | 5 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-16 | 6 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-16 | 7 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 7 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.71` | 正式版 | 2026-11-16 | 7 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 9 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.16.3-release` | 正式版 | 2026-11-16 | 9 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3.4-beta` | 测试版 | 2026-11-16 | 10 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-16 | 11 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.25` | 正式版 | 2026-11-16 | 13 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-16 | 14 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc01` | 测试版 | 2026-11-16 | 15 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.16-8660.1c6f945` | 正式版 | 2026-11-16 | 16 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-16 | 17 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-16 | 18 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-16 | 19 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-7673e73` | 正式版 | 2026-11-16 | 20 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.5` | 正式版 | 2026-11-16 | 20 小时前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-16 | 22 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.19` | 正式版 | 2026-11-16 | 23 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-16 | 23 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `cli-v4.9.2` | 正式版 | 2026-11-16 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-15 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-alpha.1` | 测试版 | 2026-11-15 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.13.2` | 正式版 | 2026-11-15 | 1 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 1 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-15 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.3` | 测试版 | 2026-11-15 | 1 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.8.0` | 正式版 | 2026-11-15 | 1 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-15 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.6` | 测试版 | 2026-11-15 | 1 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 2 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 2 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 2 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.14.4` | 正式版 | 2026-11-14 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 2 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7` | 正式版 | 2026-11-14 | 2 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.0` | 正式版 | 2026-11-14 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-13_22-33` | 正式版 | 2026-11-13 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 3 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v51` | 正式版 | 2026-11-13 | 3 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.327` | 正式版 | 2026-11-13 | 3 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 3 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 3 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 3 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 3 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.4` | 正式版 | 2026-11-13 | 3 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 4 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 4 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 4 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 4 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 4 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 4 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 4 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 4 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 4 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 5 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 5 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 5 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 5 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 5 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 6 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 6 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 6 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 6 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 6 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 6 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 6 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 7 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 7 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 7 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 8 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 8 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 8 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 8 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 8 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 9 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 9 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 9 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 9 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 10 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 10 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 10 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 11 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 12 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 12 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 13 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 13 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 13 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 13 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 13 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 13 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 13 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 14 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 14 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 15 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 15 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 15 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 15 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 16 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 17 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 18 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 20 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 20 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 21 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 22 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 22 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 23 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 24 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 25 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 29 天前 |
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
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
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