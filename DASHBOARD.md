# ⭐ Star 动态看板

> 生成时间：2026-11-13 16:56:54 UTC ｜ 共 215 个项目 ｜ 每 3 小时自动更新

## 🆕 本次新增（14）

### [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) `✅ 正式版` `v51`

发布时间：2026-11-13（46 分钟前）｜ [查看 Release](https://github.com/L0NE-6/WorkBuddy-Daily/releases/tag/v51)

## WorkBuddy Daily v51（脚本 v3.50）· 2026-11-14

本版修正任务完成率与任务行数量的展示口径，避免把“桌面成长任务 4/5”误解成账号全部任务只有 5 项。

### 更新内容

- 日志与推送里的 `完成 x/y` 明确标注为“桌面成长任务”。
- 每个账号额外显示本次读取到的任务行数量：`桌面 N / 小程序 N / 等级 N`。
- 等级任务中仅用于发现的任务不会被混入桌面完成率；活动任务仍由活动域独立处理。
- 微信关注公众号等人工项继续单独提示，不计入桌面完成率。

### 关于“等级4 / 桌面4/5”

这是服务端当前真实返回的数据，不是脚本把任务吞掉：

- 等级值来自 `GET /v2/activity/growth/profile`。
- 桌面口径 `GET /v2/activity/growth/tasks` 本次返回 5 行。
- 小程序口径另返回 3 行，等级口径另返回 5 行。
- 最终完成率只统计桌面成长任务，所以显示 `4/5`，同时会展示三套任务行数量。

### 验证

- `197` 项 unittest 通过。
- 全仓 Python `py_compile` 与 `git diff --check` 通过。
- 真实账号复验输出：`桌面成长任务完成4/5（任务行 桌面5 / 小程序3 / 等级5） 等级4`。
- README 推送示例、CHANGELOG、脚本版本号已同步。

---

### [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) `✅ 正式版` `17-1.17`

发布时间：2026-11-13（6 小时前）｜ [查看 Release](https://github.com/comewhy/com.comewhy.gtext/releases/tag/17-1.17)

更新日志
新增
- 生效位置限定：支持 Activity、原生控件资源名、网址和网页元素，可高级编辑。

优化
- 点选取词：同名控件分别显示，先高亮，再核验原文与定位条件；信息不足或目标不唯一时明确提示。
- 执行与兼容：先判断范围再匹配文字，补充原文重算、退出范围恢复和旧配置保护。

---

### [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) `✅ 正式版` `V1.0.327`

发布时间：2026-11-13（4 小时前）｜ [查看 Release](https://github.com/Monica-Pass/Monica/releases/tag/V1.0.327)

# Monica Android 1.0.327

## 中文

- 修复普通备份还原把同卡号、同证件号或同标题但内容不同的项目误判为重复：仅在完整内容、属性及独立关系均可确认一致时跳过；有附件、笔记绑定或未知内容的项目保守独立还原。附件来源缺失或身份不唯一时在写入前拒绝；笔记只绑定本次成功还原的对应项目，取消或锁定后不再发布旧请求的绑定。重复还原复杂项目可能产生额外副本。
- “通行密钥和密码设置”在系统支持且确认 Monica 服务未启用时进入启用页，其他情况进入安全设置；入口不可用时逐级回退，避免只打开设置首页或崩溃。

- 自动填充与通行密钥设置统一分组行和 M3E 单选底部面板，来源、默认库、匹配策略及验证码时长使用一致交互；整理系统入口、填充、匹配、保存及键盘分组。修复进入设置时数据库列表尚未加载就清空默认库的问题；缺失库保留原选择并提示不可用，仅明确选项才更改范围。

- 物理密钥改为默认关闭的可选功能，可在物理密钥页或“自动填充与通行密钥”设置页切换，两处状态同步。关闭后不添加 Monica 的 USB/NFC 硬件候选并停止相关扫描，已保存的软件通行密钥不受影响；系统或其他提供方的安全密钥入口由其自身控制。

- 加固主密码找回：安全问题答案之外，还需本次系统锁屏凭据确认（Android 11 及以上）；取消、后台、锁定或请求替换后授权失效。持久限制尝试次数，新答案使用带随机盐的 PBKDF2-SHA256／600000 次；旧 SHA-256 答案与备份保留兼容，仅在提供真实答案并完成找回后迁移。
- 改进安全问题设置的取消和再次进入流程：离开页面撤销尚未授权的保存请求，再次进入使用新的操作状态；答案验证页自动刷新实际冷却状态，在限制允许后重新开放尝试。

- 修复从旧版本更新后可能在启动时崩溃的问题，保留原密码库和恢复材料。
- 减小安装包：压缩赞赏码图片、无损优化内置品牌图标并复用 Monica 图标，保留已有项目的 PNG 自定义图标；精简依赖的多余语言资源，保留全部应用语言和特殊中文配置。
- 本地主密码统一使用 PBKDF2-SHA256／600000 次派生，移除算法切换入口；兼容读取旧 PBKDF2 和 Argon2id，并在成功验证原密码后迁移，保留原数据密钥与已存内容。
- ZIP 导出前弹窗选择加密 V1、V2 或符合条件的明文备份；Passkey、附件和 Monica 配置仍须加密。WebDAV／OneDrive 使用分组选项弹窗，确认后保存，取消不更改选择。
- 后台导出任务持有本次所选文件的临时授权；选择器默认建议主存储的 Download 目录，仍由用户确认位置。缺少所需的实际文件授权时不启动导出，并提示重新选择有授权的位置。
- 拆分备份恢复的独立读取和处理分支，减小单个协程的规模，保留既有恢复和错误处理规则。
- 输入法解锁框避让软键盘，内容过高时可滚动操作，支持大字号。修复切换系统字号时重复挂载键盘视图导致的输入法崩溃。
- 旧加密 ZIP 备份仍可读取，新备份默认使用兼容 V1；可主动选择 600000 次派生的增强 V2，但恢复端也必须支持 V2，请保留旧备份。
- 旧 APK 无法识别新的本地主密码保护。请使用支持此保护的新版客户端，不要直接降级打开升级后的本地数据。

- 优化 KeePass 内部代码结构，按职责拆分目录、条目和字段处理逻辑，便于维护与后续改进；现有加密方式、文件格式和使用流程保持一致。

- 精简银行卡和证件新建页，移除顶部 NFC 按钮、说明和读取成功提示；保留自动贴卡填入，卡片类型在原有菜单中确认。
- 改进银联 NFC 兼容性：补齐应用选择与读取参数，兼容部分无需 Luhn 校验的银联卡，并补充 Track 1 卡号、姓名和有效期读取。实体银联卡仍需复测；卡片未公开的信息无法读取。
- Send 访问控制改为与银行卡类型选择一致的紧凑 M3E 菜单，选中后显示对应密码或邮箱字段。
- 内置图标库添加 Monica 本体图标，支持搜索并为条目选择（#180 / #181）。
- 整理 Send 创建页：以单张账号卡片打开账号单选底部面板，并将草稿入口移至新建页。
- 若当前表单有未保存内容，打开草稿前可取消或确认替换；已保存的草稿会保留。
- Send 搜索支持识别粘贴的 Send 链接，点击后才打开接收流程；自托管服务仍须先确认目标。
- 新增 NFC 银行卡录入，不新增依赖：支持部分非接触式 EMV 银行卡公开提供的卡号，以及卡片可选提供的持卡人姓名和有效期；居民身份证号码等受保护信息暂不支持读取。
- 在列表刷卡成功后进入已填信息的银行卡新建页；在同类银行卡新建页补填读取信息，遇到已有不同值先确认替换。当前为其他类型时，可另开银行卡新建

<details><summary>查看原文</summary>

## English

- Ordinary backup restore no longer treats different card, document or note content as a duplicate just because the number or title matches. Skipping requires complete content/metadata equality and a standalone item; related or unknown content is restored independently. Missing or ambiguous attachment owners are rejected before writes. Note bindings target only successfully restored rows and reject cancelled or locked requests. Repeating complex restores can create additional copies.
- Passkey and password settings opens provider enablement only when supported and Monica is explicitly disabled; otherwise it opens security settings, with fallback for unavailable handlers.

- Unify Autofill & passkeys settings with grouped rows and M3E single-choice sheets for sources, default vaults, matching, and OTP duration. Organize system, fill, matching, save, and keyboard settings. Opening settings no longer clears a default vault before its list loads; unavailable selections are preserved until an explicit choice is made.

- Make physical security keys opt-in and off by default, with a shared switch on the physical-key page and the renamed Autofill & passkeys settings page. Turning it off removes Monica hardware candidates and stops related USB/NFC discovery without changing saved software passkeys; system and other provider entries remain under their own control.

- Harden master-password recovery: security answers also require fresh device-credential confirmation on Android 11+. Cancel, background, lock or request replacement revokes authorization. Persist attempt limits, store new answers with salted PBKDF2-SHA256/600000, and keep legacy SHA-256 answers and backups readable; migrate only after actual answers and authorized recovery.
- Improve cancellation and re-entry of security-question setup: leaving revokes saves that have not yet been authorized, and reopening starts a fresh operation. The answer page refreshes the actual cooldown and permits retries when

</details>

---

### [Inginnng/EditHere](https://github.com/Inginnng/EditHere) `✅ 正式版` `v0.13.0`

发布时间：2026-11-13（2 小时前）｜ [查看 Release](https://github.com/Inginnng/EditHere/releases/tag/v0.13.0)

**简体中文** · English

0.13.0 新增项目组图评审和可选的 AI 解析，并修复截图选区、放大镜及 Windows 安装更新流程。

- **视频与组图稳定性**：视频暂停或定位后忽略旧位置迟到的解码帧，保持画面与批注时间一致；组图索引被暂时占用时有限重试，失败时保留上一份有效索引。
- **AI 维护项目组图**：桌面、Web、MCP Apps、连接器、Trae 与 DSH 的配套技能支持收集可访问页面、保留稳定页面标识、接收用户批注、修改源码并只替换需要更新的截图。用户可以继续在同一组图中评审下一轮结果。
- **只交付有关页面**：组图反馈只附有批注的页面；AI 解析只发送有修改的原图与结果图，大请求按页分批，整组文字意见不附截图。
- **AI 解析（预览功能）**：在编辑器底部或「查看 JSON」中，将截图、批注及几何调整转成另一位无图 Agent 可执行的文字需求。服务商可切换并记住，支持直接修改系统提示词；取消请求或往返设置保留已有草稿。结果仍需用户核对。
- **API 设置**：提供 OpenAI、Claude、DeepSeek、GLM、Kimi 及自定义兼容服务预设，API Key 存在系统凭据库中。请求使用用户自己的额度，图文只发往所选服务。
- **截图操作修复**：定格后连续拖动选区不再回弹，到屏幕边缘保留选区大小；放大镜显示没有遮罩、蓝框和角点覆盖的原始像素。支持不同显示缩放比例。
- **Windows IPC 加固**：统一校验进程令牌缓冲区、SID 范围与完整性级别，避免读取异常值；继续拒绝提权、跨用户和不同完整性级别连接。针对 #58 的报告已加入回归检查，报告者设备仍需复测。
- **剪贴板兼容**：独立「复制带批注图片」同时提供无损 PNG 与系统图像格式；「无法使用？」增加只粘贴到 JSON 时的分步投递方法。窗口较窄时可从「更多」菜单找到图片复制，第三方客户端的一次多文件粘贴行为仍取决于客户端。
- **macOS 外观**：使用系统红绿灯并修正标题栏同行布局；Dock/Finder 图标带圆角底板，菜单栏使用随明暗变化的矢量模板图标。启动缺录屏权限时静默驻留，手动截图时再提示。
- **安装和更新**：修复独立安装包空交接参数导致的安装失败。应用内更新遇到短暂断线或服务器错误时最多重试两次，仍执行原有签名、哈希和事务验证。发布时核对 GitHub 草稿实际收到的全部资产后才公开。
- **导出保真**：Web Agent 批注预览统一使用与内容一致的 PNG 文件名；原图、批注图和剪贴板图片保留无损像素。

录屏、马赛克/模糊遮挡以及 Linux ARM64 稳定分发尚未包含在本版。Windows 项目更新签名用于应用内验签，不是公开信任证书，首次下载运行的系统提示仍可能出现。

---

<details><summary>查看原文</summary>

## English

0.13.0 adds project image-set reviews and optional AI interpretation, with fixes for capture selection, the magnifier, and Windows installation and updates.

- **Video and review stability**: reject late decoder frames after pause or seeking so the displayed image stays paired with its annotation timestamp. Retry brief image-set manifest locks without removing the previous valid manifest.
- **AI-maintained project reviews**: desktop, Web, MCP Apps, connector, Trae and DSH skills collect accessible pages, preserve stable page IDs, receive annotations, edit source code and replace only screenshots that need refreshing. Continue the next review round in the same set.
- **Relevant pages only**: feedback attaches annotated pages only. AI interpretation sends changed pages with their original and result images, batches large requests by page, and attaches no images for set-wide text comments.
- **AI interpretation (Preview)**: turn screenshots, annotations and geometry changes into text another agent can execute without seeing images. Open it from the editor toolbar or JSON preview. Provider selection persists, the system prompt is directly editable, and cancellation or a trip through settings preserves the draft. Review the result before using it.
- **API settings**: presets for OpenAI, Claude, DeepSeek, GLM, Kimi and compatible custom services. Keys are stored in the system credential store. Requests use your own quota and send images and text to the selected provider.
- **Capture fixes**: settled selections follow continuous dragging without bouncing and retain their size at screen edges. The magnifier displays original pixels without the selection mask, outline or handles, including on scaled displays.
- **Windows IPC hardening**: validate token buffers, SID bounds and integrity levels consistently while retaining elevation, user and integrity isolation. Regressions cover the report in #58; the reporter's device still needs retesting.
- **Clipboard compati

</details>

---

### [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) `✅ 正式版` `v7.4.3`

发布时间：2026-11-13（6 小时前）｜ [查看 Release](https://github.com/Kindness-Kismet/AstraGram-Desktop/releases/tag/v7.4.3)

- 适配了官方 Telegram Desktop 7.4.3
- 新增了转发后回复选项，现在可以将输入的文字作为对转发消息的回复发送
- 新增了联系人和代理多选，现在可以批量删除联系人，以及批量分享或删除代理
- 新增了语音和圆视频消息筛选，现在可以在共享媒体中分别查看

<details><summary>查看原文</summary>

- Adapted to official Telegram Desktop 7.4.3
- Added a reply option when forwarding a message, so you can now send your text as a reply to the forwarded message
- Added contact and proxy multi-selection, so you can now delete contacts in bulk and share or delete multiple proxies
- Added voice and video message filters, so you can now browse them separately in shared media

</details>

---

### [opendatalab/MinerU](https://github.com/opendatalab/MinerU) `✅ 正式版` `mineru-4.2.2-released`

发布时间：2026-11-13（2 小时前）｜ [查看 Release](https://github.com/opendatalab/MinerU/releases/tag/mineru-4.2.2-released)

## 4.2.2

- **完善本地 VLM 引擎的故障传播与生命周期管理**。统一消费 LMDeploy、vLLM、llama.cpp 和 MLX 的公共健康与失效契约；确认引擎失效后停止复用缓存实例，并通知关联宿主，避免把全局故障当作普通识别失败而静默降级。普通单片识别失败仍保留既有回退。
- **增强解析服务的健康检查与任务清理**。周期探测已加载且支持健康检查的运行时；暂时不可用时拒绝新推理，恢复健康后重新开放。确认引擎死亡时，健康与能力接口返回明确错误，运行及排队任务按既有边界清理，恢复由宿主管理。完善关闭期间的在途探测、取消和资源释放顺序。
- **修复批量解析的输入与错误处理**。使用内容签名和容器识别验证文件，避免 Office 锁文件阻断后续文档，同时保留名称以 `~$` 开头的合法文档。明确的损坏、加密、资源限制、输入缺失及权限错误记录为单项失败并继续；引擎、服务或输出故障停止后续处理。摘要分别报告成功、跳过、失败和未处理数量，部分失败返回非零退出码。
- **修复批量输出路径判断**。目录和多文件输入始终采用目录输出，只有一个文档时也保持相同语义。支持已有或新建的 `results.v1`、`results.md` 等带点目录，拒绝将批量结果写入已有普通文件；显式单文件输出继续支持覆盖目标文件。
- **明确阅读与导出的职责**。`mineru read` 的 Markdown 输出用于渐进阅读，保留 stdout、JSON 和续读提示；`--output PATH` 仅用于图片。保存当前文本片段可使用重定向或 SDK，完整导出指定页范围使用 `mineru parse ... -o ...`，避免把受阅读预算限制的片段误当成完整产物。
- **改善服务启动与退出体验**。服务成功监听后打印可直接访问的 API 文档地址；正常 Ctrl+C 退出不再显示中断堆栈。移除未实现的 webhook 能力声明及对应文档。
- **更新运行时依赖**。最低版本调整为 `mineru-llama-cpp 0.2.1` 和 `mineru-vl-utils 2.0.9`，与本次公共生命周期契约保持一致。

**兼容性提示**。原有 `mineru read <locator> -o part.md` 需要改为 stdout 重定向或 SDK 保存；需要完整产物时使用 `mineru parse <path> --pages <range> -o result.md`。批量调用方应根据新的结果摘要和退出码区分完整成功、部分失败和全局中止。

<details><summary>查看原文</summary>

## 4.2.2

- **Improve local VLM failure propagation and lifecycle management**. Consume shared health and failure contracts for LMDeploy, vLLM, llama.cpp, and MLX. Confirmed engine failure invalidates cached instances and notifies their hosts, preventing a global outage from silently becoming a local recognition fallback. Ordinary per-crop failures retain the existing fallback behavior.
- **Strengthen parse-server health checks and task cleanup**. Periodically probe initialized runtimes that support health checks. Temporary unavailability rejects new inference until health recovers. Confirmed engine death produces explicit health and capability errors and cleans up running and queued tasks through the existing lifecycle boundaries; recovery remains the host's responsibility. Improve the ordering of active probes, cancellation, and resource release during shutdown.
- **Correct batch input validation and error handling**. Validate file content signatures and containers so Office lock files do not stop subsequent documents, while valid documents beginning with `~$` remain supported. Report known corrupt, encrypted, resource-limited, missing, or inaccessible inputs as individual failures and continue. Engine, service, and output failures stop the batch. Summaries distinguish succeeded, skipped, failed, and unprocessed inputs; partial failure returns a nonzero exit code.
- **Correct batch output-path handling**. Directory and multiple-file inputs always produce directory output, even when only one document remains. Accept existing and new dotted directory names such as `results.v1` and `results.md`, and reject existing regular files as batch destinations. Explicit single-file output continues to support overwriting its destination.
- **Clarify reading and exporting**. Markdown from `mineru read` remains a progressive stdout or JSON read with continuation hints; `--output PATH` is reserved for images. Save the current text fragment through redirection or the SDK, and use

</details>

---

### [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) `📝 提交` `43ae27c`

发布时间：2026-11-13（3 小时前）｜ [查看提交](https://github.com/1c7/chinese-independent-developer/commit/43ae27c4589b026d2197696683df6a33842547d2)

*（原文，翻译暂不可用）*

收录 ShortDramaKit、雅思爱我、TopSAAS（主版面）；vsux（程序员版面）；Omoggle Game（游戏版面）

---

### [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) `✅ 正式版` `v0.8.22`

发布时间：2026-11-13（2 小时前）｜ [查看 Release](https://github.com/EKKOLearnAI/ekko-studio/releases/tag/v0.8.22)

# Studio 0.8.22 更新日志

日期：2026-11-13

1. 新增全局插件体系，支持插件安装、升级、回滚、配置、依赖检查和日志；插件可提供业务页面、聊天命令、工作流动作、定时任务、事件和 Agent 钩子，调用继续绑定实际用户身份 (#3763)
2. 插件中心按已安装、全部和开发项目组织，支持搜索筛选、版本更新提示及固定提交安装；改进来源切换、卸载、失败重试和等待反馈，统一确认按钮主题色；市场总数在云端接口可用时提前显示 (#3777, #3779, #3795, #3796)
3. 插件可提供用于单聊、BOT、群聊及工作流的 Agent，接入流式回复、附件、取消、交互与用量；内置 OMP 0.2.1，提供独立设置、Skill 和 MCP 管理，并支持受空闲状态与维护锁保护的引擎删除和可选自动更新 (#3774, #3781, #3783)
4. 新增独立插件项目创建、关联、开发监听和解除关联命令，随项目提供 SDK、指南与契约检查；解除关联保留源码、快照和数据，卸载与开发关联分开处理，显式卸载的内置插件不再自动装回 (#3774, #3779)
5. 插件页面布局与导航入口分离，提供独立 Agent 设置侧栏；旧插件需要显式声明 navigation 和图标才能保留导航入口；修复异步页头将侧栏按钮挤到右侧的问题，兼顾窄屏与键盘顺序 (#3781, #3794)
6. 建立插件 SDK/API v1，提供实时单聊、BOT、授权桌面浏览器 CDP 和宿主模型选择器；明确权限、上下文与生命周期，严格校验 JSON 和 Agent 回传并补全字段文档；插件需按 v1 补齐权限和数据契约 (#3782, #3783, #3786)
7. 插件可声明独立 MCP 服务名，保留共享服务默认行为与各服务开关；重命名、回滚和卸载后清理旧定义，等待 Hermes 前后台任务空闲再刷新连接与工具快照，保留会话历史 (#3772)
8. 恢复已完成、停止或失败协作中的任务计划和返回卡片，顶部关联任务入口支持访问原始任务；按真实会话与执行身份恢复内容，并在权限撤销时清理失效展示 (#3768)
9. Web 登录和桌面主窗口默认打开 BOT 页面，保留显式跳转与会话恢复；个人助理选择执行 Agent 模型时自动继承明确协议，重选同模型保留有效覆盖，未知或冲突协议仍需确认 (#3773, #3798)
10. 修复自定义供应商通过 Profile 的 key_env 保存密钥时，新对话误判未配置并禁止创建的问题；前端只接收凭据已配置标记，密钥继续留在服务端 (#3787)
11. 附件上传或模型准备期间点击停止会取消本次尚未提交的发送，防止异步晚返回继续启动运行；正常发送与已提交运行沿用原有流程，不新增发送宽限期 (#3789)
12. 切换或移除历史页的显式 Profile 范围后重新加载记录，普通选择跟随当前 Profile；修复设置快照晚于 Socket 恢复时隐藏消息页误判为空的问题；历史深链接的另一项路由优先级修复仍需单独处理 (#3792, #3781)
13. 语音配置维护仅同步发生变更的 STT 或 TTS 类型；删除未启用的供应商或密钥不改写 Profile，保留另一语音类型、其他 Profile 和用户自定义命令 (#3788)
14. 改善桌面对 Hermes 用户命令包装链及 PM 启动器的识别，版本探测从安装源码根目录读取规范身份；独立服务端对部分未加引号或多层包装启动器的发现仍需后续修复 (#3790)
15. 为已完成响应的 Agent Bridge socket 保留错误监听至关闭，局部处理迟到的连接重置；工作流恢复提示说明进程退出或重启及人工节点重跑，保留已完成节点，不自动重放活动节点 (#3793)
16. 主题全局或区域模糊显式设为 0 时真正关闭对应 backdrop filter，保留壁纸、区域透明度、正值覆盖和重置行为；不承诺特定设备的 GPU 或帧率改善幅度 (#3791)
17. 双十一活动结束后恢复中转站常规入口与页面样式，移除活动角标、配色、水印及专用文案，保留用量查询、刷新和现有插件导航 (#3771)
18. E2E 改为四个独立 Chromium 分片并汇总结果与报告，任一分片失败或报告缺失均失败；汇总下载失败时提供只读 CLI 回退，继续检查报告完整性 (#3780, #3782)

涉及 PR：#3768, #3763, #3771, #3772, #3773, #3777, #3774, #3779, #3780, #3781, #3782, #3783, #3786, #3788, #3790, #3791, #3793, #3787, #3789, #3792, #

---

### [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) `📝 提交` `882e404`

发布时间：2026-11-13（2 小时前）｜ [查看提交](https://github.com/Aethersailor/Custom_OpenClash_Rules/commit/882e404049f0cfce5d2438efb8943527f9284caf)

*（原文，翻译暂不可用）*

chore(rules): auto generate derived rule files

---

### [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) `🧪 测试版` `draft`

发布时间：2026-11-13（14 分钟前）｜ [查看 Release](https://github.com/hiddify/hiddify-app/releases/tag/draft)

*（原文，翻译暂不可用）*

**Download based on your OS:**

**بر اساس سیستم عامل خود دانلود کنید:**

## Downloads

OS
Download
Downloads
VirusTotal

Windows

Android

Linux & macOS
auto installer

```
bash <(curl -fsSL https://github.com/hiddify/hiddify-app/releases/download/draft/install.sh)
```

macOS (v10.15+)

iOS

-

Linux x64

Linux ARM64

**List of all changes:** ChangeLog

---

### [hoothin/UserScripts](https://github.com/hoothin/UserScripts) `📝 提交` `e12c919`

发布时间：2026-11-13（1 小时前）｜ [查看提交](https://github.com/hoothin/UserScripts/commit/e12c9192996c81451c88a85d47950e38104f9b1d)

*（原文，翻译暂不可用）*

Update version of Pagetual rules to 115

---

### [adysec/tracker](https://github.com/adysec/tracker) `📝 提交` `76f7a3e`

发布时间：2026-11-13（4 小时前）｜ [查看提交](https://github.com/adysec/tracker/commit/76f7a3ef6b60432f1f2e2f2d8310d3a41705ed7d)

*（原文，翻译暂不可用）*

20261113

---

### [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) `✅ 正式版` `v2026.11.13-8643.e27818a`

发布时间：2026-11-13（4 小时前）｜ [查看 Release](https://github.com/DIYgod/RSSHub/releases/tag/v2026.11.13-8643.e27818a)

*（原文，翻译暂不可用）*

Source commit: e27818a57d49fde604131330a9e92dedb863baa9

---

### [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) `📝 提交` `7445270`

发布时间：2026-11-13（1 小时前）｜ [查看提交](https://github.com/xiaoyaDev/xiaoya-alist/commit/7445270c198c0c51dec78ee3264484aa65ee1d42)

*（原文，翻译暂不可用）*

Update emby_config_editor.sh

---

## 📋 全部项目（按最近更新排序）

| 项目 | 最新版本 | 类型 | 更新时间 | 距今 |
|---|---|---|---|---|
| [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app) | `draft` | 测试版 | 2026-11-13 | 14 分钟前 |
| [L0NE-6/WorkBuddy-Daily](https://github.com/L0NE-6/WorkBuddy-Daily) | `v51` | 正式版 | 2026-11-13 | 46 分钟前 |
| [hoothin/UserScripts](https://github.com/hoothin/UserScripts) | — | 提交 | 2026-11-13 | 1 小时前 |
| [xiaoyaDev/xiaoya-alist](https://github.com/xiaoyaDev/xiaoya-alist) | — | 提交 | 2026-11-13 | 1 小时前 |
| [Inginnng/EditHere](https://github.com/Inginnng/EditHere) | `v0.13.0` | 正式版 | 2026-11-13 | 2 小时前 |
| [Aethersailor/Custom_OpenClash_Rules](https://github.com/Aethersailor/Custom_OpenClash_Rules) | — | 提交 | 2026-11-13 | 2 小时前 |
| [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | `v0.8.22` | 正式版 | 2026-11-13 | 2 小时前 |
| [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | `mineru-4.2.2-released` | 正式版 | 2026-11-13 | 2 小时前 |
| [1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer) | — | 提交 | 2026-11-13 | 3 小时前 |
| [Monica-Pass/Monica](https://github.com/Monica-Pass/Monica) | `V1.0.327` | 正式版 | 2026-11-13 | 4 小时前 |
| [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub) | `v2026.11.13-8643.e27818a` | 正式版 | 2026-11-13 | 4 小时前 |
| [adysec/tracker](https://github.com/adysec/tracker) | — | 提交 | 2026-11-13 | 4 小时前 |
| [Kindness-Kismet/AstraGram-Desktop](https://github.com/Kindness-Kismet/AstraGram-Desktop) | `v7.4.3` | 正式版 | 2026-11-13 | 6 小时前 |
| [comewhy/com.comewhy.gtext](https://github.com/comewhy/com.comewhy.gtext) | `17-1.17` | 正式版 | 2026-11-13 | 6 小时前 |
| [exteraless/exteraless](https://github.com/exteraless/exteraless) | `ci-31a35e4` | 测试版 | 2026-11-13 | 8 小时前 |
| [Lingyan000/fluxdo](https://github.com/Lingyan000/fluxdo) | `v0.2.30` | 正式版 | 2026-11-13 | 8 小时前 |
| [gkd-kit/gkd](https://github.com/gkd-kit/gkd) | `v1.13.2` | 正式版 | 2026-11-13 | 9 小时前 |
| [microsoft/PowerToys](https://github.com/microsoft/PowerToys) | `v0.103.3151` | 测试版 | 2026-11-13 | 10 小时前 |
| [z-mio/ParseHub](https://github.com/z-mio/ParseHub) | `v2.4.2` | 正式版 | 2026-11-13 | 10 小时前 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `skill-v4.9.0` | 正式版 | 2026-11-13 | 10 小时前 |
| [yijixiuxin/chanlun-pro](https://github.com/yijixiuxin/chanlun-pro) | — | 提交 | 2026-11-13 | 11 小时前 |
| [fw876/helloworld](https://github.com/fw876/helloworld) | `v198.4` | 正式版 | 2026-11-13 | 13 小时前 |
| [jiji262/douyin-downloader](https://github.com/jiji262/douyin-downloader) | `desktop-v0.13.0` | 正式版 | 2026-11-13 | 13 小时前 |
| [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) | `latest` | 正式版 | 2026-11-13 | 14 小时前 |
| [jhihhe/Doula-Douyin-LSPosed](https://github.com/jhihhe/Doula-Douyin-LSPosed) | — | 提交 | 2026-11-13 | 16 小时前 |
| [XIU2/TrackersListCollection](https://github.com/XIU2/TrackersListCollection) | — | 提交 | 2026-11-13 | 16 小时前 |
| [MeiloX/MeiloX](https://github.com/MeiloX/MeiloX) | `prerelease` | 测试版 | 2026-11-12 | 17 小时前 |
| [ngosang/trackerslist](https://github.com/ngosang/trackerslist) | — | 提交 | 2026-11-12 | 17 小时前 |
| [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules) | `202611122234` | 正式版 | 2026-11-12 | 18 小时前 |
| [bilibili/Index-Translate](https://github.com/bilibili/Index-Translate) | — | 提交 | 2026-11-12 | 21 小时前 |
| [Ajaxc/WeChatList](https://github.com/Ajaxc/WeChatList) | `3.0.1` | 正式版 | 2026-11-12 | 22 小时前 |
| [1zumiii/AppOpsNext](https://github.com/1zumiii/AppOpsNext) | `v1.6.7-beta2` | 测试版 | 2026-11-12 | 1 天前 |
| [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) | `v0.4.18` | 正式版 | 2026-11-12 | 1 天前 |
| [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) | — | 提交 | 2026-11-12 | 1 天前 |
| [elie222/rakazo](https://github.com/elie222/rakazo) | `v0.11.0` | 正式版 | 2026-11-12 | 1 天前 |
| [Cyrene963/hermes-patches](https://github.com/Cyrene963/hermes-patches) | — | 提交 | 2026-11-12 | 1 天前 |
| [shufflewzc/faker3](https://github.com/shufflewzc/faker3) | — | 提交 | 2026-11-12 | 1 天前 |
| [UniClipboard/UniClipboard](https://github.com/UniClipboard/UniClipboard) | `v1.6.2` | 正式版 | 2026-11-12 | 1 天前 |
| [AIsouler/MyClash](https://github.com/AIsouler/MyClash) | — | 提交 | 2026-11-12 | 1 天前 |
| [morluto/rea](https://github.com/morluto/rea) | `rea-agents-6.9.0` | 正式版 | 2026-11-12 | 1 天前 |
| [Xposed-Modules-Repo/com.tianqianguai.xtq](https://github.com/Xposed-Modules-Repo/com.tianqianguai.xtq) | `76-12.42.0-prod.01` | 正式版 | 2026-11-12 | 1 天前 |
| [Lotuszn/piggyhand-fish](https://github.com/Lotuszn/piggyhand-fish) | `v1.5.5` | 正式版 | 2026-11-12 | 1 天前 |
| [JushiZen/Nimbus.Player](https://github.com/JushiZen/Nimbus.Player) | — | 提交 | 2026-11-12 | 1 天前 |
| [etherfunlab/eros-engine](https://github.com/etherfunlab/eros-engine) | `v2.6.6` | 正式版 | 2026-11-12 | 1 天前 |
| [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) | `v1.19.8` | 正式版 | 2026-11-12 | 1 天前 |
| [j4Uq/TVBoxOSC](https://github.com/j4Uq/TVBoxOSC) | `20261111-1518` | 正式版 | 2026-11-12 | 1 天前 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | `v0.6.1` | 正式版 | 2026-11-12 | 1 天前 |
| [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) | — | 提交 | 2026-11-11 | 1 天前 |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | `autogpt-platform-beta-v0.11.2` | 测试版 | 2026-11-11 | 2 天前 |
| [hicccc77/WeFlow](https://github.com/hicccc77/WeFlow) | `250` | 正式版 | 2026-11-11 | 2 天前 |
| [DUNHKpcc/Claude-Guardian](https://github.com/DUNHKpcc/Claude-Guardian) | — | 提交 | 2026-11-11 | 2 天前 |
| [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian) | — | 提交 | 2026-11-11 | 2 天前 |
| [leemysw/yovoice](https://github.com/leemysw/yovoice) | `v0.7.0` | 正式版 | 2026-11-11 | 2 天前 |
| [yigenhuobah/quietbox](https://github.com/yigenhuobah/quietbox) | `v0.9.9` | 正式版 | 2026-11-11 | 2 天前 |
| [xgit01/sgkrank](https://github.com/xgit01/sgkrank) | — | 提交 | 2026-11-11 | 2 天前 |
| [mason173/aira-browser](https://github.com/mason173/aira-browser) | `v3.9.7` | 正式版 | 2026-11-11 | 2 天前 |
| [black-ant/Ant-Browser](https://github.com/black-ant/Ant-Browser) | `v1.9.3` | 正式版 | 2026-11-11 | 2 天前 |
| [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) | `v1.19.34` | 正式版 | 2026-11-11 | 2 天前 |
| [t59688/newsnook](https://github.com/t59688/newsnook) | `v1.9.3-beta.4` | 测试版 | 2026-11-11 | 2 天前 |
| [x554960766/wechat-mp-tools](https://github.com/x554960766/wechat-mp-tools) | `v2.3.7` | 正式版 | 2026-11-11 | 2 天前 |
| [Openwrt-Passwall/openwrt-passwall](https://github.com/Openwrt-Passwall/openwrt-passwall) | `26.11.11-1` | 正式版 | 2026-11-10 | 3 天前 |
| [HmnDev-Tech/shevery](https://github.com/HmnDev-Tech/shevery) | `14.6.4` | 正式版 | 2026-11-10 | 3 天前 |
| [ArvinLovegood/go-stock](https://github.com/ArvinLovegood/go-stock) | `v2026.11.10.1-release` | 正式版 | 2026-11-10 | 3 天前 |
| [crimera/piko](https://github.com/crimera/piko) | `v3.11.1` | 正式版 | 2026-11-10 | 3 天前 |
| [pgntgz/ClipBait](https://github.com/pgntgz/ClipBait) | `6-1.1.4` | 正式版 | 2026-11-10 | 3 天前 |
| [Hannah2227/douyin-favorite-MyLike](https://github.com/Hannah2227/douyin-favorite-MyLike) | `v2.0.6` | 正式版 | 2026-11-10 | 3 天前 |
| [johamwon/wechrss](https://github.com/johamwon/wechrss) | — | 提交 | 2026-11-10 | 3 天前 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | — | 提交 | 2026-11-10 | 3 天前 |
| [paipiange/nvzhuang](https://github.com/paipiange/nvzhuang) | `v1.0.0` | 正式版 | 2026-11-10 | 3 天前 |
| [Xposed-Modules-Repo/love.nairain.hook](https://github.com/Xposed-Modules-Repo/love.nairain.hook) | `120-1.2.0` | 正式版 | 2026-11-10 | 3 天前 |
| [coolpace/V2EX_Polish](https://github.com/coolpace/V2EX_Polish) | `v2.5.10` | 正式版 | 2026-11-10 | 3 天前 |
| [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS) | `backup-2026-11-09_22-34` | 正式版 | 2026-11-09 | 3 天前 |
| [T8RIN/ImageToolbox](https://github.com/T8RIN/ImageToolbox) | `4.3.0-beta06` | 测试版 | 2026-11-09 | 3 天前 |
| [z-mio/parse_hub_bot](https://github.com/z-mio/parse_hub_bot) | `v2.2.8` | 正式版 | 2026-11-09 | 4 天前 |
| [zhongjitianqianguai/ScopeView-releases](https://github.com/zhongjitianqianguai/ScopeView-releases) | `24-0.3` | 正式版 | 2026-11-09 | 4 天前 |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | `v26.11.9` | 正式版 | 2026-11-09 | 4 天前 |
| [huiyadanli/RevokeMsgPatcher](https://github.com/huiyadanli/RevokeMsgPatcher) | `2.2` | 正式版 | 2026-11-08 | 4 天前 |
| [LibChecker/LibChecker](https://github.com/LibChecker/LibChecker) | `2.5.5.1` | 正式版 | 2026-11-08 | 5 天前 |
| [Jasonzhu1207/ZenConverter](https://github.com/Jasonzhu1207/ZenConverter) | `v0.2.5` | 正式版 | 2026-11-08 | 5 天前 |
| [crimera/piko-newx](https://github.com/crimera/piko-newx) | `v3.75.0` | 正式版 | 2026-11-08 | 5 天前 |
| [ShareX/ShareX](https://github.com/ShareX/ShareX) | `v22.4.0` | 正式版 | 2026-11-08 | 5 天前 |
| [StevenBlack/hosts](https://github.com/StevenBlack/hosts) | `3.16.129` | 正式版 | 2026-11-08 | 5 天前 |
| [felinics/Memoh](https://github.com/felinics/Memoh) | `v1.0.2` | 正式版 | 2026-11-08 | 5 天前 |
| [HuangZhuoRui/LocationSpoofer](https://github.com/HuangZhuoRui/LocationSpoofer) | `v3.1.6` | 正式版 | 2026-11-07 | 5 天前 |
| [linesoft2/TaskMonitor](https://github.com/linesoft2/TaskMonitor) | `v2026.11.7.1` | 正式版 | 2026-11-07 | 6 天前 |
| [dongyubin/IPTV](https://github.com/dongyubin/IPTV) | — | 提交 | 2026-11-07 | 6 天前 |
| [yt1988/who-are-you](https://github.com/yt1988/who-are-you) | `server-1cabc80` | 正式版 | 2026-11-07 | 6 天前 |
| [xykt/IPQuality](https://github.com/xykt/IPQuality) | — | 提交 | 2026-11-07 | 6 天前 |
| [rootSunc/CNEquity](https://github.com/rootSunc/CNEquity) | `v0.23.0` | 正式版 | 2026-11-06 | 6 天前 |
| [sunilxsk/lockperm](https://github.com/sunilxsk/lockperm) | `540-5.4.0` | 正式版 | 2026-11-06 | 7 天前 |
| [arnold117/iOS-NOIR](https://github.com/arnold117/iOS-NOIR) | — | 提交 | 2026-11-06 | 7 天前 |
| [tingaicompass/AI-Compass](https://github.com/tingaicompass/AI-Compass) | — | 提交 | 2026-11-06 | 7 天前 |
| [laike9m/TheySay](https://github.com/laike9m/TheySay) | `v1.0.3` | 正式版 | 2026-11-06 | 7 天前 |
| [dukangalex/HiClash](https://github.com/dukangalex/HiClash) | — | 提交 | 2026-11-05 | 8 天前 |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | `v1.15.1` | 正式版 | 2026-11-04 | 9 天前 |
| [chen08209/FlClash](https://github.com/chen08209/FlClash) | `v0.9.3` | 正式版 | 2026-11-04 | 9 天前 |
| [reeden-org/reeden-app](https://github.com/reeden-org/reeden-app) | `v2.0.0-beta` | 测试版 | 2026-11-03 | 10 天前 |
| [xykt/NetQuality](https://github.com/xykt/NetQuality) | — | 提交 | 2026-11-03 | 10 天前 |
| [flaresocialapp/Flare](https://github.com/flaresocialapp/Flare) | `1.8.0` | 正式版 | 2026-11-03 | 10 天前 |
| [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) | `v1.4.4` | 正式版 | 2026-11-03 | 10 天前 |
| [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) | `v2.5.10` | 正式版 | 2026-11-03 | 10 天前 |
| [yagay/ListCleaner](https://github.com/yagay/ListCleaner) | `v1.6.47` | 正式版 | 2026-11-03 | 10 天前 |
| [xigua222/photoo](https://github.com/xigua222/photoo) | `v4.1` | 正式版 | 2026-11-03 | 10 天前 |
| [KaringX/clashmi](https://github.com/KaringX/clashmi) | `v1.0.32.1803` | 正式版 | 2026-11-03 | 10 天前 |
| [LifeArchiveProject/WeChatDataAnalysis](https://github.com/LifeArchiveProject/WeChatDataAnalysis) | `v2.10.1` | 正式版 | 2026-11-02 | 11 天前 |
| [ZGMFX01A/OrigRead](https://github.com/ZGMFX01A/OrigRead) | `v1.8.0` | 正式版 | 2026-11-02 | 11 天前 |
| [DIYgod/RSSHub-Radar](https://github.com/DIYgod/RSSHub-Radar) | `v2.3.0` | 正式版 | 2026-11-01 | 11 天前 |
| [7723mod/NPatch](https://github.com/7723mod/NPatch) | `v1.1.0` | 正式版 | 2026-11-01 | 12 天前 |
| [Teamper/JHS](https://github.com/Teamper/JHS) | `v7.0.0-rc.1` | 测试版 | 2026-11-01 | 12 天前 |
| [nerkeler/exam2pdf](https://github.com/nerkeler/exam2pdf) | `v0.1.6-preview.1` | 测试版 | 2026-11-01 | 12 天前 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | `v1.6.1` | 正式版 | 2026-11-01 | 12 天前 |
| [GravityPoet/ChordVox](https://github.com/GravityPoet/ChordVox) | `v1.5.146` | 正式版 | 2026-10-31 | 12 天前 |
| [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot) | `v4.29.4` | 正式版 | 2026-10-31 | 13 天前 |
| [tradingeconomics/tradingeconomics](https://github.com/tradingeconomics/tradingeconomics) | — | 提交 | 2026-10-30 | 14 天前 |
| [Niklaus88/Clash-Config](https://github.com/Niklaus88/Clash-Config) | — | 提交 | 2026-10-29 | 14 天前 |
| [uxgnod/yaf](https://github.com/uxgnod/yaf) | `v0.4.0` | 正式版 | 2026-10-27 | 17 天前 |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | `v0.7.1` | 正式版 | 2026-10-27 | 17 天前 |
| [sunisup666/TikTools](https://github.com/sunisup666/TikTools) | `6-0.4.1` | 正式版 | 2026-10-26 | 18 天前 |
| [fankes/TSBattery](https://github.com/fankes/TSBattery) | `5.0.1` | 正式版 | 2026-10-26 | 18 天前 |
| [ZCShou/GoGoGo](https://github.com/ZCShou/GoGoGo) | `v2.5.2` | 正式版 | 2026-10-25 | 19 天前 |
| [komi-store/komi-store](https://github.com/komi-store/komi-store) | `v1.9.4` | 正式版 | 2026-10-24 | 20 天前 |
| [SagerNet/sing-box](https://github.com/SagerNet/sing-box) | `v1.15.0-alpha.13` | 测试版 | 2026-10-24 | 20 天前 |
| [joeytoday/obsidian-canvas-enhance](https://github.com/joeytoday/obsidian-canvas-enhance) | `1.0.11` | 正式版 | 2026-10-22 | 22 天前 |
| [kenischu/ReSource](https://github.com/kenischu/ReSource) | `3.0.8` | 正式版 | 2026-10-18 | 26 天前 |
| [waditu/czsc](https://github.com/waditu/czsc) | `v1.0.2` | 正式版 | 2026-10-16 | 28 天前 |
| [jiangrui1994/CloudSaver](https://github.com/jiangrui1994/CloudSaver) | — | 提交 | 2026-10-15 | 29 天前 |
| [daimiaopeng/coolapk-desktop](https://github.com/daimiaopeng/coolapk-desktop) | `v1.35.0` | 正式版 | 2026-10-15 | 29 天前 |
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