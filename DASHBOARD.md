# ⭐ Star 动态看板

> 生成时间：2026-11-05 10:31:54 UTC ｜ 共 211 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（11）

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v40`

发布时间：2026-11-05（4 小时前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v40)

WorkBuddy Daily v40（脚本 v3.39）· 任务快照与国际版并发保护

- 国内版引入任务阶段快照，桌面、小程序、等级任务统一读取；已完成、已锁定、未下发项不再逐项重复扫描，最终补领仍实时回读。
- claim 幂等按已确认 receipt、明确 claimed/claimed=true 和真实奖励字段收口；空回执、completed 滞后、字符串零值和空容器不再误报到账或重复领取。
- 国际版 refresh 增加线程锁、跨进程文件锁、锁内 RT+AT CAS、原子替换和 AT 重建；hydrate 后预检 401 仍会强制续期并二次预检。
- 国际版新增 `--report-only`：只执行 `/v2/report` 活跃上报与必要只读预检/续期，不探测或领取任务/奖励，不跑保活和网页会话。
- 国内版与国际版新增 `11-128 / unapproved channel` 独立分类，不刷新 Token、不按 11140 账号风控处理。
- 动态 expert_use_* 在某任务源快照失败时保留 fallback 发现；REPORT_GAP 仅对真实执行动作生效。
- 验证：117/117 unittest、py_compile、Python 3.8 AST、diff-check 与敏感扫描通过。未使用真实账号做线上奖励到账回读。

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.6.2`

发布时间：2026-11-05（6 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.6.2)

*（原文，翻译暂不可用）*

## Features

- **`/open` occasion `check_in`** (#491)
  - **When she speaks.** When the user has sent at least one message in the session, the persona opens by asking how the thing they last talked about turned out.
  - **When she doesn't.** With no user message in the session, the call returns `greeting: null` without generating, the same as `returning`.
  - **How it reads back.** The response `occasion` and the row's `metadata.proactive` are both `check_in`.
- **Chat actions `french_kiss`, `hug_from_behind` and `tease`** (#491)
  - The judge accepts or refuses them like `kiss`, `hug`, `touch` and `lick`, and a refusal drops chemistry one tier.
  - Whichever of `kiss` and `french_kiss` is accepted first writes the journal's first kiss, once per relationship.

## Compatibility

No migration. The HTTP changes are additive: a body without the new values behaves as in v2.6.1.

Crate users: `eros_engine_core::types::UserAction` gains `FrenchKiss`, `HugFromBehind` and `Tease`, so an exhaustive `match` on it needs three new arms.

---

### [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) `📝 提交` `d661183`

发布时间：2026-11-05（4 小时前）｜ [查看提交](https://github.com/DUNHKpcc/Claude-Guardian/commit/d661183567ed6cb15bd0f7c4d73d65bf2b5698eb)

*（原文，翻译暂不可用）*

test: decode workflow CLI output as UTF-8 on Windows

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.3.5`

发布时间：2026-11-05（2 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.3.5)

- 适配了官方 Telegram Desktop 7.3.5
- 对全局搜索进行了改善，这使得频道、应用、图片、视频和语音分类支持按关键词查询，并在切换分类时保留关键词
- 对大封面播放器进行了改善，这使得窗口可调整大小并记住尺寸，播放列表随窗口宽度切换布局，拖动进度时保持展开
- 新增了临时播放调速操作，现在可以长按倍速按钮以两倍速播放，横向拖动调整速度，松开后恢复保存的倍速
- 对附件下载进行了改善，这使得不同账号可以复用已下载文件，同时下载同一附件时避免产生重复副本
- 对音乐下载指示进行了改善，这使得进度跟随在线播放缓存变化，整首音乐缓存完成后隐藏下载指示
- 新增了消息“更多”子菜单，现在可以将扩展操作放入明确的子菜单，无需按住修饰键显示
- 调整了私聊清空记录的行为，现在默认勾选同时为双方删除
- 修复了关于最近使用贴纸的错误，该问题曾导致移除的贴纸必须等鼠标离开面板后才消失
- 对输入区控件进行了改善，这使得媒体图标更小且风格统一，隐藏附件按钮后编辑控件仍保留正确间距
- 修复了关于账号菜单、账号切换和锁屏过渡的错误，该问题曾导致按压背景出现深色矩形、过渡出现空白帧或分组跳动
- 修复了关于设置和会员页面的错误，该问题曾导致滚动后嵌套控件被错误裁剪
- 对简体中文翻译进行了改善，这使得礼物、播放提示、通知和钱包等文案更加完整，聊天相关用词保持一致

<details><summary>查看原文</summary>

- Adapted to official Telegram Desktop 7.3.5
- Improved global search, which now supports keyword searches in channel, app, photo, video and voice-message categories and preserves the query when switching categories
- Improved the expanded music player, which now supports resizing, remembers its size across view changes, adapts playlist placement to window width, and stays open when seeking
- Added temporary playback speed controls, so you can now hold the speed button for double-speed playback and drag horizontally to adjust it before releasing to restore your saved speed
- Improved attachment downloads, which now reuse completed files across accounts and avoid duplicate copies during concurrent downloads of the same attachment
- Improved music download indicators, which now follow streaming-cache progress and disappear when the full track is cached
- Added a More submenu for message actions, so you can now place extended actions in an explicit submenu instead of revealing them with modifier keys
- Changed how private-chat history deletion works; it now selects deletion for both participants by default
- Fixed an issue with recent stickers that previously caused removed stickers to remain visible until the pointer left the panel
- Improved compose controls, which now use smaller, consistent media icons and keep edit controls properly spaced when the attachment button is hidden
- Fixed an issue with account menus and account or lock-screen transitions that previously caused dark rectangular press backgrounds, blank frames or folder jumps
- Fixed an issue with settings and Premium pages that previously caused nested controls to be clipped incorrectly after scrolling
- Improved Simplified Chinese translations, which now cover more gift, playback, notification and wallet text and use consistent chat terminology

</details>

---

### [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) `📝 提交` `53d3927`

发布时间：2026-11-05（7 小时前）｜ [查看提交](https://github.com/freestylefly/awesome-gpt-image-2/commit/53d3927ee3c45f6c54a12d86aabcf5c921670e11)

*（原文，翻译暂不可用）*

docs: add Deepsider API as third sponsor

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `b0ea9e4`

发布时间：2026-11-05（4 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/b0ea9e41ec6700a7ac4c4e1cb7b7ed0c2b9a1c1a)

perf: 预编译域名与 hosts 匹配索引，统一开关命名

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.3-beta.1`

发布时间：2026-11-05（6 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.3-beta.1)

## 有所闻 NewsNook v1.9.3-beta.1

### 订阅与 RSS 目录
- 从正式版 v1.9.2 同步全部已验收功能：38,957 条离线 RSS 来源、62 个专题，以及 Bilibili、微信公众号、微博的已验证来源与检索标签。
- 沿用 RSSHub 公共实例优先级与订阅前实际内容预览，过滤未验证及当前连接失败的目录候选。

### 阅读与媒体
- 包含正式版 v1.9.2 的墨水屏分页、CMS 站点导航及媒体探测改进。

### 浏览器与隐私
- 包含正式版 v1.9.2 的无痕浏览隔离和浏览器交互优化。

### 其它
- 进入 1.9.3 Beta 版本周期；更新通道与正式版独立，不影响 Stable 用户。
- 版本号 1.9.3-beta.1

**完整变更记录**：https://github.com/t59688/newsnook/compare/v1.9.2...v1.9.3-beta.1

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `a8f9bb5`

发布时间：2026-11-05（2 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/a8f9bb592e7ede3e68ca8e6a057053b61c9315b4)

*（原文，翻译暂不可用）*

收录 dola

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.16`

发布时间：2026-11-05（6 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.16)

# Ekko Studio 0.8.16 更新日志

日期：2026-11-05

1. 群聊页面新增一次性停用与迁移提示，建议将现有工作转到 Bot；确认后在同源浏览器或桌面端记住并同步到其他标签页，不指定停用日期，也不自动迁移数据 (#3693)
2. Bot 等待后台任务时由宿主暂停当前回合，减少重复查询耗尽模型步数；无浏览器连接时仍处理结果回传，并恢复中断、启动前停止及重启后的终态通知 (#3690)
3. 任务详情中的人工续聊直接在原任务追加，无需先等待协调模型判断；结果回传携带本轮人工指令和附件，帮助 Bot 按最新要求理解结果，关联验收也保留该上下文 (#3691)
4. 完善多轮 Bot 协作、阶段完成确认与停止状态恢复，保留原始结果并限制状态确认重试；允许当前协作 Bot 继续未完成任务，同时保留已完成同伴、路由、轮次和过期回调隔离 (#3675, #3680)
5. 独立验收期间活动胶囊仅显示当前执行者；验收通过后同时展示开发与验收任务卡，各自打开对应执行，实时消息与重载历史保持一致 (#3682)
6. 切换 Bot 或 Agent 对话时保留面板、宽度、工具页签及各 Bot 的 Agent 选择，工作区按用户显式开关保持；统一面板顺序、任务 Agent 身份和浏览器定位，并防止过期读取覆盖当前内容 (#3676)
7. 桌面端语音输入使用服务端当前启用的本地或云端 STT 配置，缺少配置时引导设置；识别失败可重试，停止时保留最终文字并避免重复或过期回填，闲置提示可点击外部收起 (#3688)
8. 排队消息正确解析文本和附件，预览展示附件文件名，纯附件消息也有内容；消息同时带有原生附件和序列化内容时只渲染一份附件 (#3668)
9. 扩展管理提示词要求：安装、卸载或配置 Skill、MCP、Plugin 前，若未明确目标 Agent，先列出 Agent 并询问用户；取消或超时不代选，普通查询和使用已有扩展不受影响 (#3683)
10. 修复 OpenCode 子进程继承过期 PWD、OLDPWD 导致相对路径偏离工作区的问题，统一进程工作目录、PWD 和 --dir 参数 (#3684)
11. 修复桌面安装包中的更新源地址，指向 /latest 目录，使更新清单中的相对安装包路径能够正确下载，并增加配置检查 (#3677)
12. 补充 Bot 协作回归验证：保留原有流程，不额外追加创建者汇报，不重放旧汇报队列，显式接收者仅接收一次，状态查询不触发额外操作；该 PR 的净改动仅为测试 (#3678)

范围：`v0.8.15`（`3f3cb7cc23cde8daccbffb243f9b2cd1a0c28481`）→ 内容基线 `d90b0257e47d2c62ff391cf3f3bf1361e1c0a0ef`。共 13 个已合并 PR；#3678 的内部撤回仅保留测试净改动，#3673/#3674 未单独合并；发版准备 PR #3694。

桌面 Hermes runtime 沿用 0.22.5，源码固定 v0.22.5 / bf0203a794a07aac3ff764972ab9087baa4e4f4e。Android 与 MCU 不在本轮范围。

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `04bef78`

发布时间：2026-11-05（54 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/04bef7851ded2b86944584af1125df8809b2c6cb)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.05-8586.660ff9b`

发布时间：2026-11-05（2 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.05-8586.660ff9b)

*（原文，翻译暂不可用）*

Source commit: 660ff9b95deebf2a8e52ce71c1a30dbf9f8a5615

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-05 | 54 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-05 | 2 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.3.5` | 正式版 | 2026-11-05 | 2 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.05-8586.660ff9b` | 正式版 | 2026-11-05 | 2 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v40` | 正式版 | 2026-11-05 | 4 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-05 | 4 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-05 | 4 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.16` | 正式版 | 2026-11-05 | 6 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.1` | 测试版 | 2026-11-05 | 6 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.2` | 正式版 | 2026-11-05 | 6 小时前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-05 | 7 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-05 | 7 小时前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | — | 提交 | 2026-11-05 | 8 小时前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 9 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-05 | 9 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-05 | 10 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-04 | 11 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611042234` | 正式版 | 2026-11-04 | 11 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-04 | 12 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.8.0` | 正式版 | 2026-11-04 | 13 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-04 | 13 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta05` | 测试版 | 2026-11-04 | 14 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.3` | 正式版 | 2026-11-04 | 18 小时前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-11-04 | 19 小时前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 20 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 21 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `13-1.13` | 正式版 | 2026-11-04 | 21 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.7-released` | 正式版 | 2026-11-04 | 21 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 23 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.2` | 正式版 | 2026-11-04 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.0` | 测试版 | 2026-11-04 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3062` | 测试版 | 2026-11-04 | 1 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.1.1-beta15` | 测试版 | 2026-11-03 | 1 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 1 天前 |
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
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-03 | 2 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 2 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 2 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.324` | 正式版 | 2026-11-03 | 2 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.1` | 正式版 | 2026-11-03 | 2 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 测试版 | 2026-11-03 | 2 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-03 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.22.0` | 正式版 | 2026-11-02 | 2 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.0` | 正式版 | 2026-11-02 | 2 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 2 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.1.0` | 测试版 | 2026-11-02 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.5` | 正式版 | 2026-11-02 | 3 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 3 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 3 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.1` | 正式版 | 2026-11-01 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-01_22-33` | 正式版 | 2026-11-01 | 3 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 3 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `119-1.1.9` | 正式版 | 2026-11-01 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0-dev.4` | 测试版 | 2026-11-01 | 3 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 3 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 3 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.4` | 正式版 | 2026-11-01 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-01 | 3 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.73.0` | 正式版 | 2026-11-01 | 4 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 4 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 4 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 4 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.10.31` | 正式版 | 2026-10-31 | 4 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 4 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `530-5.3.0` | 正式版 | 2026-10-31 | 5 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 5 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.10.31.1-release` | 正式版 | 2026-10-31 | 5 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `pre-release` | 测试版 | 2026-10-31 | 5 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.3` | 正式版 | 2026-10-30 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 5 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 6 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-10-30 | 6 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 6 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-10-29 | 7 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.5.0` | 正式版 | 2026-10-28 | 8 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-10-28 | 8 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `23-0.0.22` | 正式版 | 2026-10-28 | 8 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 8 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 9 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 9 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.7` | 正式版 | 2026-10-27 | 9 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.8.0` | 正式版 | 2026-10-26 | 9 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `3-1.1.1` | 正式版 | 2026-10-26 | 9 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 9 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 10 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 10 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.1.10` | 正式版 | 2026-10-25 | 10 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 10 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 11 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 11 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 12 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 12 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 14 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.7` | 正式版 | 2026-10-22 | 14 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 14 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 16 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 18 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 20 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 20 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 21 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 21 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 22 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 22 天前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 26 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-10-08 | 27 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.5` | 正式版 | 2026-10-08 | 28 天前 |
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
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 3 个月前 |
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
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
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