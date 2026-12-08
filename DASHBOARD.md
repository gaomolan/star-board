# ⭐ Star 动态看板

> 生成时间：2026-12-08 03:55:38 UTC ｜ 共 230 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（21）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `✅ 正式版` `v0.12.0`

发布时间：2026-12-07（12 小时前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.12.0)

(2026-12-07)

### 亮点

- **布局编辑器**：在新的布局编辑器中，您可以将窗格栏的按钮和侧边栏的部分拖动到窗口的右侧。你隐藏的东西总能被带回来。 （#521、#614、#646、#648） 
- **照片视图**：新的照片视图 (Ctrl+Shift+9) 将图片按照自己的形状排列在紧密的列中，不会被裁剪。 (#289) (#962) 
- **新语言**：Arke 现在还有俄语、法语和韩语版本，遵循 Windows 显示语言或您在“设置”中选择的语言。 （#877）（#906）（#631） 
- **新的设置**：设置现在有十一个更整洁的页面，标记您更改的内容，并用 ↺ 将每个页面放回去。 

### 特点

- 集成 API 有一个新的“搜索”命令：脚本和启动器可以使用 Arke 自己的搜索语法搜索整个计算机，并按照此 PC 搜索列出的顺序获取匹配的路径（#432）。
- 选项卡的右键菜单具有“关闭右侧选项卡”（侧边栏中的选项卡，“关闭下面的选项卡”）和“关闭重复选项卡”，它会关闭显示与先前选项卡相同文件夹的选项卡，保留每个选项卡的第一个（以及您所在的选项卡）；固定的选项卡都保持打开状态。将鼠标放在选项卡条上连续关闭多个选项卡会保留其他选项卡的宽度，直到指针离开条带，因此下一个选项卡的关闭按钮位于其正下方。可以从右键单击菜单（重命名）为固定选项卡指定自己的名称：它显示而不是文件夹的名称，与固定一起保留，空名称会恢复文件夹的名称。将鼠标悬停在固定的选项卡上会显示其全名，屏幕阅读器会将其读取为固定的。 （#457）（#440）（#488）（#873）
- 新选项卡的设置默认视图现在提供超大、大、中、小图标以及详细信息和列 (#477)
- 详细信息视图的尺寸列，默认关闭：右键单击标题（或使用设置）以显示每张图片的宽度和高度，例如“4000 × 3000”。它可以按像素数排序，并且大小在后台从 pi 中读取

<details><summary>查看原文</summary>

(2026-12-07)

### Highlights

- **Layout editor**: In the new layout editor you drag the pane bar's buttons and the sidebar's sections right on the window. What you hide can always be brought back. (#521, #614, #646, #648) 
- **Photos view**: A new Photos view (Ctrl+Shift+9) lays pictures out in close columns at their own shapes, none cropped. (#289) (#962) 
- **New languages**: Arke is now also in Russian, French and Korean, following the Windows display language or your choice in Settings. (#877) (#906) (#631) 
- **A new Settings**: Settings is now eleven tidier pages that mark what you changed, with a ↺ to put each back. 

### Features

- The integration API has a new `search` command: scripts and launchers can search the whole computer with Arke's own search syntax and get the matching paths back, in the order This PC search lists them (#432).
- A tab's right-click menu has "Close tabs to the right" (with the tabs in the sidebar, "Close tabs below") and "Close duplicate tabs", which closes tabs showing the same folder as an earlier tab, keeping the first of each (and the tab you are on); pinned tabs stay open with both. Closing several tabs in a row with the mouse on the tab strip keeps the other tabs' widths until the pointer leaves the strip, so the next tab's close button is right under it. A pinned tab can be given a name of its own from its right-click menu (Rename): it shows instead of the folder's name, is kept with the pin, and an empty name brings the folder's name back. Hovering a pinned tab shows its full name, and a screen reader reads it as pinned. (#457) (#440) (#488) (#873)
- Settings' default view for new tabs now offers extra large, large, medium and small icons as well as Details and Columns (#477)
- A Dimensions column for the Details view, off by default: right-click the header (or use Settings) to show each picture's width and height, such as "4000 × 3000". It can be sorted by pixel count, and the sizes are read in the background from the pi

</details>

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.74.0`

发布时间：2026-12-08（2 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.74.0)

*（原文，翻译暂不可用）*

Win顺 0.74.0：剪贴板里打 `@` 按复制来源的程序筛选，搜索框能直接找到设置窗口的某一页和某个选项，类型关键字的冒号全角也认；鼠标手势认得更准，并修好中键侧键不生效等三个问题；截图晾衣绳有了两种样式。截图与录屏更新到 1.1.64，鼠标手势更新到 2.4.5。

## 下载 · Downloads

- **WinShun-0.74.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.74.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.74.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror

插件库里的截图与录屏更新到 1.1.64，鼠标手势更新到 2.4.5，权限都不变，已装的会自动更新。鼠标手势 2.4.5 里“搜索框”动作和选中文字手势的两项修复要配合 Win顺 0.74.0。其他官方插件这一版没有变化。

The plugin library has Screenshot and recording 1.1.64 and Mouse gestures 2.4.5; permissions unchanged, installed copies update by themselves. Two of the fixes in Mouse gestures 2.4.5 (the Search box action, selected-text gestures in Scintilla editors) need WinShun 0.74.0. The other official plugins are unchanged.

## 新功能 · What's new

- **剪贴板里打 `@`，按复制来源的程序筛选（#598）。** 在剪贴板的搜索里打 `@`，原来放分类的地方换成一排程序（图标和名字，最近复制过的排前面），接着打字母只留对得上的；点一个就只看从它复制的条目，再点另一个换过去，再点同一个取消，`Tab` / `Shift+Tab` 也能逐个切换。条目的右键菜单里有“只看从‘…’复制的”。程序名连着写也认，比如 `@VisualStudioCode`。

  **In the clipboard, `@` filters by the program entries were copied from (#598).** Type `@` in the clipboard's search and the programs stand where the categories were (icon and name, the one copied from last first); letters after it keep those they fit. A click shows that program's entries alone, a click on another changes to it, the same again takes it out; `Tab` and `Shift+Tab`

---

### [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) `🧪 测试版` `pre`

发布时间：2026-12-07（12 小时前）｜ [查看 Release](https://github.com/kazeyukiro/3m-ui/releases/tag/pre)

滚动开发构建，使用 THREE_M_UI_CHANNEL=pre 显式选择。

该标签及其资产可能会发生变化；普通安装使用稳定版本。

面板版本：e48a8ad22b42之前
提交：e48a8ad22b42f9f29eae828b1917665afc7f519f

完整的 amd64/arm64 捆绑包包括固定的 Mihomo 核心。
Docker 镜像：`ghcr.io/kazeyukiro/3m-ui:pre`。

<details><summary>查看原文</summary>

Rolling development build, selected explicitly with THREE_M_UI_CHANNEL=pre.

This tag and its assets may change; ordinary installs use stable releases.

Panel version: pre-e48a8ad22b42
Commit: e48a8ad22b42f9f29eae828b1917665afc7f519f

Complete amd64/arm64 bundles include the pinned Mihomo core.
Docker image: `ghcr.io/kazeyukiro/3m-ui:pre`.

</details>

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `fb1731e`

发布时间：2026-12-08（1 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/fb1731e2e2e9aa3b41b4d01d1b3269dff83b6d5f)

*（原文，翻译暂不可用）*

Clarify Flutter vector_graphics SVG rules and forbid nested <svg>

---

### [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) `✅ 正式版` `v0.16.1`

发布时间：2026-12-07（10 小时前）｜ [查看 Release](https://github.com/twobirdsfly/Hentai-Park/releases/tag/v0.16.1)

## 中文

### 新功能

- 每个站点都可以单独设置 User-Agent、添加 HTTPS 请求头和手动导入 Cookie。

### 修复

- 修复 iOS 打开 91 视频等站点时，完成原站验证后仍无法重新读取内容的问题。
- 修复 SWAG 短视频在原生播放器中可能一直停在首帧或无法起播的问题。

<details><summary>查看原文</summary>

## English

### New

- Each site now has settings for a custom User-Agent, HTTPS request headers, and manual cookie import.

### Fixes

- Fixed an issue on iOS where content from sites such as 91porn could still fail to load after completing site verification.
- Fixed SWAG short videos getting stuck on the first frame or failing to start in the native player.

</details>

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.6.1-nightly.20261208.47952717649.1.g402c97e6c71b`

发布时间：2026-12-08（2 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.6.1-nightly.20261208.47952717649.1.g402c97e6c71b)

每晚构建身份（不稳定）。来源：402c97e6c71bcdccc6f2a4fdf08e97c0d1aa4846
NIGHTLY.json SHA256：8ce024e33e18316584cbcbcbedb650549e7d915d940b3047d77a48848c0a0230

<details><summary>查看原文</summary>

Nightly build identity (not stable). Source: 402c97e6c71bcdccc6f2a4fdf08e97c0d1aa4846
NIGHTLY.json SHA256: 8ce024e33e18316584cbcbcbedb650549e7d915d940b3047d77a48848c0a0230

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.39`

发布时间：2026-12-08（1 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.39)

预构建的无可挑剔的引擎二进制文件（engine-v0.1.39）。启动器、npm shim 和完美安装会在第一次运行时下载它们。文档：https://impeccable.style

<details><summary>查看原文</summary>

Prebuilt impeccable engine binaries (engine-v0.1.39). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

</details>

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.21.0`

发布时间：2026-12-08（3 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.21.0)

### 安全

- 将“DOMPurify”（3.5.0）和“Engine.IO”（6.6.13）更新为修补版本（“GHSA-hrxw-jjj6-2g2j”、“GHSA-c8pq-854x-25q2”）。
- 对“GET /api/audit-events/export”进行跨站点 cookie 身份验证的浏览器请求将被 HTTP 403 拒绝，并且 cookie 身份验证的请求必须包含“x-rakazo-space-id”标头。查看审核日志。
- 通过执行器直接 MCP 调用保存并检查每个单独操作的批准规则，而不是在所有操作之间共享一条规则，并且编辑组织连接会使保存的旧配置无效。
- 个人语音连接在合成语音或转录音频（包括在会议中）之前检查服务器上的人工智能数据共享同意，暂停的计算机运行在恢复之前重新检查模型数据共享下降。
- 如果该密钥被删除，使用指定个人模型连接的机器人将停止并要求您重新连接，而不是退回到部署或备份密钥。
- 安装页面应用程序或更新其批准仅保存页面当前版本声明的功能。
- 移动应用程序仅打开来自聊天消息、页面、集成和设置的“http”和“https”链接，阻止“javascript：”、“文件：”、“意图：”和自定义应用程序方案。
- 在 Windows 上恢复机器人主存档会拒绝不安全的路径段，例如“..”，包括用反斜杠分隔的路径段。
- 帐户 ZIP64 导入拒绝超出 JavaScript 安全整数范围的偏移量和大小，因为导出不可读。
- 代理导入标记包含粘贴的 API 密钥标头的设置注释和说明，以便它们在导入审核中开始时不受选中。
- systemd 备份单元 (`infra/systemd/rakazo-backup.service`) 启用 `NoNewPrivileges`、`PrivateDevices`、`ProtectKernelTunables`、`ProtectKernelModules`、`ProtectControlGroups`、`ProtectHome=read-only` 和 `RestrictAddressFamilies`，匹配同级单元。

### 添加

- 机器人可以代表您给美国和加拿大企业打电话、浏览菜单、等待等待以及通过 y 通话

<details><summary>查看原文</summary>

### Security

- Updated `DOMPurify` (3.5.0) and `Engine.IO` (6.6.13) to patched releases (`GHSA-hrxw-jjj6-2g2j`, `GHSA-c8pq-854x-25q2`).
- Cross-site cookie-authenticated browser requests to `GET /api/audit-events/export` are refused with HTTP 403, and cookie-authenticated requests must include the `x-rakazo-space-id` header. See audit log.
- Direct MCP calls through Executor save and check approval rules per individual action instead of sharing one rule across all actions, and editing an organization connection invalidates saved allows for the old configuration.
- Personal voice connections check AI data-sharing consent on the server before synthesizing speech or transcribing audio (including in meetings), and paused computer runs recheck model data-sharing declines before resuming.
- A bot using a named personal model connection stops and asks you to reconnect if that key is removed, instead of falling back to a deployment or backup key.
- Installing a page app or updating its approvals saves only the abilities declared by the page's current version.
- The mobile app opens only `http` and `https` links from chat messages, pages, integrations and settings, blocking `javascript:`, `file:`, `intent:` and custom app schemes.
- Restoring a bot home archive on Windows rejects unsafe path segments such as `.. `, including when separated by backslashes.
- Account ZIP64 import rejects offsets and sizes beyond JavaScript's safe integer range as unreadable exports.
- Agent import flags setup notes and instructions that contain pasted API-key headers so they start unchecked in import review.
- The systemd backup unit (`infra/systemd/rakazo-backup.service`) enables `NoNewPrivileges`, `PrivateDevices`, `ProtectKernelTunables`, `ProtectKernelModules`, `ProtectControlGroups`, `ProtectHome=read-only` and `RestrictAddressFamilies`, matching sibling units.

### Added

- Bots can phone US and Canadian businesses on your behalf, navigating menus, waiting on hold and speaking through y

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.10.5`

发布时间：2026-12-07（8 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.10.5)

无需迁移，无需新路由，也无需新配置。作曲家的“[最近场景]”在每一张 1:1 图片中都会发生变化，因此在移动生产引脚之前，请在测试部署中连续查看几张图片。

## 修复

- **作曲家返回了其早期的字幕** (#658)。图片的“标题”在对话中读回为“（发送了一张图片：{caption}，画幅{ratio}）”，而作曲家的“[最近的场景]”是相同的文字记录，因此它通常为新图片提供之前图片的标题。在生产部署中，由视图中的早期标题组成的 175 张图片中有 60 张是重复的，其中 35 张是逐字重复的。作曲家的“[最近的场景]”现在将较早的图片显示为“（发送了一张图片）”，在 1:1 聊天回合和事件消息的图片上；衣柜管家的“[最近场景]”和图片行的“inputs.recent_scene”读取相同。法官、输入过滤器、场景导演和她的回复像以前一样读取字幕，并且“caption”合同不变。作曲家收到另一张类似上一张图片的请求，但没有该图片的标题。
- **一条已经完成一半的线** (#657)。在显示她半脱衣服的回合中，一条已经以“，解开一半”结尾的服装线，或读作“半裸”，保持原样。

## 板条箱

- `eros-engine-store`：`EventRepo::ever_by`，这是当时的`ever` (#657)。

## 文档

- 两种语言的 API 参考、生活事件、模型配置和 LLM 审核页面 (#659)。

<details><summary>查看原文</summary>

No migration, no new route and no new configuration. The composer's `[最近场景]` changes on every 1:1 picture that follows another, so look at a few pictures in a row on a test deployment before moving a production pin.

## Fixes

- **The composer returned its earlier captions** (#658). A picture's `caption` is read back into the conversation as `（发送了一张图片：{caption}，画幅 {ratio}）`, and the composer's `[最近场景]` was that same transcript, so it often gave the new picture the caption of one before it. On a production deployment, 60 of the 175 pictures composed with an earlier caption in view repeated one, 35 of them word for word. The composer's `[最近场景]` now shows an earlier picture as `（发送了一张图片）`, on a 1:1 chat turn and on an event message's picture; the wardrobe steward's `[最近场景]` and the picture row's `inputs.recent_scene` read the same. The judge, the input filter, the scene director and her reply read captions as before, and the `caption` contract is unchanged. A request for another picture like the last one reaches the composer without that picture's caption.
- **A line that is already half undone** (#657). On a turn that shows her half undressed, an outfit line that already ends in `，解开了一半`, or reads `半裸`, is left as it is.

## Crates

- `eros-engine-store`: `EventRepo::ever_by`, which is `ever` as it stood at a moment (#657).

## Docs

- The API reference, life events, model config and LLM audit pages, in both languages (#659).

</details>

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.15`

发布时间：2026-12-07（13 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.15)

**简体中文** · English

# EditHere 0.14.15

English

- AI 发起交互截图或无路径标注时，默认进入可「完成并返回 AI」的会话。取消截图或转为其他操作时会结束等待，切换到长截图时可继续原会话。命令行帮助和配套 Skill 已同步更新。
- 提交图集标注时，工作台会高亮未通过校验的页面与批注，可逐条跳转查看和修正。提交失败后仍可继续编辑原会话或导出草稿。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.15

简体中文

- Interactive captures and annotation requests without an image path now open an AI session by default, with a Finish and Return to AI button. Canceling capture or choosing another action ends the wait. Switching to scrolling capture continues the same session. The command-line help and companion Skill reflect this behavior.
- When image set annotations fail validation, the workbench highlights the affected pages and annotations. Jump to each issue to fix it, keep editing in the same session, or export a draft.

* feat: default interactive capture to AI annotation sessions
* fix: report structured image set annotation validation and preserve drafts
* release: 0.14.15

</details>

---

### [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) `✅ 正式版` `v7.5.1.3`

发布时间：2026-12-07（11 小时前）｜ [查看 Release](https://github.com/Kindness-Net/AstraGram-Desktop/releases/tag/v7.5.1.3)

- 新增了独立的消息字号滑动条，可在聊天设置的气泡上即时预览字号，不影响其他界面字号
- 在 macOS 26 及以上版本新增了原生 Liquid Glass 窗口背景
- 统一了 Windows、macOS 和 Linux 上默认标题栏与窗口内容区的底色
- 修复了内置主题使用自定义壁纸时，机器人内联按钮和日期条底色过暗的问题
- 恢复了捐赠用户、开发组和官方频道的纸飞机徽章
- 修复了启用半透明窗体材质时，聊天列表越界滚动会显示不透明色块的问题
- 修复了媒体查看器菜单中的翻译图标在浅色主题下难以辨认的问题

<details><summary>查看原文</summary>

- Added an independent message text size slider with a live bubble preview in chat settings, so you can adjust message text without resizing the rest of the interface
- Added native Liquid Glass window backgrounds on macOS 26 and later
- Aligned the default title bar colors with the window content on Windows, macOS, and Linux
- Fixed an issue with custom wallpapers in built-in themes that previously made inline bot buttons and date labels too dark
- Restored the paper-plane badges for supporters, developers, and official channels
- Fixed an issue with translucent window materials that previously showed opaque blocks when scrolling past the chat list edges
- Fixed an issue with the media viewer menu that previously made translation icons hard to see in light themes

</details>

---

### [kenischu/ReSource](https://github.com/kenischu/ReSource) `✅ 正式版` `3.1.0`

发布时间：2026-12-07（10 小时前）｜ [查看 Release](https://github.com/kenischu/ReSource/releases/tag/3.1.0)

20261208 (v3.1.0):
3.1.0 可以把想晚点再看的帖子放进待续，关注的人能和版块混在一起看；新加入小众软件、HKEPC 和 2Libra；签到可以每天自动完成，编辑器多了「格式」面板。

【新增论坛】
- 小众软件（beta）：浏览分类、最新话题和帖子；登录后可以回复和发帖。
- HKEPC（beta）：浏览版块、帖子和成员资料；登录后可以回帖、发帖、编辑、上传图片、私信、收藏、举报和投票。
- 2Libra（beta）：用浏览器登录。浏览节点、今日热议和关注的时间线；登录后可以签到、回帖、发帖、编辑和附言、上传图片、表情回应、投票和收藏，通知也能查看和清除。

【各论坛修补】
- Stage1st：识别新的滑块安全验证，过了验证不再反复要求。
- Chiphell：小黑屋列表和头像能正常显示。
- LINUX DO 和小众软件：打开帖子时，这个帖子的通知随即清掉。
- CCF：私信里的引用链显示为回复头，点开能看整段对话。回复私信不再发错对象。
- Discuz! 系列论坛：视频嵌入显示为链接卡片。
- NodeSeek、飞客、其乐、琵琶行、烧饼论坛、KDS 和百合会：修复提及、签到、时间、点赞和图片显示。

【界面】
- Re:View 待续：想晚点再看的帖子，在帖子列表的操作里选「加入待续」，或在阅读页的「操作」里放进待续。首页、帖子列表和阅读页上的待续胶囊显示数量，点开就是待续列表；放进去的帖子有新回复时会提醒。免费版可以放 2 个，Pro 可以放 10 个。
- 关注的人：在作者菜单或个人资料里关注一个人，对方的新帖和回复会出现在关注卡片里。Re:Mix 可以把关注的人、版块和保存的搜索混在一起看，首页卡片显示各自的新帖数。原来的「关注动态」并入关注卡片。
- 签到：新的「签到」页列出每个账号今天签了没有、已连续签到几天，「全部签到」一次签完。打开「自动签到」后，打开 App 时和每天 00:10 后自动签到；签到失败会在首页提示原因。桌面上也可以放签到小组件。
- 编辑器：「格式」面板可以加粗、改颜色和字号、插入链接，记得上次用的自定义颜色；「显示代码」可以看原始代码。图片可以直接粘贴，或从其他应用拖进来，太大的图片自动压缩。编辑帖子时保留原有的图片；回复标题写明回复的楼层，如「引用 #3」。
- 阅读概览：首页的阅读概览先显示今天读了多少帖，下面是一周的柱状图。
- 首页可以换背景：主题色、纯色或照片，卡片色调也能调。
- 帖子列表刷新到的新帖先停在「n 条新帖」胶囊里，胶囊显示作者头像，点一下再放进列表。
- 脉络视图默认折叠回复，可以在阅读设置里改。
- 楼层的评分和点评没显示全时，可以展开其余。
- 图片调暗的预览，按住可以看原图。
- 在个人资料里可以直接搜索这个人的帖子。
- 双击长图适应屏幕；每次跳转后都能回到原来的位置。
- 链接可以用应用内浏览器打开（设置 › 应用内浏览器）。
- 帖子图片在连接中断或超时后会重新加载。
- 跨论坛的列表（Re:Mix、搜索、收藏、我的帖子）每一行先写「论坛 · 版块」；Re:Mix 的「筛选」里可以只看其中一个版块。
- Re:Mark 备注可以用自定义颜色。
- 论坛需要验证时，「验证」页说明是哪个论坛在过验证。
- 缺少权限时单独说明原因；需要重新授权时会弹出提示。
- 其乐、琵琶行、NodeSeek 和烧饼论坛支持小尾巴。
- 「关于」里新增 GitHub 反馈。
- 修复多项显示与交互问题。

完整更新日志：https://lv1.io/resource/changelog

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `✅ 正式版` `desktop/v2.3.0-build.10`

发布时间：2026-12-07（11 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.3.0-build.10)

*（原文，翻译暂不可用）*

## 2.3.0 — Desktop build 10

### Features

- A full-screen pixel-style startup screen now shows preparation progress and provides clearer guidance when startup is slow or needs diagnostics. (#2772)
- Paired-file transfers now support 1 GiB, 2 GiB, and unlimited per-file size limits.

### Fixes

- Direct LAN syncing now recovers more reliably after a reconnect or a period of inactivity.

<details>
<summary>中文变更日志</summary>

### 新功能

- 新增全屏像素风启动界面，显示应用准备进度，并在启动较慢或需要诊断时提供更清晰的提示。（#2772）
- 配对文件传输新增 1 GiB、2 GiB 和不限大小的单文件上限选项。

### 修复

- 设备重新连接或长时间空闲后，局域网直连同步现在能够更可靠地恢复。

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/b5b1c5773d12c2e7be13439e82b901b5e9ae20b3

**Changelog Files**: English · 中文 · Updater Notes JSON

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.3.0-build.9` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `b5b1c5773d12c2e7be13439e82b901b5e9ae20b3`.
Locked CLI manifest SHA-256: `e95f48e59d31eed88f401b73f0e9f62f99fa62801fe0f8e7aae175e47d1d2ca9`.

---

### [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) `✅ 正式版` `v1.4.1`

发布时间：2026-12-08（43 分钟前）｜ [查看 Release](https://github.com/hicccc77/WeFlow/releases/tag/v1.4.1)

修复了一些问题

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `4c898e2`

发布时间：2026-12-08（1 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/4c898e239931bc2e7149cc2f4d05017730446a5e)

收录 阅册（Yuece），并合并 Wujie Li 同日两条为一行

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `5ef63af`

发布时间：2026-12-08（3 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/5ef63afc47cfa2c07d938b65121c9e57dac2f0fd)

*（原文，翻译暂不可用）*

chore(deps-dev): bump wrangler from 4.170.0 to 4.171.0 in /workers/repository-mirror in the routine-updates group (#454)

---

### [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) `📦 规则集` `202612072235`

发布时间：2026-12-07（5 小时前）｜ [查看 Release](https://github.com/Loyalsoldier/clash-rules/releases/tag/202612072235)

*（无更新说明）*

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `7b99c4c`

发布时间：2026-12-07（6 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/7b99c4c4c7d59486965848e90bc422309a9570e7)

*（原文，翻译暂不可用）*

20261207

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `d83e6bf`

发布时间：2026-12-07（4 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/d83e6bf6b7c61305891c2d624543fce54a24d72e)

*（原文，翻译暂不可用）*

Update 2026/12/08

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `b61e8bf`

发布时间：2026-12-08（3 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/b61e8bf8649aafc3ec117ed3470ae0915bbc010f)

*（原文，翻译暂不可用）*

2026-12-08

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.8-8828.g138c503`

发布时间：2026-12-08（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.8-8828.g138c503)

*（原文，翻译暂不可用）*

Source commit: 138c503d7d4b8a56ca78875663648e07be087c8c

Changes since v2026.12.7-8827.gfddcef3:
- 138c503 fix: use a canonical GUID for channel posts (#24145)

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.4.1` | 正式版 | 2026-12-08 | 43 分钟前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-08 | 1 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.8-8828.g138c503` | 正式版 | 2026-12-08 | 1 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-08 | 1 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.39` | 正式版 | 2026-12-08 | 1 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.74.0` | 正式版 | 2026-12-08 | 2 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1-nightly.20261208.47952717649.1.g402c97e6c71b` | 测试版 | 2026-12-08 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-08 | 3 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.21.0` | 正式版 | 2026-12-08 | 3 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-08 | 3 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-07 | 4 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202612072235` | 正式版 | 2026-12-07 | 5 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-07 | 6 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.10.5` | 正式版 | 2026-12-07 | 8 小时前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.0` | 正式版 | 2026-12-07 | 10 小时前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 正式版 | 2026-12-07 | 10 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.3.0-build.10` | 正式版 | 2026-12-07 | 11 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.2` | 测试版 | 2026-12-07 | 11 小时前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.3` | 正式版 | 2026-12-07 | 11 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-07 | 12 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.0` | 正式版 | 2026-12-07 | 12 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.15` | 正式版 | 2026-12-07 | 13 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `126-1.2.6` | 正式版 | 2026-12-07 | 14 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.07.3-release` | 正式版 | 2026-12-07 | 14 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-07 | 16 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.0` | 正式版 | 2026-12-07 | 19 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 测试版 | 2026-12-07 | 22 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.8` | 正式版 | 2026-12-07 | 23 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-07 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 1 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.1` | 正式版 | 2026-12-07 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.27.0` | 正式版 | 2026-12-06 | 1 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 1 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 1 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.0` | 正式版 | 2026-12-06 | 1 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.23` | 正式版 | 2026-12-06 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 1 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 1 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-06 | 1 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 1 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 1 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-05_22-33` | 正式版 | 2026-12-05 | 2 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-05 | 2 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 2 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.39` | 正式版 | 2026-12-05 | 2 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 2 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 2 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 2 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 3 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 3 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 3 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 3 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 3 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 3 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 3 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 3 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 4 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 4 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 4 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 4 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 4 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 4 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 5 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 5 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 5 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 5 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 5 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 5 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.7` | 正式版 | 2026-12-02 | 5 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 5 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 5 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 6 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.3` | 正式版 | 2026-12-01 | 6 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 6 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 6 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.3.0-released` | 正式版 | 2026-12-01 | 6 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 6 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 6 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 6 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 6 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 7 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 8 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 8 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 10 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 10 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 10 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 10 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 11 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 11 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 11 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 11 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 11 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 11 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 11 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 11 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4-beta.2` | 测试版 | 2026-11-26 | 11 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 12 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 12 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 12 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 14 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 15 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 15 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 16 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 17 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 17 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 18 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 20 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 20 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 23 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 23 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 24 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 24 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 25 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 25 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 26 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 26 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 27 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 27 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 28 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 28 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 29 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 29 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 29 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 1 个月前 |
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
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 1 个月前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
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
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 9 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 10 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 10 个月前 |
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