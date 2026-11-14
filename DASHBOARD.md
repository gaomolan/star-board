# ⭐ Star 动态看板

> 生成时间：2026-11-14 09:41:07 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（8）

### [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) `✅ 正式版` `v1.6.7`

发布时间：2026-11-14（57 分钟前）｜ [查看 Release](https://github.com/1zumiii/AppOpsNext/releases/tag/v1.6.7)

## 简体中文

1.6.7 新增权限修改标记、应用内通知、监测模板和重装后恢复设置，支持 MIUI、澎湃 OS 的私有操作，并改进安装监听进程的稳定性。可直接从 1.6.6 覆盖安装升级。

### 新增

- 新增权限修改标记（#26）。AppOpsNext 在本机记录成功的权限修改，仍保持所设模式的权限显示“经 AppOpsNext 修改”。应用列表可只显示有修改记录的应用，并按最近修改时间排序。
  - 设置被 AppOpsNext 以外的途径改动后，标记不再显示，并提供“恢复此前设置”和“保留当前设置”两个选项。
  - 此版本安装前的修改不在记录范围内。只有 AppOpsNext 运行期间检查到的外部改动才会被识别。修改记录不包含在备份中。
- 新增应用内通知。通知页集中列出与 AppOpsNext 上次设置不一致的权限，可逐项或全部恢复，也可保留当前设置，同时显示新装应用规则的结果和设置守护记录。
- 支持读取和修改 MIUI、澎湃 OS 的私有操作（#10）。其中由安全中心弹窗询问的四项操作可设为“询问”。
- 新增监测模板（实验性功能）。可将一组权限及其监测设置保存为模板，一次套用到多个应用。应用内置了几个模板，自定义模板包含在备份中。
- 访问监测可尝试监听 MIUI、澎湃 OS 的私有权限（#27）。这类权限标明未经验证，系统拒绝监听时，标准权限的监测不受影响。
- 新增“重装后恢复设置”（#27）。开启后，应用卸载时保留其修改记录 30 天，重新安装时恢复 AppOpsNext 此前的设置。此项默认关闭。
- 批量修改完成后，可重试失败的项目。
- 新增“停止后台任务”，一次关闭访问监测并结束安装监听进程。

### 改进

- 修改其他用户空间中的权限时，如果因缺少运行时权限而无法设为“允许”或“仅前台”，会提示先授予系统权限。
- 诊断日志减少重复内容，重要记录与常规记录分开保留，并记录写入失败的细节和安装监听进程的状态。诊断报告新增进程一节。
- 改善 UI/UX，优化 App 性能。

### 修复

- 修复部分应用需要多次操作才能设为“忽略”的问题。
- 修复安装监听进程被系统结束后不再恢复的问题，以及 Shizuku 服务重启后可能同时存在多个安装监听进程的问题（#27）。
- 修复先开启“安装后立即套用”、后授予 Shizuku 权限时，安装监听进程不启动的问题。
- 修复关闭“安装后立即套用”后立即重新开启时，安装监听进程可能长时间无法连接的问题。
- 修复单次读取失败后，后续读取持续使用较慢方式的问题。
- 修复后端拒绝请求后连接断开的问题。
- 修复 UserService 后端连接超时后，后台任务无法重新连接的问题。
- 修复实时设置守护在部分操作注册失败后不再重试的问题。
- 修复同一应用的图标在部分页面显示模糊的问题。

<details><summary>查看原文</summary>

## English

1.6.7 adds permission change marks, in-app notifications, monitor templates and Restore settings after reinstall. It supports MIUI and HyperOS private operations and makes the install watcher more stable. You can install it over 1.6.6.

### New

- Added permission change marks (#26). AppOpsNext keeps a local record of each permission change that it wrote and verified. A permission that still has the mode AppOpsNext set shows Changed by AppOpsNext. The app list can show only the apps with change records, with the latest change first.
  - After a setting is changed outside AppOpsNext, the mark does not show. The page offers Restore previous and Keep current.
  - Changes made before this version have no record. AppOpsNext finds only the outside changes that it sees while it runs. Backups do not include the records.
- Added in-app notifications. The Notifications page lists the permissions whose current setting is different from the one AppOpsNext last set. You can restore one item or all items, or keep the current setting. The page also shows new app rule results and Setting guard events.
- Added support for MIUI and HyperOS private operations (#10). You can select the Ask mode for the four operations that the security center asks about.
- Added monitor templates (experimental). A template holds a set of permissions with their monitor settings, and you can apply it to several apps at one time. The app has some built-in templates. Backups include your own templates.
- The access monitor can try to watch MIUI and HyperOS private permissions (#27). These permissions have a label that says they are not verified. If the system refuses to watch them, the standard permissions are still monitored.
- Added Restore settings after reinstall (#27). When it is on, AppOpsNext keeps the change records of a removed app for 30 days. It restores the settings when the app is installed again. The setting is off by default.
- After a batch change, you can run the fai

</details>

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.13.1`

发布时间：2026-11-14（4 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.13.1)

**简体中文** · English

0.13.1 为 Windows 截图增加 HDR / 高级颜色处理，修复 Linux Portal 兼容与设置保存，并修正项目首页的说明。

- **截图颜色**：在启用高级颜色的显示器上，普通截图与长截图改用浮点采集，按系统当前 SDR 亮度转换为标准 sRGB，避免深色文字变浅、浅灰背景冲成白色。普通 SDR 显示器沿用已有采集方式。
- **采集稳定性**：按显示器处理竖屏、翻转、原生分辨率与纹理行步幅；长截图复用采集会话，结束后释放。浮点采集失败时明确报告失败并记录诊断，不使用已经丢失颜色的图像假装校正成功。
- **Linux 兼容**：缺少全局快捷键 Portal 时仍可保存其他设置，并提示使用托盘或系统快捷键。旧 Portal 返回不同请求路径时接收实际路径的结果；系统选区完成后直接进入编辑器，取消或失败后恢复窗口并允许重试。取消授权和快捷键冲突仍会阻止该次保存。
- **说明修正**：清除中英文 README 的残留合并标记，恢复桌面 / Web 对比表，保留三种界面语言、可选 API 请求与应用内更新签名的准确说明。

颜色转换、真实 GPU 像素、遮罩排除及重复采集已通过回归。本机未开启 HDR，#68 报告者设备仍需复测，因此该 issue 保留开放。导出结果为标准 sRGB 截图，超过 SDR 范围的 HDR 高光不作无损保留。

---

<details><summary>查看原文</summary>

## English

0.13.1 adds HDR / Advanced Color handling to Windows screen capture, fixes Linux portal and settings compatibility, and corrects the project README files.

- **Screenshot colors**: ordinary and scrolling captures on Advanced Color displays use floating-point capture and the monitor's current SDR white level to produce standard sRGB images. This avoids washed-out dark text and light-gray backgrounds clipping to white. SDR displays retain the existing capture path.
- **Capture reliability**: handle per-output rotation, native resolution and texture row pitch. Scrolling capture reuses its capture session and releases it when finished. Floating-point capture failures are reported and logged rather than presented as successfully corrected images.
- **Linux compatibility**: save other settings when the desktop lacks the global-shortcut portal, with a notice to use the tray or system shortcuts. Follow legacy portal request handles, open completed system selections directly in the editor, and restore the editor after failed or cancelled capture. Denied authorisation and shortcut conflicts still reject the save.
- **Documentation**: remove merge-conflict markers from both README files, restore the desktop / Web comparison tables and retain accurate descriptions of the three interface languages, optional API requests and authenticated in-app updates.

Color conversion, real GPU pixels, capture-overlay exclusion and repeated capture passed regression tests. HDR is not enabled on the local test display; acceptance on the device reported in #68 is still pending, so the issue remains open. Output is standard sRGB; HDR highlights beyond SDR are not preserved losslessly.

* fix: preserve HDR screenshot colors and prepare 0.13.1
* fix: restore portal capture and save unrelated settings

</details>

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `🧪 测试版` `v7.4.3.1-beta`

发布时间：2026-11-14（1 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.3.1-beta)

---

## 更改/更新内容

- 壮举：添加 Telegram 7.4.3 源模块 (5994a048)
- 修复：应用 Telegram 7.4.3 媒体和主机保护措施 (5666425c)
- 修复：将小部件引擎更新到 Telegram 7.4.3 (20d5a65c)
- 修复：延迟回复，直到发送本地目标（236b8e80）
- 杂务：合并共享 Telegram 7.4.3 保障措施 (5abaf237)
- 壮举：适应 Telegram 7.4.3 选择和媒体过滤器 (0b1f5a24)
- 修复：合并 Telegram 7.4.3 的回复目标跟踪 (4e9ac00b)
- 修复：同步 Telegram 7.4.3 聊天和编辑器更新 (44520cd3)
- 壮举：合并 Telegram 7.4.3 选择和媒体适应 (5fe76ad1)
- 修复：合并 Telegram 7.4.3 聊天和编辑器适配（c5998f74）
- 文档：在上游同步期间保留自定义对话框行为 (220b30cd)
- 修复：适应 Telegram 7.4.3 对话框和窗口行为 (0bf31d2a)
- 修复：合并 Telegram 7.4.3 对话框和窗口适配（03f4ae7e）
- 测试：添加 Telegram 7.4.3 聊天更改的调试覆盖率 (97e32c07)
- 测试：合并上游聊天调试覆盖范围（60c58d3f）
- 壮举：将 Telegram 7.4.3 更新合并到 dbeta (bf23205e)
- 构建：更新 Telegram 7.4.3 的 lib_ui (b1091558)
- 杂务：记录电报7.4.3同步（01782a69）
- 杂务：准备 AstraGram 7.4.3 (df611d7f)
- 修复：使用窗口材质恢复浮动建议背景（fab139d8）
- 修复：防止更新设置中标签重叠（137bf577）
- 修复：匹配设置突出显示卡片行的角 (b0dff2e1)

<details><summary>查看原文</summary>

---

## Changes / 更新内容

- feat: Add Telegram 7.4.3 source modules (5994a048)
- fix: Apply Telegram 7.4.3 media and host safeguards (5666425c)
- fix: Update widget engines to Telegram 7.4.3 (20d5a65c)
- fix: Delay replies until their local targets are sent (236b8e80)
- chore: Merge shared Telegram 7.4.3 safeguards (5abaf237)
- feat: Adapt Telegram 7.4.3 selection and media filters (0b1f5a24)
- fix: Merge reply target tracking for Telegram 7.4.3 (4e9ac00b)
- fix: Sync Telegram 7.4.3 chat and editor updates (44520cd3)
- feat: Merge Telegram 7.4.3 selection and media adaptation (5fe76ad1)
- fix: Merge Telegram 7.4.3 chat and editor adaptation (c5998f74)
- docs: Preserve custom dialog behavior during upstream sync (220b30cd)
- fix: Adapt Telegram 7.4.3 dialogs and window behavior (0bf31d2a)
- fix: Merge Telegram 7.4.3 dialog and window adaptation (03f4ae7e)
- test: Add debug coverage for Telegram 7.4.3 chat changes (97e32c07)
- test: Merge upstream chat debug coverage (60c58d3f)
- feat: Merge Telegram 7.4.3 updates into dbeta (bf23205e)
- build: Update lib_ui for Telegram 7.4.3 (b1091558)
- chore: Record Telegram 7.4.3 synchronization (01782a69)
- chore: Prepare AstraGram 7.4.3 (df611d7f)
- fix: Restore floating suggestion backgrounds with window materials (fab139d8)
- fix: Prevent overlapping labels in update settings (137bf577)
- fix: Match settings highlight corners to card rows (b0dff2e1)

</details>

---

### [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) `✅ 正式版` `3.0.2`

发布时间：2026-11-14（33 分钟前）｜ [查看 Release](https://github.com/Ajaxc/WeChatList/releases/tag/3.0.2)

"修复曾采集过数据的公众号在新版本中无法继续采集的问题",
"修复自动采集功能异常的问题"

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `9e9d755`

发布时间：2026-11-14（4 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/9e9d755a1cb9679f34b88e5e94f501f2ecec1b6c)

*（原文，翻译暂不可用）*

收录 ROB RUN Wiki（游戏版面）

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.23`

发布时间：2026-11-14（40 分钟前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.23)

## Studio 0.8.23

- 新增头像菜单中的导航栏设置，支持添加、移除、预览及拖拽或键盘排序，按账号保存，保存失败时恢复原顺序 (#3803)
- Web 登录及桌面启动按已保存的导航顺序打开首个可用入口，保留显式链接和刷新目标，无可用入口时进入设置；插件导航需手动添加，停用后保留原顺序，恢复默认会移除插件快捷入口 (#3803)
- 插件可调用宿主工作区选择器，支持目录浏览、手动路径及账号级收藏和最近记录，返回 Profile 与目录供插件使用；取消不新增最近记录，页面或 Profile 变化时关闭选择器 (#3797)
- 插件安装支持公开 GitHub 仓库的 HTTPS 根链接，自动解析默认分支当前提交并固定来源，便于维护和回滚；选择的是默认分支源码，解析失败可重试或改用本地目录，安装仍需信任确认 (#3806)
- 插件页面、工作区及设置视图可铺满可用内容窗口，由插件控制内部留白；文档、嵌套区域和文本框滚动条跟随 Studio 主题，保留宿主页头、导航及沙箱隔离 (#3805)
- Agent 管理卡片统一高度，DSH 详细版本管理移入抽屉，支持精确版本安装与固定、安装最新版并解除固定及回滚；卡片保留状态和更新入口，删除增加确认，抽屉与卡片共享操作及错误反馈 (#3804)
- 开发插件按文件路径和内容变化触发重建，修复相同内容保存或构建输出导致的重复重建、页面闪烁及表单丢失；构建期间的新编辑继续在后续检查中处理 (#3807)

## 相关 PR

#3797、#3803、#3806、#3805、#3804、#3807；发版准备 #3808。

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `592cfe1`

发布时间：2026-11-14（5 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/592cfe12d1b74c55236e67de83b515d7d297c2ef)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.14-8646.f7cf9bc`

发布时间：2026-11-14（59 分钟前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.14-8646.f7cf9bc)

*（原文，翻译暂不可用）*

Source commit: f7cf9bc4e9b49e4450721f84cf77b706301d4f10

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.2` | 正式版 | 2026-11-14 | 33 分钟前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.23` | 正式版 | 2026-11-14 | 40 分钟前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7` | 正式版 | 2026-11-14 | 57 分钟前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.14-8646.f7cf9bc` | 正式版 | 2026-11-14 | 59 分钟前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3.1-beta` | 测试版 | 2026-11-14 | 1 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.1` | 正式版 | 2026-11-14 | 4 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-14 | 4 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-14 | 5 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-14 | 7 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.7.0` | 正式版 | 2026-11-14 | 7 小时前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.130` | 正式版 | 2026-11-14 | 7 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-14 | 8 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-14 | 9 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.9.1` | 正式版 | 2026-11-14 | 9 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-13 | 10 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611132234` | 正式版 | 2026-11-13 | 11 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-13_22-33` | 正式版 | 2026-11-13 | 11 小时前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-13 | 11 小时前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 12 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-13 | 12 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-13 | 14 小时前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.6` | 正式版 | 2026-11-13 | 14 小时前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v51` | 正式版 | 2026-11-13 | 17 小时前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 17 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-13 | 18 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.2-released` | 正式版 | 2026-11-13 | 19 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.327` | 正式版 | 2026-11-13 | 21 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 23 小时前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 1 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 1 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 1 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 1 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-13 | 1 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.4` | 正式版 | 2026-11-13 | 1 天前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.13.0` | 正式版 | 2026-11-13 | 1 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 1 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-12 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.18` | 正式版 | 2026-11-12 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.11.0` | 正式版 | 2026-11-12 | 1 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 1 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 1 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 2 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-12 | 2 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 2 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-12 | 2 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 2 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 2 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 2 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.2` | 测试版 | 2026-11-11 | 2 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 2 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-11 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-11 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.7.0` | 正式版 | 2026-11-11 | 2 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.9` | 正式版 | 2026-11-11 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-11 | 2 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 2 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 3 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 3 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.4` | 测试版 | 2026-11-11 | 3 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 3 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 3 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 3 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 3 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 3 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 3 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 3 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 4 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 4 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 4 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 4 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 4 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 5 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 5 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 5 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 5 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 5 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 5 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 6 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 6 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 6 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 6 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 7 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 7 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 7 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 7 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 7 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 8 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 8 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 8 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 8 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 9 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 10 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 10 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 10 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 10 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 10 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 10 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 11 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 11 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 11 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 11 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 12 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 12 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 12 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 12 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 12 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 13 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 13 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 13 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 15 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 15 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 17 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 18 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 18 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 19 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 20 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 21 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 21 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 22 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 27 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 29 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | — | 提交 | 2026-10-10 | 1 个月前 |
| [AyuGram/AyuGramDesktop](https://github.com/AyuGram/AyuGramDesktop) | `v7.2.9` | 正式版 | 2026-10-05 | 1 个月前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.13.0` | 正式版 | 2026-10-05 | 1 个月前 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | — | 提交 | 2026-09-23 | 1 个月前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | — | 提交 | 2026-09-22 | 1 个月前 |
| [zhangxiangliang/stock-api](https://github.com/zhangxiangliang/stock-api) | `v2.7.5` | 正式版 | 2026-09-21 | 1 个月前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.8-release` | 正式版 | 2026-09-21 | 1 个月前 |
| [yuanzl77/IPTV](https://github.com/yuanzl77/IPTV) | — | 提交 | 2026-09-21 | 1 个月前 |
| [zhanghai/MaterialFiles](https://github.com/zhanghai/MaterialFiles) | `v1.7.5` | 正式版 | 2026-09-20 | 1 个月前 |
| [liaoliao666/v2ex](https://github.com/liaoliao666/v2ex) | `1.9.6` | 正式版 | 2026-09-19 | 1 个月前 |
| [eternity4719/HowToLiveBetter](https://github.com/eternity4719/HowToLiveBetter) | `epub-latest` | 正式版 | 2026-09-18 | 1 个月前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v2.5.8` | 正式版 | 2026-09-16 | 1 个月前 |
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
| [loc567/loc567](https://github.com/loc567/loc567) | — | 提交 | 2026-06-19 | 4 个月前 |
| [echs-top/proxy](https://github.com/echs-top/proxy) | `zashboard` | 正式版 | 2026-06-15 | 5 个月前 |
| [nicejade/wealth-tracker](https://github.com/nicejade/wealth-tracker) | `v5.0.0` | 正式版 | 2026-06-13 | 5 个月前 |
| [foru17/make-x-great-again](https://github.com/foru17/make-x-great-again) | `v0.4.0` | 正式版 | 2026-05-28 | 5 个月前 |
| [gedoor/legado](https://github.com/gedoor/legado) | — | 提交 | 2026-05-27 | 5 个月前 |
| [zjp1997720/wechat-radar](https://github.com/zjp1997720/wechat-radar) | — | 提交 | 2026-05-26 | 5 个月前 |
| [tradingeconomics/notebooks](https://github.com/tradingeconomics/notebooks) | — | 提交 | 2026-04-23 | 6 个月前 |
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 7 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 7 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 7 个月前 |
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