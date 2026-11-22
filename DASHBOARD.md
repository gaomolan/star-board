# ⭐ Star 动态看板

> 生成时间：2026-11-22 20:11:50 UTC ｜ 共 222 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（10）

### [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) `✅ 正式版` `v0.1.478`

发布时间：2026-11-22（6 小时前）｜ [查看 Release](https://github.com/liandu2024/Open-Box/releases/tag/v0.1.478)

## 路由器更新

- 取消域名过滤名单的固定 8MB 和条数上限，改为按设备可用内存动态校验，超限时提示拒绝保存（#969）。
- 订阅节点预览操作栏新增单节点分享图标，按钮排序调整为「开关 / 测速 / 分享」。
- 新增 `mihomo` 内核对 `snell`（v1–v6）与 `mieru` 协议（含 `mierus://` 分享链接与单节点导出）的完整支持（#967）。
- 增强订阅节点 DNS 自动检测对 Clash `default-nameserver` 中加密 DNS 的回退识别，并全局新增 `tls://`（DoT）加密 DNS 支持（改进 #941 兼容场景）。

本次更新 OpenWrt、Linux 和 Docker 路由器端（内置 `sing-box` 与 `mihomo` 双内核，Geo 快照 `b1f288ee`）。

### 客户端下载

- Android · 0.1.457.1
- Linux amd64 · 0.1.457.1
- macOS arm64 · 0.1.457.1
- Windows x64 · 0.1.457.1

---

### [leemysw/yovoice](https://github.com/leemysw/yovoice) `✅ 正式版` `v0.9.0`

发布时间：2026-11-22（5 小时前）｜ [查看 Release](https://github.com/leemysw/yovoice/releases/tag/v0.9.0)

## [0.9.0] - 2026-11-22

### 英语

- 修复数据丢失：生成语音不再删除十个版本后的旧镜头。 API 历史记录和已完成的故事片段也会保留，直到您将其删除。
- 新语音模型Audio8 TTS Realistic 0.6B (Q8 / BF16)：默认语音和11种语言的语音克隆，自动检测，44.1 kHz输出；克隆需要参考转录本。
- Ming 3.0 TTS增加了控制模式：内置列表语音（有些带有情感变体）、情感、方言（粤语、川渝话）、速度/音调/音量和自由格式指令，以及文本中的“笑声”等标签。 Qwen3 CustomVoice 将其可选指令标记为风格指南。
- 参考音频：拖入文件或从历史记录中选取生成的语音、试听、选择摘录并编辑其文字记录。保存的引用保留其源，并且在删除原始生成后仍然有效。当库为空或搜索找不到任何内容时，选择器会发出提示。
- 生成历史记录显示模型标签以及已保存文本、时间、种子和参数的只读视图，并具有 JSON 导出功能。
- 故事叙述在生成时平衡了每行的响度。导入书籍会识别“名称：行”脚本并将每个名称转换为角色，导入书籍也在“新建项目”菜单中。
- 向社区分享歌曲可以跳过歌词，因此未对齐的歌词不再阻碍分享。
- 乐谱：将大乐谱导出到 MIDI 速度更快，主干导出拒绝覆盖现有文件，并且无需保存 WAV 即可立即取消渲染停止。
- CLI模型下载使用保存的下载源；下载失败不再改变它。
- macOS：切换界面语言会立即重新标记整个菜单栏。 Windows：当 GitHub 速率限制更新检查时，应用程序会提示并说明何时重试。
- 修复：打开“模型”菜单或离开“设置”时，Linux 在 WebKitGTK 2.50 上冻结，以及 Linux 上的首次运行游览亮点；麦克风很快就保持打开状态

<details><summary>查看原文</summary>

## [0.9.0] - 2026-11-22

### English

- Fix data loss: generating speech no longer deletes older takes after ten versions. API history and completed story takes are also kept until you delete them.
- New speech model Audio8 TTS Realistic 0.6B (Q8 / BF16): default voice and voice cloning in 11 languages with automatic detection, 44.1 kHz output; cloning needs the reference transcript.
- Ming 3.0 TTS adds control modes: built-in voices from a list (some with emotion variants), emotion, dialect (Cantonese, Sichuan-Chongqing), speed / pitch / volume and free-form instructions, plus tags such as [Laughter] in the text. Qwen3 CustomVoice labels its optional instructions as style guidance.
- Reference audio: drag in a file or pick generated speech from history, audition it, select an excerpt and edit its transcript. Saved references keep their source and still work after the original generation is deleted. The picker says when the library is empty or a search finds nothing.
- Generation history shows model tags and a read-only view of the saved text, time, seed and parameters, with JSON export.
- Story narration evens out each line's loudness as it is generated. Importing a book recognizes “Name: line” scripts and casts each name as a role, and Import book is also in the New project menu.
- Sharing a song to the community can skip lyrics, so unaligned lyrics no longer hold up sharing.
- Scores: exporting large scores to MIDI is faster, stem export refuses to overwrite existing files, and cancelling rendering stops promptly without saving a WAV.
- CLI model downloads use the saved download source; a failed download no longer changes it.
- macOS: switching the interface language relabels the whole menu bar right away. Windows: when GitHub rate-limits update checks, the app says so and when to try again.
- Fixes: Linux freezing on WebKitGTK 2.50 when opening the Model menu or leaving Settings, and the first-run tour spotlight on Linux; the microphone staying on after quickly

</details>

---

### [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) `🧪 测试版` `prerelease`

发布时间：2026-11-22（34 分钟前）｜ [查看 Release](https://github.com/MeiloX/MeiloX/releases/tag/prerelease)

*（无更新说明）*

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.15.3`

发布时间：2026-11-22（4 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.15.3)

*（原文，翻译暂不可用）*

Douzy 最新版 / Latest Douzy release

Douzy Desktop 0.15.3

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
47d9c2404a6c880065882480e7e52cb725a9302f844c85e354605124c5d9226c  Douzy-x64.dmg
83745e15dc57d8c81e4ff226740c000ab2fd07d8a531d16d6e829d02f506672a  Douzy-Setup.exe
```

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.0.0-build.2`

发布时间：2026-11-22（6 分钟前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.0.0-build.2)

*（原文，翻译暂不可用）*

## 2.0.0 — Desktop build 2

This Desktop alpha adds the macOS launch path and Windows installer support needed for an upgrade from 1.6.2-alpha.2. The old update feed requires separate native acceptance before it can offer the upgrade. You can import 1.x clipboard history during initial setup. Reconfigure settings and pair your devices again in 2.0.

**Changelog Files**: English and Chinese notes

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## CLI Downloads

Standalone CLI: `cli/v2.0.0-build.2`. Desktop already includes its own private CLI and service.

These downloads are npm platform packages. Install through npm to use the launcher.

```sh
npm install -g @uniclipboard/cli@2.0.0-build.2
```

| Platform | Architecture | Download |
| --- | --- | --- |
| macOS | x86_64 | uniclipboard-cli-darwin-x64-2.0.0-build.2.tgz |
| macOS | ARM64 | uniclipboard-cli-darwin-arm64-2.0.0-build.2.tgz |
| Linux | x86_64 | uniclipboard-cli-linux-x64-2.0.0-build.2.tgz |
| Linux | ARM64 | uniclipboard-cli-linux-arm64-2.0.0-build.2.tgz |
| Windows | x86_64 | uniclipboard-cli-win32-x64-2.0.0-build.2.tgz |
| Windows | ARM64 | uniclipboard-cli-win32-arm64-2.0.0-build.2.tgz |

## Verification

Download `SHA256SUMS.txt` and verify the downloaded attachment bytes against it.
Native updater archives have separate `.sig` files. They contain raw Ed25519 signatures over the archive SHA-256 digest.
Operating-system code signing and updater signatures are separate checks.

Desktop source: `b26da03a5e2829b58f2491b75d7daaf4c5d10b36`.
Locked CLI manifest SHA-256: `19a091d691c8d1ad5ea7bdfb12be39a2e6a2235756a919b7c9f415c4719dd8ec`.

---

### [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) `✅ 正式版` `v3.1`

发布时间：2026-11-22（4 小时前）｜ [查看 Release](https://github.com/bojieli/ai-agent-book/releases/tag/v3.1)

本次 v3.1 更新简体中文阅读器兼容版。封面直接引用 JPEG，支持跳过内嵌 SVG 的阅读器；目录、正文、图表和公式沿用 v3.0 教学修订版。标准 PDF、标准 EPUB 和其余各语种沿用 v3.0 的正式文件，书内版次仍标作 v3.0。

- 简体中文 PDF
- 简体中文标准 EPUB
- 简体中文阅读器兼容 EPUB

附件包含 v3.0 发布的 16 个语言版本的 PDF、EPUB，以及简体中文阅读器兼容版。SHA256SUMS 记录 33 个文件的 SHA-256。

32 份标准文件可与 v3.0 发布 逐字节核对。简体中文兼容版使用 v3.1 提交的转换器从同一标准中文 EPUB 重新生成，经过 EPUBCheck、压缩包校验、全部书内图片引用及位图解码检查。WPS 和掌阅 Ocean 5 Pro 的实际显示仍待真机反馈。

封面兼容性修复 #1228 · 本次发布对应的提交

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `fa18608`

发布时间：2026-11-22（31 分钟前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/fa1860893c664b44cd4b3bcf8fb62ffd31b73b04)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `f10a20e`

发布时间：2026-11-22（3 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/f10a20e33df9daa364cc5372f0d22707e9285cde)

*（原文，翻译暂不可用）*

20261122

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.22-8722.gba5c504`

发布时间：2026-11-22（5 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.22-8722.gba5c504)

*（原文，翻译暂不可用）*

Source commit: ba5c50462b6a4375176dcfdddfe4c3af47f52813

---

### [chen08209/FlClash](https://github.com/chen08209/FlClash) `🧪 测试版` `v0.9.5-pre.1`

发布时间：2026-11-22（4 小时前）｜ [查看 Release](https://github.com/chen08209/FlClash/releases/tag/v0.9.5-pre.1)

*（原文，翻译暂不可用）*

### Features
- **logs** Filter logs from a button beside search
- **logs** Set the log level from the Logs page
- **requests** Connections become Requests: connections by minute with All, Active and Failed counts, conditions on app, exit, rule or protocol, a timeline for each connection, DNS queries, segments that keep their place, and new rows held under a desktop pointer
- **update** Choose between stable and prerelease updates in the settings
- **ui** Lists and cards share one set of margins, so rows line up across pages
- **dashboard** The dashboard's outbound mode card is titled Outbound, leaving its mode buttons more room
- **ui** Grouped lists match iOS 27: row heights, margins, corners and section spacing
- **logs** On desktop, Logs moves from the sidebar into Tools
- **connections** Connections on macOS, Windows and Linux show the icon of the app that made them
- **navigation** Requests sits right after Proxies in the desktop sidebar
- **connections** Connections that failed to connect now show in the requests list, with the reason
- **update** When an update has no file to download, the app opens the release page to download it by hand

### Bug Fixes
- **segmented-control** Segmented controls follow the system's reduce motion setting
- **connected-button** Screen readers can now switch the dashboard's outbound mode
- **scaffold** On wider phones the top bar buttons line up with the list cards below them
- **scaffold** Opening search puts the cursor in its field even when something else on the page has the focus
- **android** App icons in access control and connections load from the cache instead of being redrawn every day
- **core** On macOS, connections show the app that opened them again
- **window** A hidden window no longer takes the foreground from a full-screen game on Windows
- **linux** The Linux window is no longer drawn shifted toward the bottom left on NVIDIA and other drivers without glBlitFramebuffer
- **tray** When the menu bar or tray icon c

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.0.0-build.2` | 测试版 | 2026-11-22 | 6 分钟前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-22 | 31 分钟前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-22 | 34 分钟前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-22 | 3 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.3` | 正式版 | 2026-11-22 | 4 小时前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 4 小时前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.5-pre.1` | 测试版 | 2026-11-22 | 4 小时前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.9.0` | 正式版 | 2026-11-22 | 5 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.22-8722.gba5c504` | 正式版 | 2026-11-22 | 5 小时前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.478` | 正式版 | 2026-11-22 | 6 小时前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-11-22 | 7 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.22.3-release` | 正式版 | 2026-11-22 | 8 小时前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-22 | 9 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.14.0` | 正式版 | 2026-11-22 | 10 小时前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `78-12.45.1-prod.01` | 正式版 | 2026-11-22 | 10 小时前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 11 小时前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `123-1.2.3` | 正式版 | 2026-11-22 | 12 小时前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.33.1905` | 正式版 | 2026-11-22 | 13 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-22 | 15 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.21` | 正式版 | 2026-11-22 | 16 小时前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.8-preview.1` | 测试版 | 2026-11-22 | 17 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-22 | 17 小时前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-22 | 18 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-22 | 20 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-21 | 21 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611212234` | 正式版 | 2026-11-21 | 21 小时前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-21_22-33` | 正式版 | 2026-11-21 | 21 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `20-1.20` | 正式版 | 2026-11-21 | 1 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 1 天前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.30` | 正式版 | 2026-11-21 | 1 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.4` | 正式版 | 2026-11-21 | 1 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-8ff6ff7` | 正式版 | 2026-11-21 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.9` | 正式版 | 2026-11-21 | 1 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.9` | 测试版 | 2026-11-21 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.8.0` | 正式版 | 2026-11-21 | 1 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 1 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0-dev.5` | 测试版 | 2026-11-20 | 1 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 2 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.330` | 正式版 | 2026-11-20 | 2 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.3` | 正式版 | 2026-11-20 | 2 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-20 | 2 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.7` | 正式版 | 2026-11-20 | 2 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-20 | 2 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.14` | 正式版 | 2026-11-20 | 2 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-20 | 2 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.10.1` | 正式版 | 2026-11-20 | 2 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.31` | 正式版 | 2026-11-20 | 2 天前 |
| [drdon1234/Hentai-Park](https://github.com/drdon1234/Hentai-Park) | `v0.15.4` | 正式版 | 2026-11-20 | 2 天前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.4` | 正式版 | 2026-11-20 | 2 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.0` | 测试版 | 2026-11-19 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc02` | 测试版 | 2026-11-19 | 3 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-19 | 3 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 3 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v53` | 正式版 | 2026-11-19 | 3 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.73` | 正式版 | 2026-11-19 | 3 天前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.6.0` | 正式版 | 2026-11-19 | 3 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-19 | 3 天前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-11-19 | 3 天前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.10.0` | 正式版 | 2026-11-18 | 3 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-18 | 4 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.9` | 正式版 | 2026-11-18 | 4 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.4` | 正式版 | 2026-11-18 | 4 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.3` | 正式版 | 2026-11-18 | 4 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.0-beta.1` | 测试版 | 2026-11-18 | 4 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 4 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-18 | 4 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 5 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-17 | 5 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.8-beta1` | 测试版 | 2026-11-17 | 5 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.5` | 正式版 | 2026-11-17 | 5 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-17 | 5 天前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.3-released` | 正式版 | 2026-11-16 | 6 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.7` | 正式版 | 2026-11-16 | 6 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-16 | 6 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.131` | 正式版 | 2026-11-15 | 6 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.7` | 正式版 | 2026-11-15 | 7 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.2` | 测试版 | 2026-11-15 | 7 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.5` | 正式版 | 2026-11-15 | 7 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-15 | 7 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 7 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.5` | 正式版 | 2026-11-14 | 8 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 8 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.24.0` | 正式版 | 2026-11-13 | 8 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 9 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 9 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 9 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 9 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 9 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 10 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 10 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 10 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 10 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 11 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 11 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 11 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 11 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.4` | 正式版 | 2026-11-10 | 12 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 12 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 12 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 12 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 12 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 13 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 13 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 13 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 14 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 14 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 14 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 14 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 14 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 15 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 16 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 16 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 16 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 18 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 19 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 19 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 19 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 19 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 19 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 20 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 20 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 21 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 21 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 21 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 23 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 24 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 26 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 27 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 29 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 29 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 1 个月前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 1 个月前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 1 个月前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 1 个月前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 1 个月前 |
| [xweiba/location-spoofer](https://github.com/xweiba/location-spoofer) | `v1.0.9` | 正式版 | 2026-10-14 | 1 个月前 |
| [firesahc/Xposed-GodMode-Pro](https://github.com/firesahc/Xposed-GodMode-Pro) | `v6.13.1` | 正式版 | 2026-10-13 | 1 个月前 |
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
| [Conquerer-yinn/Kakaaaa-quant](https://github.com/Conquerer-yinn/Kakaaaa-quant) | `v1.0.0` | 正式版 | 2026-08-24 | 3 个月前 |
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
| [pengchujin/jzsub](https://github.com/pengchujin/jzsub) | `v1.8.1` | 正式版 | 2026-07-13 | 4 个月前 |
| [thedjchi/Shizuku](https://github.com/thedjchi/Shizuku) | `v13.7.0-thedjchi` | 正式版 | 2026-07-02 | 4 个月前 |
| [cinit/QAuxiliary](https://github.com/cinit/QAuxiliary) | `v1.6.1` | 正式版 | 2026-06-30 | 4 个月前 |
| [woijfwefw/ZsxqCrawler](https://github.com/woijfwefw/ZsxqCrawler) | — | 提交 | 2026-06-25 | 5 个月前 |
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