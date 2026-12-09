# ⭐ Star 动态看板

> 生成时间：2026-12-09 01:33:41 UTC ｜ 共 229 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（14）

### [storytold/craft-anything](https://github.com/storytold/craft-anything) `✅ 正式版` `v0.7.0`

发布时间：2026-12-08（7 小时前）｜ [查看 Release](https://github.com/storytold/craft-anything/releases/tag/v0.7.0)

# 制作任何东西 0.7.0

自 0.6.1 以来最大的版本：超过 1,100 项更改，修复了 50 多个问题
报道称。构建更稳定、更便宜，找到更多编码代理和人工智能服务器，深度模式
使用 Ghidra 速度更快并且可以停止，并且每个平台都有自己的修复程序。

## 您会注意到的变化

- **构建器命令有时间限制。** 构建运行的 shell 命令（搜索整个磁盘，
  一个永远不会结束的视频编码器）现在被停止，而不是保持构建一个小时（#2429）。
- **速率限制自己重试。** AI 达到 429 的构建会等待并重试
  无需您按“重试”(#2379)。当达到计划的 5 小时或每周限制时，构建
  停下来并这样说（#1919）。
- **Claude Code 构建使用更少的令牌** (#2452)，并且尊重 Claude Code 自己的模型设置
  而不是被覆盖（#922）。
- **问题不会改变您的应用程序。** 打开“更改它”后，立即向构建者询问问题
  得到答案，而不是编辑（#2777）。
- **聊天框中的 Esc 不再离开项目** (#2434)，并且批准链接已移动
  远离发送按钮（#2435）。

## 使用人工智能构建

- 不再构建“400 步后没有最终答案就停止”的循环（#2251）。
- Claude Code 构建不再因“提示太长”而失败 (#2042)，或者通过 API，
  经过长时间的对话总结出“思维块中的无效签名”（#1585）。
- 后台子代理在构建者回合结束后继续运行（#2428）。
- Gemini 503 不再让建造者陷入困境 (#2502)。
- Codex：您可以更改模型（#2109）；第三方 API 不再显示为“未登录”
  （＃2490）；需要花钱的图片工具可以被批准（#1464）；拒绝的构建命令否
  更长的时间淹没 Windows 上的构建日志（#1867）。
- OpenCode：模型再次与 OpenCode 2.4 一起列出（#2372）；显示真正的原因而不是
  “模型不再可用”（#2499）； OpenCode 1.x 停止并显示一条简单消息

<details><summary>查看原文</summary>

# Craft Anything 0.7.0

The biggest release since 0.6.1: more than 1,100 changes, with fixes for over 50 problems people
reported. Builds are steadier and cheaper, more coding agents and AI servers are found, Deep mode
with Ghidra is faster and can be stopped, and each platform has its own fixes.

## Changes you'll notice

- **Builder commands have a time limit.** A shell command a build runs (a search of the whole disk,
  a video encoder that never ends) is now stopped instead of holding the build for an hour (#2429).
- **Rate limits retry by themselves.** A build that hits a 429 from its AI waits and tries again
  without you pressing Retry (#2379). When a plan's 5-hour or weekly limit is reached, the build
  stops and says so (#1919).
- **Claude Code builds use fewer tokens** (#2452), and Claude Code's own model setting is respected
  instead of being overridden (#922).
- **A question doesn't change your app.** With "Change it" on, asking the builder a question now
  gets an answer, not an edit (#2777).
- **Esc in the chat box no longer leaves the project** (#2434), and the Approvals link has moved
  away from the Send button (#2435).

## Building with AI

- Builds no longer loop on "Stopped after 400 steps without a final answer" (#2251).
- Claude Code builds no longer fail with "Prompt is too long" (#2042) or, through the API, with
  "Invalid signature in thinking block" after a long conversation is summarised (#1585).
- Background subagents keep running after the builder's turn ends (#2428).
- A Gemini 503 no longer leaves the builder stuck (#2502).
- Codex: you can change the model (#2109); a third-party API no longer reads as "not signed in"
  (#2490); picture tools that cost money can be approved (#1464); a refused build command no
  longer floods the build log on Windows (#1867).
- OpenCode: models are listed again with OpenCode 2.4 (#2372); the real reason is shown instead of
  "model is no longer available" (#2499); OpenCode 1.x stops with a plain messag

</details>

---

### [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `✅ 正式版` `engine-v0.1.40`

发布时间：2026-12-08（1 小时前）｜ [查看 Release](https://github.com/pbakaus/impeccable/releases/tag/engine-v0.1.40)

预构建的无可挑剔的引擎二进制文件（engine-v0.1.40）。启动器、npm shim 和完美安装会在第一次运行时下载它们。文档：https://impeccable.style

<details><summary>查看原文</summary>

Prebuilt impeccable engine binaries (engine-v0.1.40). The launcher, the npm shim and impeccable install download these on first run. Docs: https://impeccable.style

</details>

---

### [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) `📝 提交` `dc0585f`

发布时间：2026-12-09（7 分钟前）｜ [查看提交](https://github.com/KKKKhazix/AIHOT/commit/dc0585fe274d7a2e6f8871dac4ec69fe5f7b7c76)

同步引擎

---

### [elie222/rakazo](https://github.com/elie222/rakazo) `✅ 正式版` `v0.22.0`

发布时间：2026-12-08（5 小时前）｜ [查看 Release](https://github.com/elie222/rakazo/releases/tag/v0.22.0)

### 安全

- 注销移动或桌面应用程序不再从同一浏览器注销不同的帐户。
- MCP 工具结果仅限于标准 MCP 结果字段，因此远程 MCP 服务器无法再将其输出冒充为 Rakazo 自己的可信工具结果之一。
- Rakazo 在 Linux 计算机内运行的帮助程序脚本以隔离模式 (`-I`) 启动 Python，因此放置在计算机工作区中的文件无法接管它们。一旦映像更新，现有的 Docker 计算机就会为计算机映像中捆绑的帮助程序获取此信息。
- 站点发送调用（`paid_request`）的批准卡也显示请求标头，无法解析的批处理参数显示为书面形式，并编辑了机密。
- 当同一对象中的另一个键需要修复时，文本清理会不断从名称和标题字段中删除方向改变的字符。
- 机器人无法再通过“记住”编辑内存存档。

### 添加

- 共享空间中的机器人可以为每个成员保留私人聊天（**对话 → 每个成员私有**）。每个成员都可以通过机器人获得自己的聊天、内存和计算机，并且可以通过自己的聊天应用程序进行访问。帐户导出包括成员的私人聊天和内存，导入后可以为成员创建的机器人恢复它们。机器人可以从私人聊天中建议团队专业知识，机器人的创建者或空间所有者会在其到达每个成员的聊天之前批准这些知识。
- 空间所有者可以为每个机器人锁定一个模型，阻止成员创建机器人，并限制空间可以使用哪些应用程序、MCP 服务器和功能。
- 当您询问过去的安排时，机器人可以在内存存档（`read_memory_archive`）中查找已结束的内存条目。该档案不存在于机器人的日常记忆中。
- 个人远程 MCP 服务器可以通过其菜单（**添加帐户**）拥有多个帐户（例如个人和工作）。
- 设置→网页和桌面上的使用情况，以及移动设备上的帐户，显示连接的剩余限额和重置次数

<details><summary>查看原文</summary>

### Security

- Signing out of the mobile or desktop app no longer signs a different account out of the same browser.
- MCP tool results are limited to the standard MCP result fields, so a remote MCP server can no longer pass off its output as one of Rakazo's own trusted tool results.
- Helper scripts that Rakazo runs inside Linux computers start Python in isolated mode (`-I`), so files placed in the computer's workspace cannot take them over. Existing Docker computers get this for the helpers bundled in the computer image once that image is updated.
- Approval cards for site-sending calls (`paid_request`) show the request headers too, and batch arguments that cannot be parsed are shown as written, with secrets redacted.
- Text sanitization keeps removing direction-changing characters from name and title fields when another key in the same object needs repair.
- Bots can no longer edit the memory archive through `remember`.

### Added

- A bot in a shared Space can keep a private chat for each member (**Conversations → Private per member**). Each member gets their own chat, memory and computer with the bot, and can reach it from their own chat apps. An account export includes the member's private chats and memory, and importing it restores them for bots the member created. The bot can suggest team know-how from a private chat, which the bot's creator or a Space owner approves before it reaches every member's chat.
- Space owners can lock one model for every bot, stop members from creating bots, and limit which apps, MCP servers and capabilities the Space may use.
- Bots can look up ended memory entries in the memory archive (`read_memory_archive`) when you ask about past arrangements. The archive stays out of the bot's everyday memory.
- A personal remote MCP server can have several accounts (such as Personal and Work) from its menu (**Add account**).
- Settings → Usage on web and desktop, and Account on mobile, show the remaining allowance and reset times of connec

</details>

---

### [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) `✅ 正式版` `v2.11.2`

发布时间：2026-12-08（3 小时前）｜ [查看 Release](https://github.com/etherfunlab/eros-engine/releases/tag/v2.11.2)

## 特点

- **角色卡 1.6.1**（#671，文档#672）。除了早期版本之外，还接受 `spec_version` `"1.6.1"`；卡片页面为 docs/eros-character/eros-character-v1.6.1.md。
  - **十个角色键**，每个角色键回复提示中的一句话：
    -“同理心”；
    - “晕车”，也会关闭公共汽车、出租车或马车的提示；
    -“回避型”：“真”回避型、“假”焦虑型、缺乏安全型。它设定了她多久坦白、提出合作关系或求婚，以及冷战持续多久；
    - `likes_butt`、`likes_chest`、`likes_legs`；
    - `music_taste`，也被带入歌唱和迪斯科；
    - “游戏”，衡量“游戏”生活事件，或用“无”排除它；
    - `love_animal`，衡量动物和鸟类的遭遇；
    -“内衣”：对“内衣”或“内衣”的“ask_wear”的品味，以及对衣柜管理员的倾向（审计中的“inputs.wardrobe.underwear”）。
  - **两个赠送物品：**`刀`和`枪`，贵重物品。
  - **三种词**都有自己的标签：`angel`、`half_demon`、`half_demon_beast`。
  - **除了“现代”和“奇幻”之外的二十四个世界：“赛博朋克”、“荒原”、“蒸汽朋克”、“数字”、“怪物训练师”、“古代”、“中世纪”、“文艺复兴”、“发现时代”、“工业革命”、“大型多人在线角色扮演游戏”、“赛车”、“草原”、“古代罗马”、 “古希腊”、“古埃及”、“希腊化”、“旧石器时代”、“神话”、“商”、“太空”、“共产主义乌托邦”、“梦想”、“战时间谍”。
    - 每个世界都是与一个世界绑定的二十七种清单，它决定了她绘制的生活事件以及在法官面前免费拒绝的共同行动。
    - 每个世界都有自己的场景导演和秘书台词。

没有迁移。这种变化是附加的：2.11.2 之前的引擎将新世界读取为“现代”并忽略新键。

<details><summary>查看原文</summary>

## Features

- **Character card 1.6.1** (#671, docs #672). `spec_version` `"1.6.1"` is accepted beside the earlier versions; the card page is docs/eros-character/eros-character-v1.6.1.md.
  - **Ten persona keys**, each a sentence in the reply prompt:
    - `empathy`;
    - `carsick`, which also closes the cue of a bus, a taxi or a carriage ride;
    - `avoidant`: `true` avoidant, `false` anxious, absent secure. It sets how soon she confesses, offers a partnership or proposes, and how long a cold war lasts;
    - `likes_butt`, `likes_chest`, `likes_legs`;
    - `music_taste`, also carried into singing and disco together;
    - `gaming`, which weighs the `gaming` life event, or rules it out with `none`;
    - `love_animal`, which weighs the animal and bird encounters;
    - `underwear`: a taste rolled on an `ask_wear` of `underwear` or `lingerie`, and a leaning for the wardrobe steward (`inputs.wardrobe.underwear` in its audit).
  - **Two give items:** `knife` and `gun`, valuables.
  - **Three species words** with labels of their own: `angel`, `half_demon`, `half_demon_beast`.
  - **Twenty-four worlds** beside `modern` and `fantasy`: `cyberpunk`, `wasteland`, `steampunk`, `digital`, `monster_trainer`, `ancient`, `medieval`, `renaissance`, `age_of_discovery`, `industrial_revolution`, `mmorpg`, `racing`, `steppe`, `ancient_rome`, `ancient_greece`, `ancient_egypt`, `hellenistic`, `paleolithic`, `mythology`, `shang`, `space`, `communist_utopia`, `dream`, `wartime_spy`.
    - Each world is one list of the twenty-seven kinds bound to a world, which decides the life events she draws and the together actions refused before the judge at no cost.
    - Each world has its own line for the scene director and secretary.

No migration. The change is additive: an engine before 2.11.2 reads the new worlds as `modern` and ignores the new keys.

</details>

---

### [felinics/Memoh](https://github.com/felinics/Memoh) `✅ 正式版` `v1.0.3`

发布时间：2026-12-08（5 小时前）｜ [查看 Release](https://github.com/felinics/Memoh/releases/tag/v1.0.3)

###  Features

- 菜单弹层打开动画改为 150ms easeOutExpo -  (662bc) 
- 重做启动加载画面，加入进度线、慢速提示与失败状态 -  (199a2) 
- 工作区文件查看器与附件面板支持 PDF 和 DOCX 内联预览 -  (ab4c3) 
- 未登录访问深链时支持登录后按 return_to 原路回跳 -  (02f52) 
- 透传并展示模型服务商上游与内部报错详情 -  (84548) 
- 新增对话行内生成式界面（Generative UI）与按需规范工具 -  (2b3d3) 
- 扩展行内生成式界面组件与声明式 SVG 画板 -  (0d638) 
- **agent**: 低频工具组按需加载，请求前缀保持不变 -  (c4156) 
- **feishu**: 支持关闭飞书渠道流式回复并保护脱敏缓存水合 -  (efb61) 
- **web**: 重构聊天报错卡片并支持关联标识折叠与服务商设置跳转 -  (cc4d7) 

###  Bug Fixes

- Desktop 自动更新断连不再弹主进程报错框，未捕获错误落盘日志 -  (ba52f) 
- 收紧桌面端单实例与权限边界、OAuth 回调校验、切服清理并清零漏洞依赖 -  (99d35) 
- 修复跨 Bot 状态串写、首屏读取失败误覆盖与模型操作静默报错 -  (86031) 
- 统一可见性轮询并补齐断线对账、预览沙箱收口与登出连接清理 -  (1327d) 
- 将投稿治理工作流简化为无状态按需检查以消除 API 限流 -  (cc524) 
- 新增机器人渠道批量查询并收敛能力加载与错误码分支 -  (2a2d6) 
- 修复模型数值清空、直连智能体缺依赖跳转及多处界面交互缺陷 -  (124c0) 
- 分离侧边栏调宽热区与滚动条并统一工作区分割线高亮样式 -  (177b7) 
- 统一网页搜索、Bot 渠道与 MCP 状态卡片按启用状态前置排序 -  (fff46) 
- 修复微信渠道保存按钮冗余、成员表溢出与零值时间、Bot切换器跳动及选择器截断 -  (d7121) 
- 修复编辑器缩略图与活动标签遮罩、深色图标对比度、多语言热切换及应用市场细节 -  (98410) 
- 优化模型刷新弹窗文案并修复非托管服务商误提示 -  (e7739) 
- 模型首步返回空响应时按失败落库并保留用户消息 -  (f40af) 
- Rebind KeepAlive chat panes after LRU eviction and split init -  (837bd) 
- 清零后端裸 409 错误、修正通用兜底文案并建立防回流门禁 -  (5dfdf) 
- **agent**:
- 后续模型调用同样服从 BeforeModelCall hook 的拒绝 -  (78d37) 
- Admission 锁不再阻塞消息写入的外键检查 -  (fb001) 
- **codex**:
- 聊天页轮询 goal 不再启动 Codex，也不再让它一直不能闲置退出 -  (cb25f) 
- 恢复 thread 撞上写锁时等待释放，不再新开 thread 丢上下文 -  (7cf96) 
- 后台命令的结果不再被记成中断，工作中的轮次不再被判超时 -  (94b66) 
- **desktop**:
- 移除 preload 暴露的通用 IPC 桥与环境变量 -  (f2ebf) 
- **queue**:
- 排队消息与直接发送共用同一份 turn 构造 -  (6fa60) 
- **web**:
- 打开会话不再无限等待快照，历史加载失败时显示提示与重试 -  (a63fc) 
- Hooks 配置读取失败时不再填入模板，后台刷新保留未保存的编辑 -  (0ecea) 
- 用量页与服务商页加载失败时如实显示，移除成员不再忽略失败 -  (80b06) 
- 刷新后从磁盘恢复的查询数据重新请求，搜索与抓取服务商不再因此丢失密钥 -  (0292e) 
- 搜索与抓取服务商表单在后台刷新时保留未保存的输入 -  (d9bee) 
- 删除或更新搜索与抓取服务商后同步重置详情与列表乐观状态 -  (411ea) 
- 消除服务商设置页列表与详情切换时的纵向跳变 -  (2a238) 
- 移除聊天输入框上方 90% 账户额度预警横幅 -  (94a9e) 
- Resolve supermarket redirect, session stop state, scroll jump button, and mobile actions -  (7c923) 
- 建立前端统一运行环境判断层并修复宽屏触控

---

### [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) `✅ 正式版` `desktop-v0.15.8`

发布时间：2026-12-08（9 小时前）｜ [查看 Release](https://github.com/jiji262/douyin-downloader/releases/tag/desktop-v0.15.8)

*（原文，翻译暂不可用）*

Douzy 最新版 / Latest Douzy release

Douzy Desktop 0.15.8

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
74a260de77d54f8a2b25824ccf07a11110b2d108e1bc618489c74544610e674a  Douzy-x64.dmg
9d603b9106798e70d8cc9093af480ad69ac6a009582c050fefd2834d53b6608c  Douzy-Setup.exe
```

---

### [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) `🧪 测试版` `desktop/v2.4.0-build.3`

发布时间：2026-12-08（8 小时前）｜ [查看 Release](https://github.com/UniClipboard/UniClipboard/releases/tag/desktop/v2.4.0-build.3)

## 2.4.0 — 桌面版本 3

### 特点

- Wayland 上的 Linux 用户可以同步或复制 Niri、Hyprland、Sway 和其他支持的合成器的快速面板快捷方式设置。 (#2826)
- “关于”页面现在使用更清晰的布局，包括更新状态、紧凑的稳定/Alpha 通道选择器、一键诊断版本复制以及改进的赞助商显示。 (#2820)
- 侧边栏传输弹出窗口现在将传入和传出传输进度、状态和操作集中在一处。 (#2813)

### 修复

- Wayland 快速面板弹出窗口在浏览、更改操作或多选时不再闪烁或消失，并且现在当您在其外部单击时它会关闭。 （＃2819，＃2826）
- macOS Floating Stack 再次使用 Ctrl+Cmd+C 作为默认切换快捷键。 (#2816)
- 当粘贴不可用时，快速面板不再显示误导性的缺失目标警告。 (#2823)
- 性能页面现在具有对齐的部分，并且其卡片和周围内容之间的对比度更加清晰。 (#2815)

<详情>
<summary>中文变更日志</summary>

###新功能

- Linux Wayland 用户现在可以为 Niri、Hyprland、Sway 及其他支持的合成器同步或复制快捷面板快捷键配置。 (#2826)
- “关于”页面采用更清晰的布局，新增更新状态显示、稳定版/内测版切换、诊断版本信息一键复制，以及更仔细的赞助者显示。 (#2820)
- 侧边栏传输弹窗集中展示发送和接收任务的详情、状态及操作。 (#2813)

### 修复

- Wayland快捷面板的浮动窗口在浏览内容、切换操作新生儿选择时不再触发或，消失点击外部区域也可以将其关闭。 (#2819, #2826)
- macOS 的浮动栈切换默认快捷键恢复为 Ctrl+Cmd+C。 (#2816)
- 无法粘贴时，快捷面板不再显示容易造成混淆的“未找到目标”提示。(#2823)
- 性能页面的各个块已经开始显示，与周围内容的交互也更加清晰。 (#2815)

</详情>

**来源**：https://github.com/UniClipboard/UniClipboard/commit/d2e395181effadb43131c05e2a227305d21c45a6

**变更日志文件**：英语 · 中文 · 更新者注释 JSON

## 售前警告

这是用于测试的 alpha 版本。

所有配对的设备必须使用 v2。在启动 v2 之前退出 v1。使用“unic migrate”显式导入 v1 历史记录。

Windows 软件包未签名（没有生产 Authenticode 签名）。安装前验证附件校验和。

## 应用程序安装

## 捆绑的 CLI 和服务

桌面包括 CLI 版本 `2.4.0-bu

<details><summary>查看原文</summary>

## 2.4.0 — Desktop build 3

### Features

- Linux users on Wayland can sync or copy Quick Panel shortcut settings for Niri, Hyprland, Sway, and other supported compositors. (#2826)
- The About page now uses a clearer layout with update status, a compact Stable/Alpha channel selector, one-click diagnostic version copying, and an improved sponsors display. (#2820)
- A sidebar transfer popover now brings together incoming and outgoing transfer progress, status, and actions in one place. (#2813)

### Fixes

- The Wayland Quick Panel flyout no longer flickers or disappears while browsing, changing actions, or multi-selecting, and it now closes when you click outside it. (#2819, #2826)
- macOS Floating Stack once again uses Ctrl+Cmd+C as its default toggle shortcut. (#2816)
- The Quick Panel no longer shows a misleading missing-target warning when pasting is unavailable. (#2823)
- The performance page now has aligned sections and clearer contrast between its cards and surrounding content. (#2815)

<details>
<summary>中文变更日志</summary>

### 新功能

- Linux Wayland 用户现在可以为 Niri、Hyprland、Sway 及其他支持的合成器同步或复制快捷面板快捷键配置。 (#2826)
- “关于”页面采用更清晰的布局，新增更新状态展示、稳定版/内测版切换、诊断版本信息一键复制，以及更直观的赞助者展示。 (#2820)
- 侧边栏传输弹窗集中展示发送和接收任务的进度、状态及操作。 (#2813)

### 修复

- Wayland 快捷面板的浮动窗口在浏览内容、切换操作或多选时不再闪烁或消失，点击外部区域也可以关闭它。 (#2819, #2826)
- macOS 的浮动堆栈默认切换快捷键恢复为 Ctrl+Cmd+C。 (#2816)
- 无法粘贴时，快捷面板不再显示容易造成误解的“未找到目标”提示。 (#2823)
- 性能页面的各个区块现已对齐，卡片与周围内容的对比度也更加清晰。 (#2815)

</details>

**Source**: https://github.com/UniClipboard/UniClipboard/commit/d2e395181effadb43131c05e2a227305d21c45a6

**Changelog Files**: English · 中文 · Updater Notes JSON

## Prerelease Warning

This is an alpha release for testing.

All paired devices must use v2. Quit v1 before starting v2. Import v1 history explicitly with `unic migrate`.

Windows packages are unsigned (no production Authenticode signature). Verify the attachment checksums before installation.

## App Installation

## Bundled CLI and service

Desktop includes CLI build `2.4.0-bu

</details>

---

### [t59688/newsnook](https://github.com/t59688/newsnook) `✅ 正式版` `v1.9.4`

发布时间：2026-12-09（12 分钟前）｜ [查看 Release](https://github.com/t59688/newsnook/releases/tag/v1.9.4)

## 有所闻 NewsNook v1.9.4

### 导航与侧边栏
- 新增侧边栏模式：「外观」中开启后，移动端改用侧边栏 chrome（隐藏标签栏），导航抽屉承载阅读概览、频道分类与信源筛选
- 抽屉手势：左缘右滑跟手打开、面板内左滑跟手收回；并修复手势打开后点空白收起整页卡住、展开到位瞬间回弹闪烁两个问题
- 侧边栏信源区可折叠、默认展开，带内部滚动与模式内信源筛选、显式刷新

### 阅读与媒体
- 信息流条目长按弹出上下文菜单，当前支持「隐藏所在信源」（从当前分类隐藏该信源）
- 点按品牌标识回到当前分类顶部
- Android 浏览器工作区网页边到边绘制

### 社区
- linux.do 通知改为游标分页，修复翻页缺漏与重复

### 其它
- 版本号 1.9.4

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `hermes-1.0.0-runtime`

发布时间：2026-12-09（38 分钟前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/hermes-1.0.0-runtime)

*（无更新说明）*

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `ca6a3fa`

发布时间：2026-12-08（5 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/ca6a3fa9a9226bb9b42330c3cac06f6bd4fbbd1a)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [ngosang/trackerslist](https://github.com/ngosang/trackerslist) `📝 提交` `0310013`

发布时间：2026-12-08（2 小时前）｜ [查看提交](https://github.com/ngosang/trackerslist/commit/0310013001d9da1de6b09f1a8a9b2d631f2ab3d4)

*（原文，翻译暂不可用）*

Update 2026/12/09

---

### [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) `📝 提交` `6e8680a`

发布时间：2026-12-09（1 小时前）｜ [查看提交](https://github.com/XIU2/TrackersListCollection/commit/6e8680a6da4b0e5d9f23917d8ffb8c5108d563a8)

*（原文，翻译暂不可用）*

2026-12-09

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.12.8-8829.g54b31f3`

发布时间：2026-12-08（9 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.12.8-8829.g54b31f3)

*（原文，翻译暂不可用）*

Source commit: 54b31f3f599d818aae1faa80d7e2df0aeeb2a2e5

Changes since v2026.12.8-8828.g138c503:
- 54b31f3 feat: add battle.training cup feed (#24152)
- a81609d chore: bump @​cloudflare/workers-types (#24176)
- 54ff143 chore: bump undici from 8.14.0 to 8.14.1 (#24179)
- 2c10cbe chore: bump @​vercel/nft from 1.11.18 to 1.11.20 (#24180)
- 84f691c chore: bump the msw group with 2 updates (#24178)
- b3e444e chore: bump the hono group with 2 updates (#24177)

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-12-09 | 7 分钟前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.4` | 正式版 | 2026-12-09 | 12 分钟前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `hermes-1.0.0-runtime` | 正式版 | 2026-12-09 | 38 分钟前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-12-09 | 1 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `engine-v0.1.40` | 正式版 | 2026-12-08 | 1 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-12-08 | 2 小时前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.11.2` | 正式版 | 2026-12-08 | 3 小时前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.3` | 正式版 | 2026-12-08 | 5 小时前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.22.0` | 正式版 | 2026-12-08 | 5 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-12-08 | 5 小时前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.7.0` | 正式版 | 2026-12-08 | 7 小时前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `desktop/v2.4.0-build.3` | 测试版 | 2026-12-08 | 8 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.12.8-8829.g54b31f3` | 正式版 | 2026-12-08 | 9 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.15.8` | 正式版 | 2026-12-08 | 9 小时前 |
| [Mahmud0808/TeleDrive](https://github.com/Mahmud0808/TeleDrive) | `v1.7.1` | 正式版 | 2026-12-08 | 10 小时前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.20.4-pre1` | 测试版 | 2026-12-08 | 11 小时前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.24` | 正式版 | 2026-12-08 | 12 小时前 |
| [LingCore/WinShun](https://github.com/LingCore/WinShun) | `v0.76.0` | 正式版 | 2026-12-08 | 12 小时前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.12.09.2-release` | 正式版 | 2026-12-08 | 14 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-12-08 | 14 小时前 |
| [andrewngcanton-gif/MCP-SuperAssistant-G](https://github.com/andrewngcanton-gif/MCP-SuperAssistant-G) | `v0.2.9` | 正式版 | 2026-12-08 | 15 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-12-08 | 15 小时前 |
| [Koimsurai/Arke](https://github.com/Koimsurai/Arke) | `v0.12.1` | 正式版 | 2026-12-08 | 16 小时前 |
| [SukkaW/Surge](https://github.com/SukkaW/Surge) | — | 提交 | 2026-12-08 | 16 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.4.0-released` | 正式版 | 2026-12-08 | 17 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-12-08 | 17 小时前 |
| [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG) | — | 提交 | 2026-12-08 | 19 小时前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `v1.4.1` | 正式版 | 2026-12-08 | 22 小时前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.1.0` | 正式版 | 2026-12-07 | 1 天前 |
| [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | `v0.16.1` | 测试版 | 2026-12-07 | 1 天前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.33-beta.2` | 测试版 | 2026-12-07 | 1 天前 |
| [Kindness-Net/AstraGram-Desktop](https://github.com/Kindness-Net/AstraGram-Desktop) | `v7.5.1.3` | 正式版 | 2026-12-07 | 1 天前 |
| [kazeyukiro/3m-ui](https://github.com/kazeyukiro/3m-ui) | `pre` | 测试版 | 2026-12-07 | 1 天前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.14.15` | 正式版 | 2026-12-07 | 1 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `126-1.2.6` | 正式版 | 2026-12-07 | 1 天前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.7.0` | 正式版 | 2026-12-07 | 1 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.34.2003` | 正式版 | 2026-12-07 | 1 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `26-0.5` | 正式版 | 2026-12-07 | 1 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-12-07 | 1 天前 |
| [Claude-Guardian/Claude-Guardian](https://github.com/Claude-Guardian/Claude-Guardian) | — | 提交 | 2026-12-07 | 1 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.6.1` | 正式版 | 2026-12-07 | 1 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.27.0` | 正式版 | 2026-12-06 | 2 天前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-b6659fc` | 测试版 | 2026-12-06 | 2 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0` | 正式版 | 2026-12-06 | 2 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.12.0` | 正式版 | 2026-12-06 | 2 天前 |
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-12-06 | 2 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `82-12.49.0-prod.01` | 正式版 | 2026-12-06 | 2 天前 |
| [soranerai/vpnhide_next](https://github.com/soranerai/vpnhide_next) | `v3.1.1` | 正式版 | 2026-12-06 | 2 天前 |
| [bbstom/TelegramGroup](https://github.com/bbstom/TelegramGroup) | — | 提交 | 2026-12-06 | 2 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-12-06 | 2 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.17` | 测试版 | 2026-12-06 | 2 天前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.6` | 正式版 | 2026-12-06 | 2 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-12-05_22-33` | 正式版 | 2026-12-05 | 3 天前 |
| [yyyyymmmmm/InkRoot](https://github.com/yyyyymmmmm/InkRoot) | `v1.2.0` | 正式版 | 2026-12-05 | 3 天前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-12-05 | 3 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.2.1-beta.1` | 测试版 | 2026-12-05 | 3 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.9.0` | 正式版 | 2026-12-05 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-rc05` | 测试版 | 2026-12-04 | 4 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v1.0.2` | 正式版 | 2026-12-04 | 4 天前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-12-04 | 4 天前 |
| [foru17/neko-master](https://github.com/foru17/neko-master) | `v1.4.5` | 正式版 | 2026-12-04 | 4 天前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.333` | 正式版 | 2026-12-04 | 4 天前 |
| [liandu2024/Open-Box](https://github.com/liandu2024/Open-Box) | `v0.1.509` | 正式版 | 2026-12-04 | 4 天前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.8` | 正式版 | 2026-12-04 | 4 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-12-04 | 4 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-12-04 | 4 天前 |
| [Alpha-zua/alpha-releases](https://github.com/Alpha-zua/alpha-releases) | `v0.4.1` | 测试版 | 2026-12-04 | 4 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.9` | 正式版 | 2026-12-03 | 5 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.30.3` | 正式版 | 2026-12-03 | 5 天前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-12-03 | 5 天前 |
| [DevriesL/wish](https://github.com/DevriesL/wish) | — | 提交 | 2026-12-03 | 5 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v4.9.11` | 正式版 | 2026-12-03 | 5 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.135` | 正式版 | 2026-12-03 | 5 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.6` | 正式版 | 2026-12-02 | 6 天前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.6` | 正式版 | 2026-12-02 | 6 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.12.2` | 测试版 | 2026-12-02 | 6 天前 |
| [baocode-dev/baocode](https://github.com/baocode-dev/baocode) | `v2.0.13` | 正式版 | 2026-12-02 | 6 天前 |
| [hsliuping/TradingAgents-CN](https://github.com/hsliuping/TradingAgents-CN) | `v3.0.3-pro` | 正式版 | 2026-12-02 | 6 天前 |
| [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) | `2.0.2` | 正式版 | 2026-12-02 | 6 天前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-12-02 | 6 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.10` | 正式版 | 2026-12-02 | 6 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.77` | 正式版 | 2026-12-01 | 7 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.12.1-1` | 正式版 | 2026-12-01 | 7 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.10.0` | 正式版 | 2026-12-01 | 7 天前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-12-01 | 7 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.14` | 正式版 | 2026-12-01 | 7 天前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.102.3290` | 正式版 | 2026-12-01 | 7 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-7.0.0` | 正式版 | 2026-11-30 | 8 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-29 | 9 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.16.0` | 正式版 | 2026-11-29 | 9 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.9-preview.1` | 测试版 | 2026-11-28 | 11 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-27 | 11 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-27 | 11 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `15.0.r1102` | 正式版 | 2026-11-27 | 11 天前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v59` | 正式版 | 2026-11-27 | 12 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.5.0` | 正式版 | 2026-11-26 | 12 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-26 | 12 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.1.1-beta` | 测试版 | 2026-11-26 | 12 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `7-1.1.5` | 正式版 | 2026-11-26 | 12 天前 |
| [concord-net/FlClash](https://github.com/concord-net/FlClash) | `v0.9.5` | 正式版 | 2026-11-26 | 12 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.1.1` | 正式版 | 2026-11-26 | 12 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.18` | 正式版 | 2026-11-26 | 12 天前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `24-1.24` | 正式版 | 2026-11-25 | 13 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.8-beta.1` | 测试版 | 2026-11-25 | 13 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-fb622a8` | 正式版 | 2026-11-25 | 13 天前 |
| [gvkhosla/open-cli](https://github.com/gvkhosla/open-cli) | — | 提交 | 2026-11-23 | 15 天前 |
| [bojieli/ai-agent-book](https://github.com/bojieli/ai-agent-book) | `v3.1` | 正式版 | 2026-11-22 | 16 天前 |
| [CallMeGuLab/dsh-purge-safe](https://github.com/CallMeGuLab/dsh-purge-safe) | `v2.0.2` | 正式版 | 2026-11-22 | 16 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.6` | 正式版 | 2026-11-21 | 17 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-21 | 17 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.2` | 正式版 | 2026-11-20 | 18 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-19 | 19 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.1` | 正式版 | 2026-11-18 | 20 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.4.0` | 正式版 | 2026-11-17 | 21 天前 |
| [HyNetworks/hysteria](https://github.com/HyNetworks/hysteria) | `app/v2.14.0` | 正式版 | 2026-11-15 | 24 天前 |
| [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) | `1.7.9-release` | 正式版 | 2026-11-14 | 24 天前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 25 天前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 25 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 26 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 26 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 26 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 27 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 28 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 28 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 29 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 29 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 1 个月前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 1 个月前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 1 个月前 |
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
| [wink-wink-wink555/MarkiNote](https://github.com/wink-wink-wink555/MarkiNote) | `v3.0.1` | 正式版 | 2026-04-12 | 8 个月前 |
| [therealXiaomanChu/ex-skill](https://github.com/therealXiaomanChu/ex-skill) | — | 提交 | 2026-04-08 | 8 个月前 |
| [cq0206/wechat2rss](https://github.com/cq0206/wechat2rss) | — | 提交 | 2026-03-20 | 8 个月前 |
| [hzlzh/Best-App](https://github.com/hzlzh/Best-App) | — | 提交 | 2026-03-17 | 8 个月前 |
| [quant-king299/EasyXT](https://github.com/quant-king299/EasyXT) | `v1.0.0` | 正式版 | 2026-03-12 | 9 个月前 |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | — | 提交 | 2026-02-09 | 10 个月前 |
| [koolshare/koolshare.github.io](https://github.com/koolshare/koolshare.github.io) | — | 提交 | 2026-01-27 | 10 个月前 |
| [jbiaojerry/ebook-treasure-chest](https://github.com/jbiaojerry/ebook-treasure-chest) | — | 提交 | 2026-01-13 | 11 个月前 |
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