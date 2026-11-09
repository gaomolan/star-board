# ⭐ Star 动态看板

> 生成时间：2026-11-09 21:14:32 UTC ｜ 共 213 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（12）

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `skill-v4.8.2`

发布时间：2026-11-09（1 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.8.2)

- **命名中断，而不是归咎于您。** 当 GitHub 或 impeccable.style 通过服务器错误应答下载时，“安装”和“更新”会说明是谁的中断并指向其状态页面。他们不再建议更新 CLI，这无济于事。感谢@ismaelthesilva 和@MihalKazi 的报告。

- **通过您自己的端点生成图像。** `generate-image` 读取 `OPENAI_BASE_URL`，这是 OpenAI SDK 使用的变量，因此它可以在代理后面或兼容的网关上工作。

- **通过干净的撤消设置代理。** “无可挑剔的代理”向 Claude Code 和 Codex 添加了钩子、MCP 服务器和指令块，仅删除它添加的内容，并保留您更改的任何内容。 “完美代理列表”报告每个设置及其状态。

<details><summary>查看原文</summary>

- **Outages named, not blamed on you.** When GitHub or impeccable.style answers a download with a server error, `install` and `update` say whose outage it is and point to its status page. They no longer suggest updating the CLI, which could not help. Thanks to @ismaelthesilva and @MihalKazi for the reports.

- **Images through your own endpoint.** `generate-image` reads `OPENAI_BASE_URL`, the variable the OpenAI SDKs use, so it works behind a proxy or with a compatible gateway.

- **Agent setup with a clean undo.** `impeccable agents` adds hooks, MCP servers and instruction blocks to Claude Code and Codex, removes only what it added, and leaves anything you changed alone. `impeccable agents list` reports each setup and its state.

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `a040b22`

发布时间：2026-11-09（7 分钟前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/a040b22b96fb3a66612c7d5291e189802b1476de)

同步引擎

---

### [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) `✅ 正式版` `5-1.1.3`

发布时间：2026-11-09（10 小时前）｜ [查看 Release](https://github.com/pgntgz/ClipBait/releases/tag/5-1.1.3)

1. 修护了长包名UI渲染问题
2. 积分榜功能扩展
3. 修护远程接口的一些问题
4. 规范化发布流程

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.4.1.2`

发布时间：2026-11-09（6 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.1.2)

- 修复了主动删除的消息仍从本地历史缓存恢复，或残留在已删除消息留档中的问题
- 改善了聊天切换效果，输入区保持稳定，恢复草稿时不再因高度变化而闪动
- 修复了聊天历史尚未加载完成时，跳转到最新消息会突然跳动的问题
- 修复了聊天背景遮住窗口材质，以及调整窗口大小后显示过期尺寸背景的问题
- 修复了设置本地密码后重启，解锁后聊天文件夹栏不显示的问题
- 修复了打开消息链接时，目标消息尚未加载便提示消息不存在的问题
- 改善了测试版更新，测试版现在使用独立的更新源

<details><summary>查看原文</summary>

- Fixed an issue with manually deleted messages that previously allowed them to reappear from local history caches or remain in the deleted-message archive
- Improved chat switching, which now keeps the input area steady and restores draft height without flickering
- Fixed an issue with jumping to the latest messages that previously caused an abrupt jump while chat history was still loading
- Fixed an issue with chat backgrounds that previously covered window materials or displayed an outdated size after resizing the window
- Fixed an issue with passcode-protected startup that previously left chat folders hidden after unlocking
- Fixed an issue with message links that previously reported missing messages before the requested messages had loaded
- Improved beta updates, which now use a dedicated update feed

</details>

---

### [crimera/piko](https://github.com/crimera/piko) `✅ 正式版` `v3.11.0`

发布时间：2026-11-09（10 小时前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.11.0)

## 3.11.0 (2026-11-09)

### 错误修复

* **ci:** 标准化 Gradle Windows 包装器行结尾 (571b62c)
* **Instagram - 禁用分析：** 启用时应用程序数据会膨胀 (#2243) (c4d73df)
* **Instagram:** 添加 `obrf`、`vrfl`、`rpxt` 到链接清理列表 (#2118) (e76e726)
* **Instagram：** 将推荐的标志标签与其切换状态对齐 (b49c06b)
* **Instagram：** 允许克隆运行而无需添加设置 (de8011b)
* **Instagram：** 更改视频占位符图标 (40f1531)
* **Instagram：** 正确的重启策略并清除禁用的媒体标题 (aceb512)
* **Instagram：** 正确保存的视频标签和复制的媒体链接 (6040b5b)
* **Instagram：** 使用 Patcher 2.0.1 修复隐藏提要帖子 (abfc1c7)
* **Instagram：** 保持首页托盘故事系统栏纯黑色（20529a8）
* **Instagram：** 跨主题保持故事背景纯黑色 (707c1a9)
* **Instagram：** 立即加载个人资料图片并刷新过期的 URL (ca28e82)
* **Instagram：** 本地化故事时间戳和剩余时间 (e504c4d)
* **Instagram：** 主题更改后保留设置滚动位置 (fd6ec7e)
* **Instagram：** 跨模式娱乐保留设置状态 (0991518)
* **Instagram：** 启用用户证书防止设置崩溃 (42ea887)
* **Instagram：** 自动替换主题覆盖以避免 SIGBUS (#2213) (2e45a89)，关闭 #2211
* **Instagram：** 解决已删除的消息用户名并改进 UI (c998eaf)
* **Instagram：** 安装安装更改后恢复行为 (0bc1c9f)
* **Instagram：** 恢复保存的即时空状态布局 (52e56db)
* **Instagram：** 关闭自定义对话框后恢复故事 (a02dd7a)
* **Instagram：** 重复使用本地化的保存按钮标签 (094dea7)
* **Instagram：** 清理 `cplk` 跟踪参数 (#2117) (404ad37)
* **Instagram：** 清理 `mdxt` 跟踪参数 (#2113) (537d5bf)
* **Instagram：** 以实际尺寸保存视频封面 (#2226) (f3d88b5)

### 新功能

* **Instagram：** 添加隐藏隐藏 r 的设置

<details><summary>查看原文</summary>

## 3.11.0 (2026-11-09)

###  Bug Fixes

* **ci:** Normalize Gradle Windows wrapper line endings (571b62c)
* **Instagram - Disable analytics:** App data bloats when it is enabled (#2243) (c4d73df)
* **Instagram:** Add `obrf`, `vrfl`, `rpxt` to link sanitization list (#2118) (e76e726)
* **Instagram:** Align recommended flag labels with their toggle states (b49c06b)
* **Instagram:** Allow Clone to run without Add settings (de8011b)
* **Instagram:** Change the video placeholder icon (40f1531)
* **Instagram:** Correct restart policies and clear disabled media captions (aceb512)
* **Instagram:** Correct saved video labels and copied media links (6040b5b)
* **Instagram:** Fix hide feed posts with Patcher 2.0.1 (abfc1c7)
* **Instagram:** Keep home tray story system bars pure black (20529a8)
* **Instagram:** Keep story backgrounds pure black across themes (707c1a9)
* **Instagram:** Load profile pictures immediately and refresh expired URLs (ca28e82)
* **Instagram:** Localize story timestamps and remaining time (e504c4d)
* **Instagram:** Preserve settings scroll position after theme changes (fd6ec7e)
* **Instagram:** Preserve settings state across modal recreation (0991518)
* **Instagram:** Prevent settings crash with user certificates enabled (42ea887)
* **Instagram:** Replace theme overlays atomically to avoid SIGBUS (#2213) (2e45a89), closes #2211
* **Instagram:** Resolve deleted message usernames and improve the UI (c998eaf)
* **Instagram:** Restore behavior after mount install changes (0bc1c9f)
* **Instagram:** Restore saved Instants empty-state layout (52e56db)
* **Instagram:** Resume stories after closing custom dialogs (a02dd7a)
* **Instagram:** Reuse localized save button labels (094dea7)
* **Instagram:** Sanitize `cplk` tracking parameter (#2117) (404ad37)
* **Instagram:** Sanitize `mdxt` tracking parameter (#2113) (537d5bf)
* **Instagram:** Save video covers at their real size (#2226) (f3d88b5)

###  New Features

* **Instagram:** Add a setting to hide the hidden r

</details>

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.12.11`

发布时间：2026-11-09（4 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.12.11)

*（原文，翻译暂不可用）*

Douzy Desktop 0.12.11

## 本版修复

- 修复 YouTube 字幕限流或下载失败导致主视频中断的问题，保留真实媒体失败的正确提示。
- 修复评论限流时被保存为空文件的问题，并支持补抓未完整获取的评论。

## Downloads

- **macOS Apple Silicon:** `Douzy-arm64.dmg`
- **macOS Intel:** `Douzy-x64.dmg`
- **Windows x64:** `Douzy-Setup.exe`

## Installation

- macOS 使用自签名且未公证，Windows 安装包未签名，首次启动可能被系统拦截：
  - **macOS**：右键点击 Douzy.app 选「打开」，或先执行
    `xattr -cr /Applications/Douzy.app`。
  - **macOS 钥匙串**：从 0.12.4 及更早版本升级后，macOS 会询问是否允许 Douzy 访问「Douzy Safe Storage」，
    请选「始终允许」；之后再升级不会再询问。误点拒绝请退出重开 Douzy 后再选允许。
  - **Windows**：SmartScreen 提示时选「更多信息 → 仍要运行」。
- Windows 新版为 per-machine 安装；旧版用户建议先卸载旧副本再安装。
- Telegram 需要用户自己的 `api_id` / `api_hash`，不填不影响其他平台。
- 标准版单链接任务入口无需邀请码；批量队列和高级 UI 流程仍需内测资格。

zy-arm64.dmg
d78a8db796ed7c8030928cb8fcb2134141ea89880c9483999812f839b735c8e8  Douzy-x64.dmg
f59d3b19d9603810332b29c9ce5ee252977148df7cb0ade5ceb09c34a4c46a41  Douzy-Setup.exe
```

---

### [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) `🧪 测试版` `4.3.0-beta06`

发布时间：2026-11-09（1 小时前）｜ [查看 Release](https://github.com/T8RIN/ImageToolbox/releases/tag/4.3.0-beta06)

* 改进了嵌入式图库查看器#3302 
  - 添加了图库设置组，其中包含列数、文件大小、格式切换和语义照片搜索
  - 添加了捏合缩放和 1-20 列滑块，默认为“自动”
  - 添加了自动隐藏快速滚动条，可在拖动时显示日期和时间
* 改进的拼贴制作器
  - 5684 个新的拼贴布局
  - 最喜欢的布局
  - 可定制的个人图像槽
  - 可重复使用的拼贴风格
  - 每个布局最多支持 100 张图像
  - 导出项目以供以后重用
  - 新的用户界面和改进的用户体验
* 添加了在嵌入式选择器中启用图库样式选择的功能#3317
* 增加了在等待长时间运行的任务时玩 35 款游戏的能力以及独立玩游戏的专用工具
  - 迪诺
  - 涂鸦跳跃
  - 飞扬的鸟
  - 塔楼建造者
  - 乒乓球
  - 2048
  - 蛇
  - 俄罗斯方块
  - 复古赛车手
  - 跳弹
  - 小行星
  - 水果片
  - 刀击中
  - 导弹司令部
  - 河跳
  - 打地鼠
  - 西蒙说
  - 泡泡爆破
  - 钓鱼
  - 超级六边形
  - 轰炸机
  - 扫雷
  - 重力翻转
  - 迷宫追逐者
  - 锯齿形调整浪
  - 伐木工
  - 轨道生存
  - 月球着陆器
  - 打砖块
  - 光循环
  - 飞行控制
  - 篮球
  - 激光镜
  - 流程连接
  - 平衡塔
* 修复了 #3326 启用的保存到原始文件夹时保存新图像的问题
* 各种性能改进和错误修复

<details><summary>查看原文</summary>

* Improved embedded gallery viewer by #3302 
  - Added a Gallery settings group with column count, file size, format toggles, and semantic photo search
  - Added pinch-to-zoom and a slider for 1–20 columns, with Auto as the default
  - Added auto-hiding fast scroller that shows the date and time while dragging
* Improved Collage Maker
  - 5684 new collage layouts
  - Favorite layouts
  - Customizable individual image slots
  - Reusable collage styles
  - Support up to 100 images per layout
  - Export project for later reuse
  - New UI with improved UX
* Added ability to enable gallery style selection in embedded picker by #3317
* Added ability to play 35 games while waiting for long-running tasks and dedicated tool to play them independently
  - Dino
  - Doodle Jump
  - Flappy Bird
  - Tower Builder
  - Ping Pong
  - 2048
  - Snake
  - Tetris
  - Retro Racer
  - Ricochet
  - Asteroids
  - Fruit Slice
  - Knife Hit
  - Missile Command
  - River Hop
  - Whack-a-Mole
  - Simon Says
  - Bubble Pop
  - Fishing
  - Super Hexagon
  - Bomber
  - Minesweeper
  - Gravity Flip
  - Maze Chaser
  - ZigZag
  - Timberman
  - Orbit Survival
  - Lunar Lander
  - Brick Breaker
  - Light Cycles
  - Flight Control
  - Basketball
  - Laser Mirrors
  - Flow Connect
  - Balance Tower
* Fixed saving of new images when save to original folder enabled by #3326
* Various performance improvements and bug fixes

</details>

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `a139b9e`

发布时间：2026-11-09（1 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/a139b9e61c6ff6651fe5080de49a2140e2eb0086)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) `🧪 测试版` `draft`

发布时间：2026-11-09（5 小时前）｜ [查看 Release](https://github.com/hiddify/hiddify-app/releases/tag/draft)

**根据您的操作系统下载：**

**根据您的操作系统下载：**

## 下载

操作系统
下载
下载
病毒总数

安卓

通用APK 

APK ARMv8 

APK ARMv7 

64位APK 

窗户

MSIX x64 

设置x64 

便携式 x64 

macOS（v10.15+）

DMG 通用 

包装通用 

iOS系统

国际音标 iOS 

-

Linux

应用程序图像 x64 

AppImage x64 (tar.gz) 

Deb 包 x64 

Rpm 包 x64 

多合一 x64 (install.sh) 

**所有更改列表：** 更改日志

<details><summary>查看原文</summary>

**Download based on your OS:**

**بر اساس سیستم عامل خود دانلود کنید:**

## Downloads

OS
Download
Downloads
VirusTotal

Android

APK Universal 

APK ARMv8 

APK ARMv7 

APK x64 

Windows

MSIX x64 

Setup x64 

Portable x64 

macOS (v10.15+)

DMG Universal 

PKG Universal 

iOS

IPA iOS 

-

Linux

AppImage x64 

AppImage x64 (tar.gz) 

DebPackage x64 

RpmPackage x64 

All-in-one x64 (install.sh) 

**List of all changes:** ChangeLog

</details>

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `e0f042b`

发布时间：2026-11-09（2 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/e0f042bb090ac939f947026259ca7dbf8bea1ee0)

*（原文，翻译暂不可用）*

20261109

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.11.09.1-release`

发布时间：2026-11-09（8 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.11.09.1-release)

*（无更新说明）*

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.09-8615.5e169d9`

发布时间：2026-11-09（5 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.09-8615.5e169d9)

源提交：5e169d996cfa48368babbe95cb6dd43fb743bd8e

<details><summary>查看原文</summary>

Source commit: 5e169d996cfa48368babbe95cb6dd43fb743bd8e

</details>

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-09 | 7 分钟前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.8.2` | 正式版 | 2026-11-09 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-09 | 1 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 1 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-09 | 2 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.12.11` | 正式版 | 2026-11-09 | 4 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-09 | 5 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.09-8615.5e169d9` | 正式版 | 2026-11-09 | 5 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.1.2` | 正式版 | 2026-11-09 | 6 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.09.1-release` | 正式版 | 2026-11-09 | 8 小时前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `5-1.1.3` | 正式版 | 2026-11-09 | 10 小时前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.0` | 正式版 | 2026-11-09 | 10 小时前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.5` | 正式版 | 2026-11-09 | 10 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-09 | 11 小时前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 11 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.1` | 正式版 | 2026-11-09 | 11 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.6.0` | 正式版 | 2026-11-09 | 12 小时前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 12 小时前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-09 | 13 小时前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 15 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.20` | 正式版 | 2026-11-09 | 16 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.2.9` | 正式版 | 2026-11-09 | 16 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3099` | 测试版 | 2026-11-09 | 16 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-09 | 19 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-09 | 21 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-08 | 22 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611082234` | 正式版 | 2026-11-08 | 22 小时前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 1 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-979e175` | 测试版 | 2026-11-08 | 1 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-08 | 1 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 1 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.326` | 正式版 | 2026-11-08 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-08 | 1 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 1 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2-alpha.1` | 测试版 | 2026-11-08 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-08 | 1 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-08 | 1 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `16-1.16` | 正式版 | 2026-11-08 | 1 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | — | 提交 | 2026-11-08 | 1 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 1 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.3` | 正式版 | 2026-11-07 | 1 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.16` | 正式版 | 2026-11-07 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.3` | 测试版 | 2026-11-07 | 2 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 2 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `74-12.41.0-prod.01` | 正式版 | 2026-11-07 | 2 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v42` | 正式版 | 2026-11-07 | 2 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 2 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 2 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 2 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8-pre1` | 测试版 | 2026-11-06 | 3 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 3 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-06 | 3 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.12.8` | 正式版 | 2026-11-06 | 3 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 3 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.0` | 正式版 | 2026-11-06 | 3 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 3 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.1` | 测试版 | 2026-11-06 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-05_22-33` | 正式版 | 2026-11-05 | 3 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.8` | 正式版 | 2026-11-05 | 4 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 4 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-05 | 4 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-05 | 4 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.3` | 正式版 | 2026-11-04 | 5 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 5 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-04 | 5 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.1.7-released` | 正式版 | 2026-11-04 | 5 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.3` | 正式版 | 2026-11-04 | 5 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 5 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 6 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 6 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 6 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.3-1` | 正式版 | 2026-11-03 | 6 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-03 | 6 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 6 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 6 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 6 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 6 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 6 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 7 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | — | 提交 | 2026-11-02 | 7 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 7 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 8 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 8 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `119-1.1.9` | 正式版 | 2026-11-01 | 8 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 8 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 8 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 8 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 8 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.6` | 正式版 | 2026-10-31 | 9 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 9 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-10-31 | 9 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.6` | 正式版 | 2026-10-30 | 10 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 10 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 11 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 13 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.1` | 正式版 | 2026-10-27 | 13 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 13 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 14 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `2.5.4` | 正式版 | 2026-10-26 | 14 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 14 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-10-25 | 15 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.8.0` | 正式版 | 2026-10-25 | 15 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 15 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 16 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 16 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 18 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.33` | 正式版 | 2026-10-21 | 19 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.29` | 正式版 | 2026-10-20 | 20 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 22 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 24 天前 |
| [NEORUAA/MeiloX](https://github.com/NEORUAA/MeiloX) | `1.55.1` | 正式版 | 2026-10-16 | 24 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 25 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 25 天前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 26 天前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 27 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `android` | 正式版 | 2026-10-10 | 29 天前 |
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
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `V1.8.0` | 正式版 | 2026-09-19 | 1 个月前 |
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
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 3 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 4 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 4 个月前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.1.13` | 正式版 | 2026-06-22 | 4 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 4 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 4 个月前 |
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