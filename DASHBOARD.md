# ⭐ Star 动态看板

> 生成时间：2026-12-13 08:57:03 UTC ｜ 共 238 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（17）

### [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) `🧪 测试版` `v0.5.0`

发布时间：2026-12-13（2 小时前）｜ [查看 Release](https://github.com/Alpha-zua/alpha-releases/releases/tag/v0.5.0)

### 新功能
- 新版年度报告：翻页阅读、三种风格的年度和双人视频，12 月 20 日 08:00 开放，开放前可在年度报告页看倒计时
- 通讯录和会话导出可以按微信标签筛选
- 企业微信联系人和群显示名字和头像；静音的企业微信会话收进「折叠的聊天」
- 会话太多时导出自动分批
- 运行日志始终记录出错

### 修复
- 断电、死机或蓝屏后一直提示「连接服务启动后退出」（-105）
- 聊天多的账号启动连接服务时在 60 秒整失败
- 防撤回设置没有列出全部会话
- 实况照片切换时残留上一张
- 125%、150% 缩放下新消息通知尺寸不对

---

### [LingCore/WinShun](https://github.com/LingCore/WinShun) `✅ 正式版` `v0.91.0`

发布时间：2026-12-13（3 小时前）｜ [查看 Release](https://github.com/LingCore/WinShun/releases/tag/v0.91.0)

*（原文，翻译暂不可用）*

Win顺 0.91.0 给截图标注加了橡皮擦和“清除全部”。剪贴板里导入的记录可以 Ctrl+A 全选删除，窗口拖开后能记住位置；结果自动刷新在更多地方生效。

## 下载 · Downloads

- **WinShun-0.91.0-x64-setup.exe** 为标准安装版，包含截图与录屏组件，增强 OCR 按需下载。覆盖升级会保留设置、索引、收藏和剪贴板历史。
- **WinShun-0.91.0-x64-portable.zip** 为便携版。解压运行 `WinShun.exe`，升级时使用原来的 `data` 文件夹。
- **WinShun-0.91.0-x64-offline-setup.exe** 另含增强 OCR 组件，适合离线安装。
- **WinShun-ocr-ppocr-v6-ort1.30.0-x64.zip** 是程序按需下载的增强 OCR 组件。
- **SHA256SUMS.txt** 提供附件的 SHA256。CNB 镜像也提供下载。

The standard installer includes the screenshot and recording component and downloads enhanced OCR on demand. An upgrade keeps settings, the index, favorites and clipboard history. Keep the existing `data` folder when upgrading a portable copy. The offline installer includes enhanced OCR. Scoop users can run `scoop update winshun` after the bucket updates, and WinGet users can run `winget upgrade LingCore.WinShun` once its package is available. CNB mirror for mainland China.

本次同步更新插件库里的截图与录屏 1.1.82，沿用原有权限。关闭自动更新时，可在设置 → 插件 → 插件库刷新后手动更新。

The library update includes Screenshot and recording 1.1.82, with no new permissions. If automatic updates are off, refresh the library in Settings → Plugins.

## 新功能 · What's new

- **截图标注有橡皮擦了**。工具条“打码”右边，按键 X：点一下或划过画好的标注就删掉，一次划掉的按一次 Ctrl+Z 全回来；拿着橡皮擦时可以“清除全部”。贴图上编辑和编辑窗口里也有。

  **An eraser for screenshot markup.** Right of Redact on the toolbar, key X: click or sweep over annotations to remove them, one Ctrl+Z brings back a whole sweep, and Clear all is there while the eraser is in hand. Also when editing a pin and in the picture editor.

- **设置窗口左上角的 Logo 点一下回到搜索框**。

  **Click the logo in Settings to go back to the search box.**

## 改进与修复 · Improvements and fixes

- **剪贴板** 从 Ditto 等导入的记录能用 Ctrl+A 全选删除了；固定和分组里的内容再按一次才选上（#682）。窗口弹出后拖开，底栏出现“记住这个位置”。

  **Clipboard.** Imported clips can be picked with Ctrl+A and deleted; pinned and grouped ones take a second press (#682). Drag the window aside and Remember this position appears in the footer.

- **结果自动刷新** 框空着的“最近修改”和搜索面板现在也会刷新；开着内容搜索时不再因为改文件整盘重扫

---

### [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) `📝 提交` `6a62220`

发布时间：2026-12-13（3 小时前）｜ [查看提交](https://github.com/aaANDkk/Qure_Style_SVG/commit/6a6222095a328a337c529967016435a491488d2c)

*（原文，翻译暂不可用）*

docs: add AI reference templates, anti-seam & stroke-width rules, and brand palettes

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.47`

发布时间：2026-12-13（3 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.47)

*（原文，翻译暂不可用）*

Prebuilt impeccable engine binaries (engine-v0.1.47). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.28.1`

发布时间：2026-12-13（8 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.28.1)

*（原文，翻译暂不可用）*

### Security

- Listing provider logins no longer decrypts unrelated contacts and cards in the vault.

### Changed

- **Send feedback** is now available from the account menu on web and desktop and from Settings on mobile. Self-hosted users can report issues through GitHub or email.

### Fixed

- **Windows:** The desktop app now finishes browser sign-in when Windows adds a trailing slash to the return link.
- The Pages list shows your pinned pages first, in the same order as your sidebar.
- Editing a memory during export no longer causes a revision conflict when you edit the imported copy.

* Read page pins from sidebar pins instead of Page.pinnedAt
* Accept the trailing slash Windows adds to desktop sign-in links
* Skip vault previews when listing provider logins
* Keep exported memory history within the document revision
* Batch account secret lookups for voice settings
* Resolve group targets once per pass and share model credential reads
* Add Send feedback button to avatar menu and mobile settings
* Release v0.28.1

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v3.1.0`

发布时间：2026-12-13（5 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v3.1.0)

*（原文，翻译暂不可用）*

## Features

- **Goodwill** (#700, docs #701): what she makes of the user as a person, one value per relationship in −1..=1, moved by the affinity judge's levels (+0.01 on warmth level 3, −0.05 on patience level 1). It changes odds only: actions accepted or refused before the judge, a reply while she is offline, a ghost before the judge. It reaches no prompt, composer input or reply. `goodwill` on the affinity snapshot. Migration `0099`: run it before the new image. See docs/migrating/v3-1-0-goodwill.md.
- **Water group** (#700, docs #701): `swim_together`, `scuba_dive_together`, `surf_together` and `windsurf_together` form a group of their own. A label: nothing the engine decides changes.

Crate users: `AffinityRepo::record_ghost` takes a `cause` argument; `Affinity` and `AffinityRow` gain `goodwill`; `ActionGroup` gains `Water`.

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `✅ 正式版` `2.0.1`

发布时间：2026-12-12（9 小时前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/2.0.1)

### tips: 如果你常用该项目，推荐前往 Pre-release 或 Action 处下载最新滚动构建并开启 Beta 版检查更新
---

## 2.0.1 更新日志

###  界面、歌词动效与交互新特性
* feat: 全面升级歌词渲染与跟随动效，基于 `accompanist-lyrics-ui 2.0.1` 对齐 iOS Apple Music 实现 1:1 精仿逐字高亮、滚动跟随与自然缓动效果 #155
* feat: 外观设置新增「液态玻璃」实时预览页与通透度调节，支持在多组样图上直观查看玻璃渲染效果 via @Inefy-03
* feat: 支持通过系统外链（`ACTION_VIEW`）与启动剪贴板识别直接打开网易云音乐歌曲、歌单、专辑及「一起听」邀请链接（可在通用设置中配置默认打开链接与剪贴板识别） #184 via @NanShanFish
* feat: 底部导航栏支持将搜索合并至导航栏，并将标签页显示开关与拖拽排序整合至同一设置入口 via @Inefy-03
* feat: 返回按钮新增历史栈菜单，长按可快速跳转到任意历史浏览页面 via @Inefy-03
* feat: 媒体库新增「关注歌手（艺人）」分类，独立突出展示「我喜欢的音乐」歌单，并将歌曲操作菜单中的收藏操作移至顶部更顺手位置 via @Inefy-03
* fix: 优化折叠屏展开态（近方形大屏）与平板布局适配，窗口形态变化时保留歌词与队列选中状态，播放器控制栏随面板宽度自适应 #178
* opt: 重新整理外观与歌词设置分组（主题色、动态流光模式等），统一开关样式、卡片分组、歌单列表排版、弹窗间距与横屏状态栏/底部导航栏适配 via @Inefy-03

###  播放、歌词匹配与登录修复
* fix: 修复网易云短信登录风控校验、算力题求解与旧版 WebView 验证码兼容问题，新增运营商二次放号（8860）账号确认流程，对齐网易云登录环境与音源兼容性 #171 #181 via @Pimeng @NEORUAA
* feat: 全面升级多源歌词匹配、时间轴校验、批量 QQ 音乐歌词查询与最优歌词自动选择策略，大幅提升逐字与翻译歌词准确度
* fix: 修复网易云私有云盘歌曲无法获取歌词的问题，并支持拆分云盘中英双语歌词 #167 #169 via @fafafafaer
* fix: 修复蓝牙音频连接、恢复播放或切换输出路由后歌词进度不同步的问题 #174
* fix: 修复大歌单需等待全部页面加载完成才能随机播放的问题，现可即时随机起播并无缝合并后续分页 #180
* fix: 修复收藏状态在各页面不同步及 QQ 音乐收藏与横屏曲目识别异常，匹配音源播放失败时自动降级重试较低音质 #177 via @NEORUAA @Inefy-03
* fix: 修复遇到账号权限受限歌曲时的队列处理逻辑，优先尝试备用音源，无法播放时暂停并给出明确提示 #173
* fix: 修复部分缓存歌单或断网恢复后，从列表中间/末尾续播时队列错位的问题，并改进迷你播放器恢复加载状态展示 #172
* fix: 修复全屏播放器覆盖底层页面后偶发的页面触摸手势卡死问题 #151

###  网络兼容与底层渲染优化
* fix: 移除多余的 DNS 解析 IP 过滤与 Fake-IP 特判，彻底修复 Clash / Mihomo / sing-box 等 IPv6 Fake-IP 代理环境下的音源请求失败问题 #162 via @fafafafaer @NEORUAA
* perf: 同步最新 Glasmio 组件并优化液态玻璃光学着色器复用、自适应玻璃绘制、弹窗重绘与 Compose 动画状态读取性能，修复菜单选中态同步与控件透镜采样问题 via @Inefy-03 @NEORUAA @Moriafly

###  依赖与构建维护
* chore: 升级 `compileSdk` 至 `37.2`，升级 Coil (`3.7.0`)、Capsule (`2.1.4`)、KSP (`2.3.15`)、Kotlin Reflect / Metadata JVM (`2.5.0`)、Lyrics UI (`2.0.1`)、QuickJS-kt (`1.1.3`)、Zoomable (`2.17.0`)、Zstd-JNI (`1.6.0-2`)、Compose Colorful Sliders (`1.3.0`) 等可升级依赖
* chore: 更新 GitHub Actions 构建工作流依赖版本，修复 Kotlin 2.5 单元测试字节码兼容性

## Contributors
* Member

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.5.1-build.1`

发布时间：2026-12-13（2 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.5.1-build.1)

*（原文，翻译暂不可用）*

## 2.5.1 — Desktop build 1

### Features

- Open the containing folder of a local file directly from the history context menu. (#3115)

### Fixes

- Close the history context menu when scrolling and keep delivery details open during background refreshes. (#3169, #3138)
- Retry interrupted Quick Panel searches and keep the position menu open during refreshes. (#3163, #3154)
- Keep the language picker open during refreshes and update visible controls when you change the interface language. (#3153)
- Refresh notification settings after system changes and update the toolbar when you select a plugin. (#3162, #3119)
- Show startup errors only once. (#3137)

<details>
<summary>中文变更日志</summary>

### 新功能

- 在历史记录的右键菜单中，可以直接打开本地文件所在的文件夹。（#3115）

### 修复

- 滚动历史记录时自动关闭右键菜单。后台刷新时保持发送详情展开。（#3169、#3138）
- 快捷面板会重试中断的搜索。刷新时不再关闭位置菜单。（#3163、#3154）
- 刷新时保持语言菜单打开。切换界面语言后，已显示的控件会同步更新。（#3153）
- 系统通知设置变化后，应用会刷新通知状态。选择插件后，工具栏会及时更新。（#3162、#3119）
- 修复启动错误重复提示的问题。（#3137）

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/66a85da5442f4a30ef94c5fd920b56ef67bfe507

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.5.1-build.1` and its service. See the locked CLI manifest.

Standalone CLI releases are published independently. See the CLI package on npm.

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `66a85da5442f4a30ef94c5fd920b56ef67bfe5

---

### [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) `✅ 正式版` `v3.2.2`

发布时间：2026-12-12（10 小时前）｜ [查看 Release](https://github.com/HuangZhuoRui/LocationSpoofer/releases/tag/v3.2.2)

## 更新内容

### 手机端 · LocationSpoofer 3.2.2

- 新增独立找回密码页面，支持通过找回邮箱验证码或密保问题（含自定义问题）自助重置密码。
- 优化注册与安全绑定体验：注册时新增邮箱、密保问题及密码二次确认，密码输入框支持显示/隐藏切换；已绑定邮箱或密保后展示状态卡片与换绑入口，未完善找回信息的账号登录时提供引导提示。
- 完善邮箱验证码发送反馈：发送时展示加载状态防止重复点击，新增垃圾邮件箱查收提醒与后端发送频率限制提示。

### 模拟器 · AwesomeDroid 1.0.0

- **内置完整镜像与自更新**：Windows 与 macOS 安装包均自带完整 Android 17 系统镜像，安装即可使用；支持自有服务器直连、应用内检查更新及远程公告提醒。
- **按需开关 Root**：系统镜像统一内置可选 KernelSU（默认关闭），在设备设置中可直接开启或关闭，无需更换镜像。
- **系统级网络抓包**：支持指定应用抓包、HTTPS 内容解密、请求断点改参与重放。
- **完整硬件与机型仿真**：补齐 CPU 拓扑/频率、SoC 与 GPU 信息仿真，并支持自定义配置。
- **定位与综合测试增强**：接入带地名的卫星地图与滚轮/双指缩放；补全 Wi-Fi、蓝牙、基站模拟及综合测试预设云端同步。
- **账号与体验优化**：新增邮箱/密保找回密码与安全绑定；重构应用列表、账号会员与设置页布局，优化触控板滑动流畅度并修复多项稳定性问题。

## 下载

### 手机端

### 模拟器（AwesomeDroid 1.0.0）

手机端请保留数据覆盖安装；在支持的 LSPosed（v2.1+）/ Vector（v2.2+）框架上可自动热重载生效，旧版框架请重启设备加载新模块。

模拟器安装包已内置完整 Android 17 系统镜像，无需另行下载镜像；覆盖安装或更新会自动保留现有设备、应用及账号数据。

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.4.6-released`

发布时间：2026-12-13（21 分钟前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.4.6-released)

- **小尺寸 PDF 渲染**。默认 200 DPI 下，如果常规放大后页面长边仍不足 1600 像素，MinerU 会根据矢量内容或整页扫描图的实际分辨率，将符合条件的页面等比放大到长边 1600 像素。已达标页面的分辨率和 Flash 的解析路径保持不变。
- **Apple 芯片上的 OCR**。PP-OCRv6 文字检测在 MPS 上复用 Metal 内核，减少处理不同尺寸图片时的重复编译。macOS arm64 的 PyTorch 最低版本升至 `2.14.0`，其他平台的 Torch 扩展仍支持 `2.7.0` 起的版本。
- **升级说明**。DocVortex 依赖更新为 `>=0.8.8,<0.9`。`MINERU_PDF_MAX_UPSCALE_DPI` 和 `DOCVORTEX_PDF_MAX_UPSCALE_DPI` 不再生效。如需保留 320 DPI 上限，可在底层 Python 渲染调用中传入 `max_upscale_dpi=320`。

<details><summary>查看原文</summary>

- **Small PDF pages**. At the default 200 DPI, pages that still fall short of 1600 pixels on the long edge after regular upscaling can reach that target when vector content or the resolution of a full-page scan supports it. Larger page images keep their resolution. Flash routing is unchanged.
- **OCR on Apple silicon**. PP-OCRv6 text detection reuses Metal kernels on MPS to reduce recompilation across image sizes. The minimum PyTorch version rises to `2.14.0` on macOS arm64 and stays at `2.7.0` for the Torch extra on other platforms.
- **Upgrade notes**. MinerU now requires `docvortex>=0.8.8,<0.9`. The `MINERU_PDF_MAX_UPSCALE_DPI` and `DOCVORTEX_PDF_MAX_UPSCALE_DPI` environment variables no longer apply. To retain the 320 DPI limit, pass `max_upscale_dpi=320` to the low-level Python renderer.

#5876 · Full changelog

</details>

---

### [z-mio/ParseHub](https://github.com/z-mio/ParseHub) `✅ 正式版` `v2.4.11`

发布时间：2026-12-13（16 分钟前）｜ [查看 Release](https://github.com/z-mio/ParseHub/releases/tag/v2.4.11)

*  feat: 支持 X 文章链接

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `6d168c8`

发布时间：2026-12-13（38 分钟前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/6d168c8fe0cc8347d1403f0707f2c913c0d1b5f7)

收录 Piⁿ 到程序员版面、游岛 到游戏版面（2026 年 12 月 13 号）

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `af293cf`

发布时间：2026-12-13（4 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/af293cfd05c8d67b097c87071dd153a06afac92c)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `e56402e`

发布时间：2026-12-12（9 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/e56402e69d737e2ed780ab96cbff605053e54cdf)

*（原文，翻译暂不可用）*

Update 2026/12/13

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `a953374`

发布时间：2026-12-13（8 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/a953374213826c73ad3a2722b42117a4fabca391)

*（原文，翻译暂不可用）*

2026-12-13

---

### [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) `✅ 正式版` `v2026.12.13.2-release`

发布时间：2026-12-13（2 小时前）｜ [查看 Release](https://github.com/ArvinLovegood/go-stock/releases/tag/v2026.12.13.2-release)

*（原文，翻译暂不可用）*

### 更新内容

- refactor: 将K线图表复杂功能拆分为可组合的Composition API模块 (64b9821)

**完整变更**: v2026.12.13.1-release...v2026.12.13.2-release

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.13-8861.ge71adae`

发布时间：2026-12-13（1 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.13-8861.ge71adae)

*（原文，翻译暂不可用）*

Source commit: e71adaed39c1268c13be0dfe3030bc008d08f98e

Changes since v2026.12.13-8860.ga1d6a4e:
- e71adae fix: skip sport promos linking off the BBC

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.11` | 正式版 | 2026-12-13 | 16 分钟前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.6-released` | 正式版 | 2026-12-13 | 21 分钟前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-13 | 38 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.13-8861.ge71adae` | 正式版 | 2026-12-13 | 1 小时前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.5.0` | 测试版 | 2026-12-13 | 2 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.5.1-build.1` | 测试版 | 2026-12-13 | 2 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.13.2-release` | 正式版 | 2026-12-13 | 2 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.91.0` | 正式版 | 2026-12-13 | 3 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.47` | 正式版 | 2026-12-13 | 3 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-13 | 3 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-13 | 4 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v3.1.0` | 正式版 | 2026-12-13 | 5 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.28.1` | 正式版 | 2026-12-13 | 8 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-13 | 8 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `2.0.1` | 正式版 | 2026-12-12 | 9 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-12 | 9 小时前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.2` | 正式版 | 2026-12-12 | 10 小时前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.10` | 正式版 | 2026-12-12 | 15 小时前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.5-beta.5` | 测试版 | 2026-12-12 | 16 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.7` | 正式版 | 2026-12-12 | 16 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `v1.5.0` | 正式版 | 2026-12-12 | 16 小时前 |
| [M87shaonv/workdaddy-M87](https://github.com/M87shaonv/workdaddy-M87) | `v5.2.0.11` | 正式版 | 2026-12-12 | 18 小时前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.6.0-rc` | 测试版 | 2026-12-12 | 19 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.4` | 测试版 | 2026-12-12 | 19 小时前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-12-12 | 19 小时前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-12-12 | 19 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `84-12.51.0-prod.01` | 正式版 | 2026-12-12 | 22 小时前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.35` | 正式版 | 2026-12-12 | 23 小时前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-12 | 23 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0-nightly.20261212.48947721407.1.g46ed8278a5bf` | 测试版 | 2026-12-12 | 1 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-beta.1` | 测试版 | 2026-12-12 | 1 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.2` | 正式版 | 2026-12-12 | 1 天前 |
| [windmill-labs/windmill](https://github.com/windmill-labs/windmill) | `v1.908.1` | 正式版 | 2026-12-12 | 1 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.2` | 正式版 | 2026-12-12 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.42` | 正式版 | 2026-12-12 | 1 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.513` | 正式版 | 2026-12-12 | 1 天前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-12 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.13.0-dev.1` | 测试版 | 2026-12-12 | 1 天前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.13.0-rc.1` | 测试版 | 2026-12-12 | 1 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.1` | 正式版 | 2026-12-11 | 1 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.2.3` | 正式版 | 2026-12-11 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.25` | 正式版 | 2026-12-11 | 1 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-12-11 | 1 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.6-pre.3+1` | 测试版 | 2026-12-11 | 1 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-11 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3431` | 测试版 | 2026-12-11 | 2 天前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.3.1` | 正式版 | 2026-12-11 | 2 天前 |
| [bozhouDev/codex-orange-book](https://github.com/bozhouDev/codex-orange-book) | — | 提交 | 2026-12-11 | 2 天前 |
| [gethomepage/homepage](https://github.com/gethomepage/homepage) | `v2.10.0` | 正式版 | 2026-12-11 | 2 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-12-11 | 2 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.1` | 正式版 | 2026-12-10 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.7` | 正式版 | 2026-12-10 | 2 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `127-1.2.7` | 正式版 | 2026-12-10 | 2 天前 |
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | `v2` | 正式版 | 2026-12-10 | 3 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1152` | 测试版 | 2026-12-10 | 3 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.11` | 正式版 | 2026-12-10 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-10_04-51` | 正式版 | 2026-12-10 | 3 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.334` | 正式版 | 2026-12-10 | 3 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.1.0` | 正式版 | 2026-12-09 | 3 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.28.0` | 正式版 | 2026-12-09 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc06` | 测试版 | 2026-12-09 | 3 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.3` | 测试版 | 2026-12-09 | 3 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.4` | 正式版 | 2026-12-09 | 3 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4` | 正式版 | 2026-12-09 | 3 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-12-09 | 3 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `2500` | 正式版 | 2026-12-09 | 3 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.3` | 正式版 | 2026-12-09 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-09 | 4 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-09 | 4 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.136` | 正式版 | 2026-12-09 | 4 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 4 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 4 天前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 4 天前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 4 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 5 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 6 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 6 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 6 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 6 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 6 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 6 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 6 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 6 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 7 天前 |
| [qd-today/qd](https://github.com/qd-today/qd) | `20261206` | 正式版 | 2026-12-06 | 7 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 7 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 8 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 8 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 8 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 9 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 9 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 9 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 9 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 10 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 10 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 10 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 10 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 11 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 11 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 11 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 11 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 11 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 11 天前 |
| [activepieces/activepieces](https://github.com/activepieces/activepieces) | `0.94.0-hotfix.1` | 正式版 | 2026-12-01 | 11 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 12 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 13 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 15 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 15 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 16 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 16 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 16 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 16 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 16 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 17 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 17 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 18 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 18 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 19 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 20 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 21 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 21 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 22 天前 |
| [HughRyu/SignMate](https://github.com/HughRyu/SignMate) | `v0.1.42` | 正式版 | 2026-11-20 | 23 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 25 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 25 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 28 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 28 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 29 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 1 个月前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 1 个月前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 1 个月前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 1 个月前 |
| [linkwarden/linkwarden](https://github.com/linkwarden/linkwarden) | `v2.17.0` | 正式版 | 2026-11-10 | 1 个月前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 1 个月前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 1 个月前 |
| [Yzz1994/sb-signin](https://github.com/Yzz1994/sb-signin) | `v1.0.9` | 正式版 | 2026-11-10 | 1 个月前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 1 个月前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 1 个月前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 1 个月前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 1 个月前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 1 个月前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 1 个月前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 1 个月前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 1 个月前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 1 个月前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 1 个月前 |
| [qiye45/wechatDownload](https://github.com/qiye45/wechatDownload) | `5.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 1 个月前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 1 个月前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 1 个月前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 1 个月前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 2 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 2 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 2 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 2 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 2 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 2 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 2 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 2 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 2 个月前 |
| [wcq-glhf/prex-quant](https://github.com/wcq-glhf/prex-quant) | — | 提交 | 2026-09-13 | 3 个月前 |
| [sissbruecker/linkding](https://github.com/sissbruecker/linkding) | `v1.47.0` | 正式版 | 2026-09-13 | 3 个月前 |
| [SmartRouterZone/CLX-S20P](https://github.com/SmartRouterZone/CLX-S20P) | `20260910` | 正式版 | 2026-09-10 | 3 个月前 |
| [HsukqiLee/MediaUnlockTest](https://github.com/HsukqiLee/MediaUnlockTest) | `v1.9.10-1788951725` | 正式版 | 2026-09-09 | 3 个月前 |
| [XIaodou0416/Beans-Music](https://github.com/XIaodou0416/Beans-Music) | `v1.6.6` | 正式版 | 2026-09-06 | 3 个月前 |
| [guangxiangdebizi/FinanceMCP](https://github.com/guangxiangdebizi/FinanceMCP) | `v4.11.2` | 正式版 | 2026-09-04 | 3 个月前 |
| [hifengzy/ima-sync](https://github.com/hifengzy/ima-sync) | `0.3.1` | 正式版 | 2026-08-29 | 3 个月前 |
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
| [yeximm/Access_wechat_article](https://github.com/yeximm/Access_wechat_article) | `v2.2.0` | 正式版 | 2026-08-23 | 3 个月前 |
| [jaywcjlove/quick-rss](https://github.com/jaywcjlove/quick-rss) | `v2.8.0` | 正式版 | 2026-08-21 | 3 个月前 |
| [liuran001/mihomo](https://github.com/liuran001/mihomo) | `Prerelease-Alpha` | 测试版 | 2026-08-20 | 3 个月前 |
| [SMNETSTUDIO/WeChat-AI](https://github.com/SMNETSTUDIO/WeChat-AI) | `v0.12.0` | 正式版 | 2026-08-13 | 4 个月前 |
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
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 6 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 6 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 6 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 6 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 6 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 7 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 8 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 9 个月前 |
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
| [amazingcoderpro/rss-recomanded](https://github.com/amazingcoderpro/rss-recomanded) | — | 提交 | 2024-08-29 | 2 年前 |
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