# ⭐ Star 动态看板

> 生成时间：2026-12-05 08:40:07 UTC ｜ 共 230 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（18）

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.68.0`

发布时间：2026-12-05（3 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.68.0)

*（原文，翻译暂不可用）*

Win顺 0.68.0 让鼠标手势多了一种用法：把鼠标顶住屏幕边滚滚轮，每条边向上、向下各做一件事，比如左边调音量、右边调亮度；资源管理器标签页可以像浏览器一样按 `Ctrl+Shift+T` 找回刚关掉的标签页。截图写完一段字在别处点一下就能接着写，连按两次 `Alt+Tab` 不再误开搜索框，没装显卡驱动的电脑会提示一次为什么会卡。

## 下载 · Downloads

- **WinShun-0.68.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.68.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.68.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror

插件库里的鼠标手势更新到 2.4.0、资源管理器标签页更新到 1.3.0、截图与录屏更新到 1.1.58，权限都不变，已装的会自动更新。其他官方插件这一版没有变化。

The plugin library has Mouse gestures 2.4.0, Explorer tabs 1.3.0 and Screenshot and recording 1.1.58, permissions unchanged; installed copies update by themselves. The other official plugins are unchanged.

## 新功能 · What's new

- **贴着屏幕边滚滚轮（鼠标手势 2.4.0，#570）。** 把鼠标推到屏幕边上顶住，再滚滚轮，滚一格做一次。四条边的向上滚、向下滚各设一个动作，比如左边调音量、右边调亮度、上边切换标签页。顶住的时候那条边上亮起一小段，表示这里的滚轮归手势；离开边缘几个像素，滚轮就照常滚页面。按着 `Ctrl`、`Alt`、`Shift`、`Win` 或鼠标键时不算。在手势设置窗口“角落和屏幕边”一页下面设置，默认都没设。

  **The wheel at a screen edge (Mouse gestures 2.4.0, #570).** Push the pointer against a screen edge and turn the wheel: each notch runs an action. Each edge has one for up and one for down, say the volume on the left, the brightness on the right and the tabs at the top. While the pointer is held there, a short bar lights up on that edge; a few pixels away the wheel scrolls as usual. Not with `Ctrl`, `Alt`, `Shift`, `Win` or a mouse button held. Set them at the bottom of the cor

---

### [SukkaW/Surge](https://github.com/SukkaW/Surge) `📝 提交` `43e0f17`

发布时间：2026-12-05（1 小时前）｜ [查看提交](https://github.com/SukkaW/Surge/commit/43e0f17d04af34fcf077cb2535239f6061e42d5c)

*（原文，翻译暂不可用）*

Update CDN Hosts

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `1d1f96f`

发布时间：2026-12-05（4 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/1d1f96fe584fa359d6e7b2b7577a77a82d2bac37)

*（原文，翻译暂不可用）*

Fix flutter_svg compatibility for ShouHouWangLuo(1)/(2), TianTianYun, FSCloud, 69Yun, and FacMata

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.6.1-nightly.20261205.47494664280.1.gbb3209f684b1`

发布时间：2026-12-05（36 分钟前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.6.1-nightly.20261205.47494664280.1.gbb3209f684b1)

每晚构建身份（不稳定）。来源：bb3209f684b1c46c7bb03a7786a9bef06c02738a
NIGHTLY.json SHA256：447ef40f1f3f59578df974406552383d6f2423f39269ccd548d01615bb03c323

<details><summary>查看原文</summary>

Nightly build identity (not stable). Source: bb3209f684b1c46c7bb03a7786a9bef06c02738a
NIGHTLY.json SHA256: 447ef40f1f3f59578df974406552383d6f2423f39269ccd548d01615bb03c323

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.9.5`

发布时间：2026-12-05（3 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.9.5)

在启动此映像之前运行“migrate”：迁移“0093”创建“engine.chat_scene_state”，该聊天可以打开或关闭任何任务的读写。在客户发送任何新内容之前，每个使用该图像的用户都会发生两件事：她在桑拿房穿什么，以及一旦其化学反应达到第 5 层，如何解读与浪漫不相容的一双衣服。具有自己的作曲家或衣柜管理员提示的部署需要添加行。在部署之前阅读三份迁移指南：每回合一组事实，以及她在一排中的位置和服装，fkk关于一起行动和刺激组中的五个行动，以及桑拿的梯子，一对在化学第5层，fkk关于ask_wear。

## 特点

- **每回合一组事实** (#627)。 1:1的回合，一次搭建事实，经过评委、现场导演、答辩、衣柜管家、形象作曲、现场秘书全部宣读。回复会命名图片在每个回合中都会穿的服装，而不仅仅是在绘制的服装上，并计算回合开始的事件。作曲家和管家得到一个“[刚才所在]”部分，这是之前场景导演本轮没有给出场景时所携带的地方。每张图片的审核“输入”都会获得“last_place”。
- **她的位置和她一排的最后一套衣服**（#628）。 `engine.chat_scene_state` 每个角色实例保存一行；每个入口读一次。导演的场景存储在“最终”帧之前，因此无论秘书是否回答，下一回合都会有该场景。她参加活动时穿的衣服不会被存储，所以泡温泉之前的衣服会被带到泡温泉之后。归档关系并擦除用户删除行；擦除响应的“已删除”映射获得“chat_scene_state”。
- **外观的服装不在图片中**（#629）。内置的作曲家提示会从“[此时穿着]”以及胜出的部分中陈述她的服装一次，并且不再复制仅卡片的“外观”命名的服装。外观依然达到形象模特言语

<details><summary>查看原文</summary>

Run `migrate` before starting this image: migration `0093` creates `engine.chat_scene_state`, which chat turns read and write with any task on or off. Two things change for every user with the image, before a client sends anything new: what she wears in a sauna, and how a pair that is not romance-compatible is read once its chemistry reaches tier 5. A deployment with its own composer or wardrobe steward prompt has lines to add. Read the three migrating guides before you deploy: one set of facts per turn, and her place and outfit in one row, fkk on together actions and five actions in the thrill group, and the sauna's ladder, a pair at chemistry tier 5 and fkk on ask_wear.

## Features

- **One set of facts per turn** (#627). A 1:1 turn builds its facts once, after the judge and the scene director, and the reply, the wardrobe steward, the image composer and the scene secretary all read them. The reply names the outfit the picture would wear on every turn, not only on one that draws, and counts the event the turn starts. The composer and the steward get a `[刚才所在]` section, the place carried from before, when the scene director gave no scene this turn. Each picture's audit `inputs` gain `last_place`.
- **Her place and her last outfit in one row** (#628). `engine.chat_scene_state` holds one row per persona instance; each entrance reads it once. The director's scene is stored before the `final` frame, so the next turn has it whether or not the secretary has answered. What she wears for an event is not stored, so the outfit from before a hot spring is carried after it. Archiving a relationship and erasing a user delete the row; the erase response's `deleted` map gains `chat_scene_state`.
- **The appearance's outfit stays out of the picture** (#629). The built-in composer prompt states her clothing once, from `[此刻穿着]` and the sections that win over it, and no longer copies an outfit that only the card's `appearance` names. The appearance still reaches the image model verba

</details>

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.14`

发布时间：2026-12-05（17 分钟前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.14)

**简体中文** · English

# EditHere 0.14.14

English

- 从文件管理器复制视频后，可在 Windows 工作台按 Ctrl+V 打开。也可以把视频直接拖入空白工作台。
- 页面卡片内可以收藏，右上角可以删除。右键卡片可收藏、取消收藏、删除、重命名或调整顺序。
- 拖动卡片即可排序，保存项目后重开会恢复顺序。收藏以星标显示，卡片按手动顺序排列。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.14

简体中文

- Paste videos copied from File Explorer into the Windows workbench with Ctrl+V, or drop a video directly into the empty workbench.
- Star pages inside their cards, and remove them from the upper-right corner. Right-click a card to star, unstar, remove, rename, or move it.
- Drag page cards to reorder them. Saved projects reopen in that order. Stars mark favorites while cards follow the order you set.

* release: 0.14.14

</details>

---

### [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) `✅ 正式版` `v7.4.6.10`

发布时间：2026-12-05（4 小时前）｜ [查看 Release](https://github.com/Kindness-Net/AstraGram-Desktop/releases/tag/v7.4.6.10)

- 修复了关于收藏 GIF 删除的错误，该问题曾导致已删除的 GIF 直到鼠标移出选择器后才从界面消失
- 修复了关于消息时间的错误，该问题曾导致发送确认后仍显示本地发送时间，或已有气泡与日期分隔未同步更新，加密聊天也会受到影响
- 修复了关于内置更新与项目链接的错误，该问题曾导致仓库迁移后仍指向旧仓库地址
- 修复了关于音频下载与取消角标图标的错误，该问题曾导致聊天消息和共享音乐列表中的图标在部分缩放比例下偏离圆心

<details><summary>查看原文</summary>

- Fixed an issue with saved GIF removal that previously left deleted GIFs visible until the pointer moved away from the picker
- Fixed an issue with message timestamps that previously kept the local send time after confirmation or left existing bubbles and date separators out of sync, including in encrypted chats
- Fixed an issue with built-in update and project links that previously pointed to the old repository address after the repository transfer
- Fixed an issue with audio download and cancel badge icons that previously shifted off-center in chat messages and shared music lists at certain UI scales

</details>

---

### [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) `📦 规则集` `latest`

发布时间：2026-12-05（4 小时前）｜ [查看 Release](https://github.com/appshubcc/bett-rules/releases/tag/latest)

*（无更新说明）*

---

### [crimera/piko](https://github.com/crimera/piko) `🧪 测试版` `v3.12.0-dev.8`

发布时间：2026-12-05（41 分钟前）｜ [查看 Release](https://github.com/crimera/piko/releases/tag/v3.12.0-dev.8)

## 3.12.0-dev.8 (2026-12-05)

### 错误修复

* **Instagram：** 在通知中隐藏建议帐户 (738e4c9)
* **Instagram：** 识别混合脚本设置搜索中的单词边界 (7526295)
* **Instagram：** 删除隐藏故事按钮留下的间隙（ad266f0）

### 新功能

* **Instagram：** 添加更改应用程序图标补丁 (61b95e4)
* **Instagram：** 添加禁用向上滑动快速反应补丁（17d2639）
* **Instagram：** 添加关注和收藏夹作为启动选项卡 (71d0b57)
* **Instagram：** 添加隐藏卷轴评论栏补丁（cab504a）
* **Instagram：** 将帖子详细信息和下载日期添加到文件名模板 (3e98cba)
* **Instagram：** 添加推荐标志 (2fd1712)
* **Instagram：** 添加推荐标志 (e4321e9)
* **Instagram：** 添加推荐标志 (e98aa0f)
* **Instagram：** 添加推荐标志 (f724a1e)
* **Instagram：** 添加推荐标志 (adb0809)
* **Instagram：** 添加推荐标志 (79f805e)
* **Instagram：** 添加推荐标志 (bae3106)
* **Instagram：** 添加推荐标志 (c611886)
* **Instagram：** 添加推荐标志 (673dac8)
* **Instagram：** 添加推荐的 HDR 标志并过滤掉 456 中不可用的标志 (b665326)
* **Instagram：** 在设置备份中包含推荐的标志 (32f49e1)

### 改进

* **Instagram：** 在删除字体之前请求确认 (3d3e9a9)
* **Instagram：** 澄清浮动标签栏何时不可用 (6a96dde)
* **Instagram：** 重置设置时清除推荐标志覆盖 (ba0f232)
* **Instagram：** 合并建议帐户和工具栏按钮的设置 (c797750)
* **Instagram：** 禁用直接下载时忽略长按下载按钮 (aae5f3e)
* **Instagram：** 让用户选择隐藏点赞、分享和转发按钮的位置 (fa7f369)
* **Instagram：** 从设置中打开隐藏的聊天并简化挂钩 (61b3bd2)
* **Instagram：** 注册下载按钮长按仅可直接下载（affd488）
* **Instagram：** 重新整理推荐的旗帜类别（3

<details><summary>查看原文</summary>

## 3.12.0-dev.8 (2026-12-05)

###  Bug Fixes

* **Instagram:** Hide suggested accounts in notifications (738e4c9)
* **Instagram:** Recognize word boundaries in mixed-script settings searches (7526295)
* **Instagram:** Remove the gap left by the hidden story like button (ad266f0)

###  New Features

* **Instagram:** Add Change app icon patch (61b95e4)
* **Instagram:** Add Disable swipe-up quick reactions patch (17d2639)
* **Instagram:** Add Following and Favorites as startup tabs (71d0b57)
* **Instagram:** Add Hide Reels comment bar patch (cab504a)
* **Instagram:** Add post details and download dates to filename templates (3e98cba)
* **Instagram:** Add recommended flags (2fd1712)
* **Instagram:** Add recommended flags (e4321e9)
* **Instagram:** Add recommended flags (e98aa0f)
* **Instagram:** Add recommended flags (f724a1e)
* **Instagram:** Add recommended flags (adb0809)
* **Instagram:** Add recommended flags (79f805e)
* **Instagram:** Add recommended flags (bae3106)
* **Instagram:** Add recommended flags (c611886)
* **Instagram:** Add recommended flags (673dac8)
* **Instagram:** Add recommended HDR flags and filter out flags unavailable in 456 (b665326)
* **Instagram:** Include recommended flags in settings backups (32f49e1)

###  Improvements

* **Instagram:** Ask for confirmation before deleting fonts (3d3e9a9)
* **Instagram:** Clarify when the floating tab bar is unavailable (6a96dde)
* **Instagram:** Clear recommended flag overrides when resetting settings (ba0f232)
* **Instagram:** Consolidate settings for suggested accounts and toolbar buttons (c797750)
* **Instagram:** Ignore download button long presses when direct download is disabled (aae5f3e)
* **Instagram:** Let users choose where to hide like, share, and repost buttons (fa7f369)
* **Instagram:** Open hidden chats from settings and simplify hooks (61b3bd2)
* **Instagram:** Register download button long presses only for direct downloads (affd488)
* **Instagram:** Reorganize recommended flag categories (3

</details>

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `cli/v2.3.0-build.3`

发布时间：2026-12-05（7 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/cli/v2.3.0-build.3)

不可变的 CLI 构建。 npm dist-tags 自己的频道可用性。

<details><summary>查看原文</summary>

Immutable CLI build. npm dist-tags own channel availability.

</details>

---

### [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) `🧪 测试版` `v3.2.1-beta.1`

发布时间：2026-12-05（1 小时前）｜ [查看 Release](https://github.com/HuangZhuoRui/LocationSpoofer/releases/tag/v3.2.1-beta.1)

## 更新内容

### 功能更新

- **新增 LSPosed 与 Vector 统一免重启模块热重载（libxposed API 102）**：同时适配 **LSPosed v2.1+** 与 **Vector v2.2+** 框架的热重载能力，大幅减少覆盖安装更新后必须重启手机的次数。
  - **更新后后台自动热重载**：应用覆盖安装完成（`MY_PACKAGE_REPLACED`）或系统开机完成（`BOOT_COMPLETED`）时，在后台自动与 Root 恢复流程并发触发旧代际模块热重载，无需手动打开应用即可尝试刷新。
  - **连接与模拟前自动兜底同步**：在应用启动、框架服务重连以及保存/启动模拟配置前，自动检测仍运行在旧版本的目标进程并完成热重载。
  - **核心系统进程优先顺序**：按 `system_server` → `com.android.phone` → `com.android.bluetooth` → 其余作用域目标的顺序依次重载，确保核心定位、基站与蓝牙链路优先就绪。
- **全面适配 Android 17（API 37）系统蓝牙与 BLE 模拟**：
  - 新增对 Android 17 新蓝牙 APEX 路径（`/apex/com.android.bt/javalib/service-bluetooth.jar`）的识别与挂载。
  - 适配 Android 17 蓝牙扫描框架内部结构重构（包括 `ScanUtil` 静态权限校验、`PendingIntent` 直接回调分发、`ScanManager` 批量刷新入口及扫描客户端字段变更），确保 Android 17 设备上的蓝牙信标模拟与真实扫描拦截正常运行。

### 问题修复

- **修复 Vector 全局模式开机早期配置通道可能断联的问题**：检测到 Vector 全局模式开机后 `system_server` 尚未完成会话同步时，自动执行一次幂等热重载修复 `RemotePreferences` 连接，避免开机后首次启动模拟不生效。
- **修复 Vector 覆盖安装同版本号构建时未触发热重载的问题**：结合系统开机计数与应用更新时间识别开机后的覆盖安装行为，自动刷新全部运行中目标进程，避免旧模块残留，同时保证正常重启后不会误触发多余重载。
- **修复 Android 17 蓝牙批量扫描跨线程刷新识别不准确的问题**：补充跨线程显式批量刷新追踪与多种扫描启动入口挂钩，避免非应用主动触发的底层刷新破坏上报延迟，或漏拦截新增扫描会话。

### 其他更新

- **热重载稳定性与防抖保护**：已处于最新版本的目标进程自动跳过，避免重复刷新；对不支持热重载的目标永久跳过，对偶发失败的目标加入 15 秒冷却与最多 2 次退避重试以及单目标超时保护，防止反复拉起或阻塞配置下发。
- **完全向后兼容旧版框架与旧系统**：低于 API 102 的旧版 LSPosed 等框架会自动跳过热重载流程，不产生额外调用，不影响既有模拟功能；Android 17 BLE 适配同时保留旧版 Android 反射路径。
- **测试与真机验证**：补充热重载协调器与 Android 17 BLE 反射解析单元测试，并已在 Android 17 真机完成 LSPosed v2.1.1 与 Vector v2.2 双框架的免重启热重载实机验证。
- **Beta 升级说明**：
  - 本版本仅面向已开启「加入 Beta 测试」的账号在应用内推送，并同步在 GitHub 以 Pre-release 形式提供全局版 64 位 / 32 位安装包。
  - 安装时请**保留数据覆盖安装**，保留现有账号与本地配置；`v3.2.0` 用户在应用内升级将优先使用差分补丁（不可用时自动回退完整包）。
  - 在支持的 LSPosed v2.1+ / Vector v2.2+ 框架上，覆盖安装后通常无需重启即可自动热重载生效；若使用旧版框架（API < 102）或模块状态未刷新，按原方式重启一次设备即可。

## 下载

### 手机端

### 模拟器

| 平台 | 架构 | 安装包 |
| --- | --- | --- |
| Windows | x64（x86_64） | AwesomeDroid 0.2.28 安装包 |
| macOS | ARM64 | 开发中 |

---

### [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) `✅ 正式版` `v1.9.0`

发布时间：2026-12-05（4 小时前）｜ [查看 Release](https://github.com/ZGMFX01A/OrigRead/releases/tag/v1.9.0)

> [!NOTE]
> WebDAV 云备份默认关闭，需在「设置 → 备份与恢复 → WebDAV 云备份」中手动配置。云端仅保存配置信息，不包含文章、已读与收藏状态、AI／翻译／MCP 密钥及 WebDAV 凭据；配置 JSON 未整包加密，订阅链接与规则可能包含隐私信息。仅支持使用受信任证书的 HTTPS 服务（例如坚果云、Nextcloud），不支持明文 HTTP 或自签名证书。

## 新增功能

- **新增 WebDAV 配置云备份与换机恢复**：可在「设置 → 备份与恢复 → WebDAV 云备份」（或通过设置搜索直达）填写目录地址、用户名与应用密码，支持读写连接测试、目录不存在时一键创建，以及手动立即备份、刷新浏览与删除远端快照。每次备份生成独立版本快照且与本地备份文件互通；恢复前会校验并展示快照时间、来源版本、订阅与分组数量及目标账户，确认后再合并写入，不会删除本机已有订阅与文章，同时也兼容恢复手动上传至 WebDAV 的加密本地备份。
- **支持配置变更时自动备份**：在通过目录可写测试后，可开启「配置变更时自动备份」（默认关闭）。开启后会立即排队执行首份备份，之后仅在备份范围内的配置发生变更时合并约 30 秒内的连续修改并按网络条件上传，刷新文章不会误触发；支持「仅在非计费网络下自动备份」选项，并默认自动保留本机最近 10 份自动快照，不会删除手动备份或其他设备的快照。

## 体验优化

- **强化无密钥恢复配置时的服务凭据保护**：从不含加密密钥的备份恢复配置时，仅对服务标识与服务地址均未变更的 AI、翻译、联网搜索与 MCP 服务保留本机已有密钥；若备份中更改了对应服务的地址，会自动解除旧密钥绑定，避免已保存凭据被发送至变更后的地址。

## 问题修复

- **修复本地账户恢复配置备份时无法导入缺失订阅与分组的问题**：修正恢复流程中对本地账户类型的判断，确保本地账户恢复配置时能够正常补齐缺失分组与订阅。
- **修复远端账户恢复配置后提示的订阅数量不准确问题**：恢复到远端订阅账户时，完成提示现按实际匹配并更新的订阅数量统计，并在恢复确认弹窗中明确说明该账户的同步与文章保留设置也会同步更新。

<details><summary>查看原文</summary>

> [!NOTE]
> WebDAV cloud backup is off by default and can be configured under "Settings → Backup & restore → WebDAV cloud backup". Only configuration is uploaded—articles, read/starred status, AI/translation/MCP keys, and WebDAV credentials are excluded. Because the JSON file is not encrypted, subscription URLs and rules may contain private information. Only HTTPS with a trusted certificate (such as Jianguoyun or Nextcloud) is supported; plain HTTP and self-signed certificates are not accepted.

## New Features

- **WebDAV cloud configuration backup and cross-device restore**: Configure a WebDAV folder URL, username, and app password under "Settings → Backup & restore → WebDAV cloud backup" (also reachable via Settings search). Supports read/write connection testing, one-tap folder creation when the folder does not exist, manual backups, and browsing or deleting remote snapshots. Each backup writes a separate timestamped snapshot compatible with local backups. Before restoring, snapshots are validated with a preview showing time, source version, group/subscription counts, and target account; restoring merges without deleting existing subscriptions or articles and also supports encrypted local backups manually placed in the WebDAV folder.
- **Automatic backup on configuration changes**: After verifying write access to the folder, you can turn on "Back up automatically when settings change" (off by default). Enabling it queues an initial backup immediately; subsequent configuration changes within about 30 seconds are grouped into one upload when network conditions allow, without triggering on article refreshes. Includes an "Auto-backup on unmetered networks only" option and keeps the latest 10 automatic snapshots from this device while preserving manual backups and snapshots from other devices.

## Experience Improvements

- **Stronger credential protection during secret-less restores**: When restoring from a backup that does not include encrypted keys, existing local

</details>

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `7c2229e`

发布时间：2026-12-05（7 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/7c2229e5da5ba347c7b0ffd5722eedfd463c5d84)

搬迁 2026-03-03 至 03-07 四个区块到分册

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.38`

发布时间：2026-12-05（47 分钟前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.38)

- Agents 列表会随窗口宽度调整账号、额度和操作按钮的位置。在窄屏上也能看清额度周期和剩余百分比。 (#3970)
- 单聊和群聊输入框会随长消息增高，手动调整后也能保留高度。手机上更容易点按附件按钮，单聊的斜杠命令菜单会在输入框上方展开。 (#3971)
- 可信插件现在可扩展普通单聊和历史详情页。管理员可按需安装并启用「思路与调用」示例插件，在单聊中逐行阅读模型返回的可见推理。向上翻阅会保留位置，回到底部后继续跟随新内容。 (#3972)

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `00b3a6b`

发布时间：2026-12-05（3 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/00b3a6b872cf7364686c394afab3afae0fab2ddb)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `b765870`

发布时间：2026-12-05（1 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/b7658701b234c4ea4b3d565ee9eab36398ed2d1c)

*（原文，翻译暂不可用）*

20261205

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `🧪 测试版` `v2026.12.05.1-dev`

发布时间：2026-12-05（34 分钟前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.05.1-dev)

*（原文，翻译暂不可用）*

### 更新内容

- feat: 自适应更新下载，单流限速时自动切换多源分片并行 (db8471a)
- feat: MCP 工具按预算选择注入 (39f3734)
- ci: Windows 构建产出便携版 ZIP 并上传 Release (1b1e8a7)
- feat: 为 LLM 模型结构添加上下文窗口字段 (7fc3085)
- feat: Windows/Linux 自动更新下载 ZIP 压缩包，CI 产出 Linux 便携版 ZIP (d3081db)

**完整变更**: v2026.12.04.2-release...v2026.12.05.1-dev

---
>  **Dev（开发版）** - 此版本为开发版，可能存在不稳定功能，仅供测试使用。

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `8177891`

发布时间：2026-12-05（33 分钟前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/8177891990b824bb1b32a7e863c952de29ace7f3)

*（原文，翻译暂不可用）*

Update all_in_one.sh

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.14` | 正式版 | 2026-12-05 | 17 分钟前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 33 分钟前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.05.1-dev` | 测试版 | 2026-12-05 | 34 分钟前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261205.47494664280.1.gbb3209f684b1` | 测试版 | 2026-12-05 | 36 分钟前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.8` | 测试版 | 2026-12-05 | 41 分钟前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.38` | 正式版 | 2026-12-05 | 47 分钟前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-05 | 1 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-05 | 1 小时前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 1 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.68.0` | 正式版 | 2026-12-05 | 3 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.9.5` | 正式版 | 2026-12-05 | 3 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-05 | 3 小时前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 4 小时前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.4.6.10` | 正式版 | 2026-12-05 | 4 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-05 | 4 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-05 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-05 | 7 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `cli/v2.3.0-build.3` | 测试版 | 2026-12-05 | 7 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-05 | 8 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 8 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-04 | 9 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612042234` | 正式版 | 2026-12-04 | 10 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.4-8820.gacc16e0` | 正式版 | 2026-12-04 | 12 小时前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 13 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 17 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-04 | 17 小时前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 17 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-04 | 17 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.11.2` | 正式版 | 2026-12-04 | 18 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 20 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 22 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-04 | 22 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2002` | 测试版 | 2026-12-04 | 23 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.7` | 正式版 | 2026-12-04 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 1 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-04 | 1 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 1 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-04 | 1 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `2.0.0` | 正式版 | 2026-12-04 | 1 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `loop-v0.2.4` | 正式版 | 2026-12-04 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.20.0` | 正式版 | 2026-12-03 | 1 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.0` | 正式版 | 2026-12-03 | 1 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 1 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.0` | 测试版 | 2026-12-03 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 1 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 1 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 2 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `125-1.2.5` | 正式版 | 2026-12-03 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `81-12.48.1-prod.01` | 正式版 | 2026-12-03 | 2 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 2 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 2 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.2.1` | 正式版 | 2026-12-02 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 2 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 2 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 2 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 2 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 3 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 3 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-01_22-36` | 正式版 | 2026-12-01 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 3 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 3 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 3 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 3 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 3 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.16` | 测试版 | 2026-12-01 | 3 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 4 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 4 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.26.0` | 正式版 | 2026-11-30 | 4 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.5` | 正式版 | 2026-11-30 | 4 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 5 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 5 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 5 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `v13.3.1` | 正式版 | 2026-11-29 | 5 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.15.5` | 正式版 | 2026-11-29 | 6 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 7 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 7 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 7 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.3` | 测试版 | 2026-11-27 | 7 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 7 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 8 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 8 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 8 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 8 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 8 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 9 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 9 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 9 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 9 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8` | 正式版 | 2026-11-25 | 9 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 9 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 10 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 10 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.22` | 正式版 | 2026-11-24 | 10 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 11 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-23 | 11 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `25-0.4` | 正式版 | 2026-11-23 | 11 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 12 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 13 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 13 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 14 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 14 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 15 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 16 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 17 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 17 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 18 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 20 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 20 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 21 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 22 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 22 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 22 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 23 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 24 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 24 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 25 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 25 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 26 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 26 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 26 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 26 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 27 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 27 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 28 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 29 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 个月前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 1 个月前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 个月前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 个月前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 个月前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 1 个月前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 1 个月前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 1 个月前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 2 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 2 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 2 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 2 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-08-14 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 3 个月前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-08-10 | 3 个月前 |
| [ka-pi-ba-la/awesome-ai-tools](https://github.com/ka-pi-ba-la/awesome-ai-tools) | — | 提交 | 2026-08-08 | 3 个月前 |
| [clashproxy/clash-download](https://github.com/clashproxy/clash-download) | — | 提交 | 2026-08-07 | 4 个月前 |
| [codeman008/Financial_freedom](https://github.com/codeman008/Financial_freedom) | — | 提交 | 2026-08-06 | 4 个月前 |
| [zjssun/TradeMirror](https://github.com/zjssun/TradeMirror) | `v1.2` | 正式版 | 2026-08-04 | 4 个月前 |
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 5 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 5 个月前 |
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
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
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