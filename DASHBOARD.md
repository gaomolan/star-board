# ⭐ Star 动态看板

> 生成时间：2026-12-10 21:43:36 UTC ｜ 共 227 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（20）

### [Koimsurai/Arke](https://github.com/Koimsurai/Arke) `✅ 正式版` `v0.12.3`

发布时间：2026-12-10（13 小时前）｜ [查看 Release](https://github.com/Koimsurai/Arke/releases/tag/v0.12.3)

(2026-12-10)

### 修复

- 在更新自身或安装后从 Arke 打开的程序不再自行关闭（Firefox 几秒钟后关闭）：由安装程序启动的 Arke 现在再次启动，就像从“开始”菜单一样 (#414)
- 以“最后一个文件夹”作为起始位置，固定选项卡在关闭并重新打开 Arke 后会返回 (#1107)
- 粘贴在虚拟机外部复制的文件，只要它们仍在到来，就会等待，并且当虚拟机首先以另一个名称写入它们时（#678）
- 日期格式设置以现在的时间为例，以您的电脑写入日期的方式写入，而不是固定日期
- 左上角的 Arke 标记及其周围的空间也会拖动窗口，因此可以将大部分从右边缘推开的窗口拉回（#1116）
- 单击侧栏中的收藏夹后立即按 F2 重命名收藏夹，就像在文件资源管理器中一样，当列表中未选择任何内容时 (#1045)
- 作为另一个帐户运行，Arke 的“系统”主题遵循它所显示的桌面，设置表明后台模式不适用，并且俄语开始设置可以正确读取，并且可以通过每种语言中的更多单词找到 (#1118)
- 设置中的字体列表有一个滚动条，就像其他长列表一样 (#1136)
- Ctrl+Up、Ctrl+Down、Ctrl+Home 和 Ctrl+End（以及图标视图中的 Ctrl+Left 和 Ctrl+Right）移动光标而不更改选择，因此可以使用 Ctrl+Space 从键盘选取不相邻的项目 (#1160)
- Win+E 打开 Arke 后，释放 Windows 键不再打开设置为仅在 Windows 键上打开的启动器，例如 Raycast (#1143)
- 在 Arke 计数垃圾箱时，删除到其垃圾箱包含大量项目的驱动器上的回收站不再停留在“准备就绪”状态：删除会通过 Windows 直到计数完成，取消同时起作用，并通过关闭 Arke 来缩短计数，下次从那里开始 (#1163)
- 永久删除“node_modules”等大文件夹不再保留驱动器

<details><summary>查看原文</summary>

(2026-12-10)

### Fixes

- Programs opened from Arke after it updated itself, or after installing it, no longer close by themselves (Firefox closed seconds later): Arke started by the installer now starts again like from the Start menu (#414)
- With "The last folder" as the start location, pinned tabs come back after closing and reopening Arke (#1107)
- Pasting files copied outside a virtual machine waits as long as they are still coming, also when the virtual machine writes them under another name first (#678)
- The date format setting shows the time now as an example, written the way your PC writes dates, instead of a fixed date
- The Arke mark in the top-left corner and the space around it drag the window too, so a window pushed mostly off the right edge can be pulled back (#1116)
- F2 right after clicking a favorite in the sidebar renames the favorite, as in File Explorer, when nothing is selected in the list (#1045)
- Run as another account, Arke's "System" theme follows the desktop it is shown on, Settings say that background mode doesn't apply then, and the Russian start setting reads correctly and is found by more words in every language (#1118)
- The font list in Settings has a scrollbar, like the other long lists (#1136)
- Ctrl+Up, Ctrl+Down, Ctrl+Home and Ctrl+End (and Ctrl+Left and Ctrl+Right in icon views) move the cursor without changing the selection, so items that aren't next to each other can be picked from the keyboard with Ctrl+Space (#1160)
- After Win+E opens Arke, releasing the Windows key no longer opens a launcher set to open on the Windows key alone, such as Raycast (#1143)
- Deleting to the Recycle Bin on a drive whose bin holds a great many items no longer stays on "Getting ready" while Arke counts the bin: the delete goes through Windows until the count is done, Cancel works meanwhile, and a count cut short by closing Arke goes on from there next time (#1163)
- Deleting a big folder such as `node_modules` for good no longer keeps the driv

</details>

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.82.0`

发布时间：2026-12-10（7 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.82.0)

*（原文，翻译暂不可用）*

Win顺 0.82.0：在资源管理器和桌面选中文件按空格，不打开就能看内容；公司和家里电脑的设置、收藏可以自动同步；CopyQ 里攒的内容能整个搬过来。修好在设置里点更新后剪贴板呼不出来的问题。截图与录屏更新到 1.1.72，云备份更新到 1.3.0。

## 下载 · Downloads

- **WinShun-0.82.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.82.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.82.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror for mainland China.

插件库里的截图与录屏更新到 1.1.72，云备份更新到 1.3.0，已装的会自动更新。要用云端同步，云备份需要是 1.3.0。

The plugin library has Screenshot and recording 1.1.72 and Cloud backup 1.3.0; installed copies update by themselves. Syncing through the cloud needs Cloud backup 1.3.0.

## 新功能 · What's new

- **按空格预览文件**（#637）。在资源管理器或桌面选中一个文件按空格，不打开就能看：图片、文本和代码、Word、Excel、PPT、PDF、视频、文件夹。再按空格或 Esc 关掉，方向键换下一个，按住空格看、松手就关。重命名、地址栏里的空格照常；开着 QuickLook 或 Seer 时仍由它们来。默认开着，在 设置 › 系统整合 › 文件管理器 可以关。

  **Preview with Space** (#637). Select a file in File Explorer or on the desktop and press Space to see it without opening it: pictures, text and code, Office documents, PDF, video, folders. Space or Esc closes it, the arrows move to the next file, holding Space peeks. Space types as usual while renaming and in the address bar; QuickLook and Seer keep it when they run. On by default, off in Settings › Integration › File managers.

- **多台电脑同步。** 在两台电脑上打开 设置 › 常规 › 备份 › 多台电脑同步，连到同一个同步盘文件夹，或在云备份插件里填同一个 WebDAV / GitHub 私有仓库。之后在一台上加收藏、改快捷键或外观，另一台几分钟内跟着变。按项合并，不整份覆盖。同步收藏、快捷键、外观和各种选项；搜哪

---

### [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) `✅ 正式版` `v0.3.0`

发布时间：2026-12-10（8 小时前）｜ [查看 Release](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G/releases/tag/v0.3.0)

版本 v0.3.0：Ubuntu / Linux Chrome 支持、独立 WebCodex 启动器和双操作系统 CI 验证

<details><summary>查看原文</summary>

Release v0.3.0: Ubuntu / Linux Chrome support, standalone WebCodex launcher, and dual-OS CI verification

</details>

---

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `🧪 测试版` `v0.7.0-nightly.20261210.48497353607.1.gc4412fce8bde`

发布时间：2026-12-10（12 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.7.0-nightly.20261210.48497353607.1.gc4412fce8bde)

每晚构建身份（不稳定）。来源：c4412fce8bdec458df093e0e1fcd2a2090105159
NIGHTLY.json SHA256：ba97c9e356668007fb24d318f980c869e0d9dc48dfbbb127067c9003144de197

<details><summary>查看原文</summary>

Nightly build identity (not stable). Source: c4412fce8bdec458df093e0e1fcd2a2090105159
NIGHTLY.json SHA256: ba97c9e356668007fb24d318f980c869e0d9dc48dfbbb127067c9003144de197

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `skill-v4.13.8`

发布时间：2026-12-10（1 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.13.8)

- **固定到引擎 0.1.42。** 技能启动器和生成的提供程序副本更新为最新的引擎版本和校验和清单。

- **OpenAI 插件 local-vs-web hook 选择加入。** 更新了 OpenAI 插件包装，以便本地 Codex 用户可以选择使用无可挑剔的设计挂钩，同时 Web 主机在没有本地挂钩的情况下保持干净。

- **Codex 用户范围挂钩信任。** 安装或更新全局 Codex 技能会自动信任 Impeccable 的用户范围挂钩，而不是触发 Codex 的挂钩审核提示。

<details><summary>查看原文</summary>

- **Pinned to engine 0.1.42.** Skill launchers and generated provider copies update to the latest engine release and checksum manifest.

- **OpenAI plugin local-vs-web hook opt-in.** Updated OpenAI plugin packaging so local Codex users can opt into Impeccable design hooks while web hosts stay clean without local hooks.

- **Codex user-scope hook trust.** Installing or updating the global Codex skill trusts Impeccable's user-scope hooks automatically instead of triggering Codex's hook review prompt.

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `5f929f3`

发布时间：2026-12-10（5 分钟前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/5f929f317ce471219c89fe09e7a5575b4843667f)

同步引擎

---

### [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) `✅ 正式版` `127-1.2.7`

发布时间：2026-12-10（9 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/love.nairain.hook/releases/tag/127-1.2.7)

## Rain v1.2.7 - 2026-12-10

### 新增

- **华为运动健康**改为更新后自动适配布局精简。
- **百度贴吧**屏蔽首页更新弹窗。
- **菜鸟**隐藏「我的」页底部运营轮播推广。

### 优化

- **管理器**「应用」和「已适配应用」列表按状态优先级及名称首字母排序，中文名称使用拼音首字母。
- **管理器**「应用」页仅显示当前用户已安装的应用。
- **管理器** 优化新版本更新日志和操作按钮。

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.25.0`

发布时间：2026-12-10（4 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.25.0)

### 添加

- 在网络和移动设备上的图片灯箱中，您可以在聊天图片上绘制线条、方框和图钉，在每个标记上附加一条简短的注释，然后发送，以便机器人仅编辑这些位置。
- 例程可以监视公共 HTTPS 产品页面（和可选变体）的补货情况，仅在库存从不可用变为可用时发出警报。售完的产品卡提供了一个**通知我**按钮，可以在作曲家中起草手表。
- 机器人可以在聊天中的交互式卡片上建议批准规则更改（允许、先询问、阻止或删除）；在您点击 **立即申请** 之前，不会发生任何变化。
- Slack 团队聊天中的机器人可以向父频道广播线程回复，查找当前对话中消息的直接链接，并在机器人所有者或帖子回复者询问时删除自己的消息。
- 实时页面源可以使用只读应用程序操作从通过 Composio 连接的个人应用程序读取。
- 当 1:1 聊天应用程序（例如 Slack、Telegram 或 WhatsApp）中的机器人回复包含连接的应用程序的卡片时，聊天应用程序会包含用于在 Web 应用程序中打开该卡片的链接。
- **自托管：**操作员可以使用“node dist/cli/admin.js plugin review <submissionId>approve”和“reject <reason...>”批准或拒绝来自管理 CLI 的插件提交。

### 已更改

- 每月计划现在**包含人工智能**（20 美元、50 美元、100 美元和 200 美元级别），并带有使用量表，显示每月使用量的百分比、重置日期以及网络和移动设备上的额外使用量；包含的模型出现在模型选择器中的 **包含** 下。
- 技能在网络和移动设备上是统一的：已安装的技能包显示在**您的技能**下，创建和导入操作位于**+添加**下，内置的“Interrogate”技能被**Grill Me**取代，内置技能可以删除，技能包预览加载而无需下载配套脚本。
- **移动：**删除了收件箱顶部的切换菜单，并将服务器切换与帐户和组织切换一起移至**帐户**设置中

<details><summary>查看原文</summary>

### Added

- In the picture lightbox on web and mobile, you can draw lines, boxes, and pins on a chat picture, attach a short note to each mark, and send it so the bot edits just those places.
- Routines can watch a public HTTPS product page (and an optional variant) for restocks, alerting only when stock moves from unavailable to available. Sold-out product cards offer a **Notify me** button that drafts the watch in the composer.
- Bots can suggest approval rule changes (allow, ask first, block, or remove) on an interactive card in chat; nothing changes until you tap **Apply now**.
- Bots in Slack team chats can broadcast a thread reply to the parent channel, look up a direct link to a message in the current conversation, and delete their own messages when asked by the bot's owner or the person the post answered.
- Live page sources can read from personal apps connected through Composio using read-only app actions.
- When a bot reply in a 1:1 chat app (such as Slack, Telegram, or WhatsApp) includes a connected app's card, the chat app includes a link to open the card in the web app.
- **Self-host:** Operators can approve or reject plugin submissions from the admin CLI with `node dist/cli/admin.js plugin review <submissionId> approve` and `reject <reason...>`.

### Changed

- The monthly plan is now **AI included** ($20, $50, $100, and $200 tiers) with a usage meter showing the percentage of monthly usage used, reset date, and extra usage on web and mobile; included models appear under **Included** in the model picker.
- Skills are unified across web and mobile: installed skill packs appear under **Your skills**, creation and import actions live under **+ Add**, the built-in `Interrogate` skill is replaced by **Grill Me**, built-in skills can be removed, and skill pack previews load without downloading companion scripts.
- **Mobile:** Removed the top-of-inbox switcher menu and moved server switching into **Account** settings alongside account and organization switch

</details>

---

### [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) `🧪 测试版` `15.0.r1152`

发布时间：2026-12-10（15 小时前）｜ [查看 Release](https://github.com/HmnDev-Tech/shevery/releases/tag/15.0.r1152)

## 已修复

- 在就地 Shevery 更新中保持 GitHub 登录并自动续订过期的 GitHub 会话。
- 当 GitHub 或网络暂时不可用时，保留保存的凭据。

如果旧版本已经丢失会话，请登录一次以启用自动续订。

<details><summary>查看原文</summary>

## Fixed

- Keep GitHub sign-in across in-place Shevery updates and automatically renew expiring GitHub sessions.
- Keep saved credentials when GitHub or the network is temporarily unavailable.

If an older build already lost its session, sign in once to enable automatic renewal.

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v3.0.0`

发布时间：2026-12-10（13 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v3.0.0)

## 打破

- **世界列表**（#685，文档#687）。 `art_metadata.setting` 违反了 v2.11.3：十四个世界键消失了，被读取为未知键（`modern`，没有场景线）：`hellenistic`、`racing`、`high_fantasy`、`agrarian`、`uploaded`、`scientists`、`harmony_ru`、`harmony_dao`、`harmony_fo`、`card_duelists`、`anime`、 `cooking_duels`、`ai_rule`、`模拟`。 “steppe”现在指的是今天草原上的牧民，而“alien_arrival”是前提。相反，要写的内容在“迁移到 v3.0.0：世界列表”中。
- **世界系统在没有世界观的情况下运行**（#682，文档#683）。没有世界观行的注册所有者不再被排除在外：它的导演、故事和城镇轮次都会运行，并且它的第一轮会重置。注册是唯一的转换。请参阅迁移到 v3.0.0：世界系统遵循卡牌。

## 特点

- **分手需要化学反应**（#679，文档#680）。当分手被接受并且状态转移到“ex”时，在任一路径上（她的询问回答，或用户的“break_up”操作），相同的写入将化学线置于层-1的中间（“亲密”和“紧张”均为“-0.075”）。已经低于“0”的分数将保留，并且债券不会受到影响。移动中的一个“关系”事件带有三角洲和两个状态快照，当感觉化学层下降时，她正在进行的亲密事件结束了。请参阅分手的成本。
- **前关系**（#679，文档#680）。虽然状态为“ex”，但该对的关系名称来自其自己的 3 × 4 表：从“severed_ex”到“mending_ex”的 12 个键。回复提示会阅读它并获得一行关于她与前任的关系；关联快照的“composed_relation”报告 ex 键。从“前任”开始，她仍然像以前一样坦白，而化学反应在-1级，回到“约会”的路就是整个攀爬。
- **角色卡 1.7**（#682，文档#683，#687）。 `spec_version` `"1.7"` 被接受；卡片页面为 docs/eros-character/eros-character-v1.7.md，最后附有 LLM 代理的指导

<details><summary>查看原文</summary>

## Breaking

- **The world list** (#685, docs #687). `art_metadata.setting` breaks against v2.11.3: fourteen world keys are gone and read as an unknown key does (`modern`, no scene line): `hellenistic`, `racing`, `high_fantasy`, `agrarian`, `uploaded`, `scientists`, `harmony_ru`, `harmony_dao`, `harmony_fo`, `card_duelists`, `anime`, `cooking_duels`, `ai_rule`, `simulation`. `steppe` now means herders on the grassland today, and `alien_arrival` is a premise. What to write instead is in Migrating to v3.0.0: the world list.
- **The World system runs without a worldview** (#682, docs #683). An enrolled owner with no worldview row is no longer left out: its director, story and town rounds run, and its first round is a reset. Enrolment is the only switch. See Migrating to v3.0.0: the World system follows the card.

## Features

- **A break-up costs chemistry** (#679, docs #680). When a break-up is accepted and the status moves to `ex`, on either path (her ask answered, or the user's `break_up` action), the same write lands the chemistry line in the middle of tier −1 (`intimacy` and `tension` both `−0.075`). A score already below `0` stays, and bond is untouched. The one `relationship` event of the move carries the deltas and the two state snapshots, and an intimate event of hers under way ends when the felt chemistry tier fell. See What a break-up costs.
- **The ex relations** (#679, docs #680). While the status is `ex`, the pair's relation name comes from a 3 × 4 table of its own: twelve keys from `severed_ex` to `mending_ex`. The reply prompt reads it and gains one line on how she is with an ex; the affinity snapshot's `composed_relation` reports the ex key. From `ex` she still confesses as before, and with chemistry at tier −1 the way back to `dating` is the whole climb.
- **Character card 1.7** (#682, docs #683, #687). `spec_version` `"1.7"` is accepted; the card page is docs/eros-character/eros-character-v1.7.md, which closes with guidance for an LLM agent that writ

</details>

---

### [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) `✅ 正式版` `83-12.50.0-prod.01`

发布时间：2026-12-10（12 小时前）｜ [查看 Release](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq/releases/tag/83-12.50.0-prod.01)

*（原文，翻译暂不可用）*

- 适配 X 12.50.0-prod.01。<br>
  Supports X 12.50.0-prod.01.

你的 Star 是我持续适配和更新 XTQ 的最大动力。每一颗 Star 都是对我的鼓励！<br>
Your Star is my biggest motivation to keep XTQ compatible and up to date. Every Star is meaningful encouragement!

https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.14.19`

发布时间：2026-12-10（10 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.14.19)

**简体中文** · English

# EditHere 0.14.19

English

- 桌面端和离线 Web 端支持直接嵌入 PNG、JPEG、WebP、GIF、BMP。符合尺寸限制且无需摆正的图片保留原文件字节。GIF 显示首帧，带 EXIF 方向的 JPEG 会摆正，SVG 会转成带透明通道的高清 PNG。浏览器能解码的 AVIF、ICO 等格式也会转成 PNG。
- 单图最大 48 MiB。超过 3200 万像素或单边 32767 像素时会等比缩小。每页最多嵌入 32 张图片，超限或解码失败时会提示具体原因。
- 选中嵌入图后，拖动顶部圆形手柄即可旋转。按住 Shift 按 15° 吸附。旋转后依然可以移动、缩放、删除、撤销和重做。桌面端裁剪时会保留仍与画布相交的旋转图层。
- `.edithere` 和 `.edithere-web.json` 项目保留嵌入图的旋转角度，重开后可继续编辑。导出和复制的批注图会应用旋转，AI 反馈 JSON 会记录角度。

---

<details><summary>查看原文</summary>

## English

# EditHere 0.14.19

简体中文

- Embed PNG, JPEG, WebP, GIF, and BMP on desktop or in the offline Web app. In-limit bitmaps keep their original bytes when orientation correction is unnecessary. JPEGs use their EXIF orientation, GIFs show their first frame, and SVGs render to high-resolution transparent PNGs. Browser-decodable formats such as AVIF and ICO also convert to PNG.
- Each image can be up to 48 MiB. Images above 32 million pixels or 32,767 pixels on either side scale down proportionally. Each page supports up to 32 embedded images, with specific messages for limits and decoding errors.
- Select an embedded image and drag the top circular handle to rotate it. Hold Shift to snap in 15-degree steps. Rotated images remain movable, resizable, and deletable, with undo and redo. Desktop cropping keeps rotated layers whose bounds still intersect the canvas.
- Save and reopen `.edithere` or `.edithere-web.json` projects to continue editing rotated images. Annotated image exports and clipboard copies apply the rotation, and AI feedback JSON includes the angle.

* release: 0.14.19 canvas image formats and rotation

</details>

---

### [AIsouler/MyClash](https://github.com/AIsouler/MyClash) `📝 提交` `a5de67b`

发布时间：2026-12-10（11 小时前）｜ [查看提交](https://github.com/AIsouler/MyClash/commit/a5de67b35d15460ca99797af8f45280810cf89e7)

feat: 低倍率节点识别新增“实验性”关键词

---

### [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) `✅ 正式版` `v3.2.1`

发布时间：2026-12-10（9 小时前）｜ [查看 Release](https://github.com/HuangZhuoRui/LocationSpoofer/releases/tag/v3.2.1)

## 更新内容

- 支持 LSPosed（v2.1+）与 Vector（v2.2+）免重启热重载：更新覆盖安装后自动刷新模块，大幅减少更新后重启手机的次数，旧版框架自动兼容。
- 优化 Vector 全局模式稳定性：修复开机后偶发配置不同步导致首次模拟不生效，以及覆盖安装后模块未及时刷新的问题。
- 适配 Android 17 蓝牙模拟：兼容 Android 17 系统蓝牙架构变更，修复蓝牙信标模拟与扫描拦截异常。

## 下载

### 手机端

### 模拟器

| 平台 | 架构 | 安装包 |
| --- | --- | --- |
| Windows | x64（x86_64） | AwesomeDroid 0.2.28 安装包 |
| macOS | ARM64 | 开发中 |

手机端请保留数据覆盖安装；在支持的 LSPosed（v2.1+）/ Vector（v2.2+）框架上可自动热重载生效，旧版框架请重启设备加载新模块。

---

### [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) `✅ 正式版` `3.0.7`

发布时间：2026-12-10（6 小时前）｜ [查看 Release](https://github.com/Ajaxc/WeChatList/releases/tag/3.0.7)

"修复设置项覆盖已导出文件关闭时，文章未正常跳过的问题",
"在大批量导出文件时如果有导出失败的文章，增加重新导出未成功文章功能，不用再去人工处理",
"优化导出文件时的日志输出，增加导出失败的文章标题和原因",
"公众号列表全选对齐文章列表：勾选为跨页全选，半选为仅当前页，已勾选数量带作用域提示",
"关于页新增官方主页和使用文档地址入口；点击跳转跳转打开",
"使用说明全新优化，描述更清晰，可直接搜索遇到的问题",
"其他优化"

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.4.3-released`

发布时间：2026-12-10（9 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.4.3-released)

*（原文，翻译暂不可用）*

修复了部分 PDF 在 `txt` 模式下因字体 Unicode 映射错误而输出错字的问题。MinerU 现在会对受影响的横排文本片段尝试 OCR 识别，识别结果不可靠时保留原始文本。DocVortex 最低版本提升至 `0.8.6`。

Fixed incorrect text extraction in `txt` mode for some PDFs with faulty Unicode font mappings. MinerU now retries affected horizontal text spans with OCR and keeps the original text when recognition is unreliable. The minimum DocVortex version is now `0.8.6`.

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `🧪 测试版` `v1.9.5-beta.2`

发布时间：2026-12-10（6 小时前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.5-beta.2)

## 有所闻 NewsNook v1.9.5-beta.2

### 导航与侧边栏
- 场景层输入框化：检索栏与「打开网页」网址栏改用带描边填写栏语法，一眼可辨是输入框
- CMS 盒头常设计数与加号；无站点时盒不再消失，改为邀请式空态（说明 + 「添加 CMS 站点」）

### 其它
- 版本号 1.9.5-beta.2

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `85d2649`

发布时间：2026-12-10（3 分钟前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/85d2649103f4ab18c90331062e49079cb81be402)

*（原文，翻译暂不可用）*

收录 FreeTCF、MakeGridfinity、STL to STEP Converter、The Colour Edit、YHZ.IO 到主版面

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `f6f8a9d`

发布时间：2026-12-10（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/f6f8a9d83338587c00d878b93fe2a78c2766aea8)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.10.5-release`

发布时间：2026-12-10（5 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.10.5-release)

*（原文，翻译暂不可用）*

### 更新内容

- feat: 海外指数 Yahoo 兜底、资讯 AI 解读与页签优化 (cfc4cb5)

**完整变更**: v2026.12.10.4-release...v2026.12.10.5-release

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-10 | 3 分钟前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-10 | 5 分钟前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.13.8` | 正式版 | 2026-12-10 | 1 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-10 | 2 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.25.0` | 正式版 | 2026-12-10 | 4 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.10.5-release` | 正式版 | 2026-12-10 | 5 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.7` | 正式版 | 2026-12-10 | 6 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.5-beta.2` | 测试版 | 2026-12-10 | 6 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.82.0` | 正式版 | 2026-12-10 | 7 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.3.0` | 正式版 | 2026-12-10 | 8 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.3-released` | 正式版 | 2026-12-10 | 9 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `127-1.2.7` | 正式版 | 2026-12-10 | 9 小时前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1` | 正式版 | 2026-12-10 | 9 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.19` | 正式版 | 2026-12-10 | 10 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-10 | 11 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `83-12.50.0-prod.01` | 正式版 | 2026-12-10 | 12 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0-nightly.20261210.48497353607.1.gc4412fce8bde` | 测试版 | 2026-12-10 | 12 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v3.0.0` | 正式版 | 2026-12-10 | 13 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.3` | 正式版 | 2026-12-10 | 13 小时前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1152` | 测试版 | 2026-12-10 | 15 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.11` | 正式版 | 2026-12-10 | 16 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-10_04-51` | 正式版 | 2026-12-10 | 16 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `nix/v2.4.0-build.6` | 测试版 | 2026-12-10 | 18 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-10 | 18 小时前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.6-pre.2` | 测试版 | 2026-12-10 | 18 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.334` | 正式版 | 2026-12-10 | 18 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.511` | 正式版 | 2026-12-10 | 19 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.10-8833.gd9fed43` | 正式版 | 2026-12-10 | 20 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-10 | 21 小时前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.1.0` | 正式版 | 2026-12-09 | 21 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-09 | 22 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.28.0` | 正式版 | 2026-12-09 | 22 小时前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc06` | 测试版 | 2026-12-09 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.3` | 测试版 | 2026-12-09 | 1 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.4` | 正式版 | 2026-12-09 | 1 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-12-09 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4` | 正式版 | 2026-12-09 | 1 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-12-09 | 1 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `2500` | 正式版 | 2026-12-09 | 1 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.9` | 正式版 | 2026-12-09 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.9` | 正式版 | 2026-12-09 | 1 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-12-09 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.3` | 正式版 | 2026-12-09 | 1 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-09 | 1 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-09 | 1 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.136` | 正式版 | 2026-12-09 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.40` | 正式版 | 2026-12-09 | 1 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 2 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 2 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.24` | 正式版 | 2026-12-08 | 2 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 2 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 2 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-08 | 2 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.0` | 正式版 | 2026-12-07 | 3 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 3 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.2` | 测试版 | 2026-12-07 | 3 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.3` | 正式版 | 2026-12-07 | 3 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.0` | 正式版 | 2026-12-07 | 3 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 3 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 3 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 3 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 3 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 4 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 4 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 4 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 4 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 4 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 4 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 4 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 4 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 5 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 5 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 6 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 6 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 6 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 6 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 6 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 7 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 7 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 7 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 7 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 8 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 8 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 8 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 8 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 8 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 8 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 9 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 9 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 9 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 9 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 9 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 9 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 11 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 12 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 13 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 13 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 14 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 14 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 14 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 14 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 14 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 14 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 15 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 15 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 15 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 17 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 18 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 18 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 19 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 19 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 20 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 21 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 22 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 23 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 25 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 26 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 27 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 27 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 28 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 28 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 28 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 29 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 1 个月前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 1 个月前 |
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
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 5 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 5 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 5 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 5 个月前 |
| [LibChecker/tgbot](https://github.com/LibChecker/tgbot) | `nightly` | 测试版 | 2026-06-23 | 5 个月前 |
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 5 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 6 个月前 |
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
| [Yu-Core/SwashbucklerDiary](https://github.com/Yu-Core/SwashbucklerDiary) | `v1.31.5` | 正式版 | 2025-12-10 | 1 年前 |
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