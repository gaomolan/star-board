import { readFileSync } from 'node:fs';

const reviewedRaw = JSON.parse(readFileSync(new URL('./project-categories.json', import.meta.url), 'utf8'));
// 归一化为小写键，避免大小写变化导致命中失败。
const reviewed = Object.fromEntries(
  Object.entries(reviewedRaw).map(([key, value]) => [key.toLowerCase(), value])
);

function isRuleSet(full, desc) {
  const name = String(full || '').toLowerCase().split('/')[1] || '';
  if (/(^|[-_ ])rules?([-_ ]|$)/.test(name)) return true;
  if (/规则集|rule.?set/i.test(desc || '')) return true;
  return false;
}

// 项目分类：每个仓库一个主分类，辅助标签独立保存。
const CAT_LABELS = {
  ai: 'AI', network: '网络', proxy: '代理', system: '系统', dev: '开发', efficiency: '效率',
  knowledge: '笔记', reading: '阅读', media: '媒体', social: '社交', finance: '金融',
  rules: '规则', data: '数据', security: '安全', learning: '学习', other: '其他',
};
const CAT_ORDER = [
  'ai', 'network', 'proxy', 'system', 'dev', 'efficiency', 'knowledge', 'reading',
  'media', 'social', 'finance', 'rules', 'data', 'security', 'learning', 'other',
];
const CAT_DEFAULT = ['ai', 'network', 'proxy', 'system', 'efficiency', 'social', 'finance'];
const CAT_TAG_LABELS = {
  android: 'Android', rss: 'RSS', mcp: 'MCP', browser: '浏览器', extension: '扩展',
  proxy: '代理协议', telegram: 'Telegram', wechat: '微信', ios: 'iOS', windows: 'Windows',
  linux: 'Linux', cli: 'CLI', web: 'Web', dataset: '数据集', ebook: '电子书', adblock: '广告过滤',
};

function classifyProject(full, desc, lang, topics = [], aliases = []) {
  const name = String(full || '').toLowerCase();
  const topicText = (Array.isArray(topics) ? topics.join(' ') : '').toLowerCase();
  const text = `${name} ${String(desc || '')} ${topicText}`.toLowerCase();

  const tags = [];
  const addTag = (tag) => { if (tag && !tags.includes(tag)) tags.push(tag); };
  if (/android|kotlin/.test(topicText) || lang === 'Kotlin' || /android/.test(text)) addTag('android');
  if (/rss/.test(text)) addTag('rss');
  if (/\bmcp\b/.test(text)) addTag('mcp');
  if (/browser/.test(text)) addTag('browser');
  if (/extension|userscript/.test(text)) addTag('extension');
  if (/telegram|nagram/.test(text)) addTag('telegram');
  if (/wechat|微信/.test(text)) addTag('wechat');
  if (/ios|iphone|ipad/.test(topicText)) addTag('ios');
  if (/windows/.test(topicText)) addTag('windows');
  if (/linux/.test(topicText)) addTag('linux');
  if (/\bcli\b/.test(topicText)) addTag('cli');
  if (/\bweb\b/.test(topicText)) addTag('web');
  if (/dataset|数据集/.test(text)) addTag('dataset');
  if (/ebook|e-book|电子书/.test(text)) addTag('ebook');
  if (/adblock|广告过滤|广告规则/.test(text)) addTag('adblock');
  if (/mihomo|clash|sing.?box|shadowsocks|v2ray|xray|hysteria|passwall|edgetunnel/.test(text)) addTag('proxy');

  // 人工审核过的单源映射优先；改名项目可依次通过曾用名继承人工分类。
  let reviewedHit = Object.hasOwn(reviewed, name) ? reviewed[name] : null;
  if (!reviewedHit && Array.isArray(aliases)) {
    for (const alias of aliases) {
      const key = String(alias || '').toLowerCase();
      if (key && Object.hasOwn(reviewed, key)) {
        reviewedHit = reviewed[key];
        break;
      }
    }
  }
  if (reviewedHit) {
    const [primary, secondary] = reviewedHit;
    return { primary, secondary, tags, confidence: 'reviewed' };
  }

  let primary;
  // 字幕类即使含 LLM 翻译也不应落入裸 AI 规则
  if (/subtitle|同传字幕|悬浮字幕/.test(text)) primary = 'media';
  // 现代 AI 生态与接口网关优先于媒体/效率/系统/语言兜底
  else if (/2api|openai[- ]?compat|openai\s*兼容|api\s*网关|逆向封装为\s*openai/.test(text)) primary = 'ai';
  else if (/antigravity|codebuddy|workbuddy|windsurf|kiro|cursor|copilot|codex|claude\s*code|ai\s*ide|glm\s*coding|kimi\s*code/.test(text)) primary = 'ai';
  else if (/jailbreak|deepseek.*uncensored/.test(text)) primary = 'ai';
  else if (/model fingerprint|模型指纹/.test(text)) primary = 'ai';
  else if (isRuleSet(full, desc) || /(^|[-_ ])(rules?|rule-set|anti-ad|adguard|adblock)([-_ ]|$)|规则集|广告过滤/.test(text)) primary = 'rules';
  else if (/password manager|two.factor|\b2fa\b|security audit|vulnerability|privacy (?:check|audit|leak|test)|指纹检测.*隐私|隐私检测|漏洞|安全审计|密码管理/.test(text) && !/proxy|mihomo|clash/.test(text)) primary = 'security';
  else if (/\b(?:quant|quantitative|trading|trade|stock|finance|financial|tushare|chanlun)\b|缠论|量化|证券|金融|股票|回测|market data/.test(text)) primary = 'finance';
  else if (/crawler|spider|scraper|爬虫|采集|数据抓取|数据解析|data ingestion|data pipeline|数据集|数据接口|微信公众号文章|公众号.*下载/.test(text)) primary = 'data';
  else if (/ebook|e-book|reader|reading|novel|book source|\brss\b.*(?:资讯|新闻|阅读|app)|(?:资讯|新闻).*\brss\b|rss.*订阅|rss.*源|rss-recom|rsshub|电子书|阅读器|书源|小说阅读/.test(text)) primary = 'reading';
  else if (/obsidian|notebook|bookmark|knowledge management|note-taking|notes app|markdown\s*editor|wysiwyg.*markdown|markdown\s*编辑器|note\s*tool|ai\s*note|书签|知识管理|笔记|知识库/.test(text)) primary = 'knowledge';
  else if (/automation|workflow|sign-?in|scheduled|clipboard|productivity|startpage|homepage|application dashboard|launcher|task manager|stardock\s*fences|desktop\s*fences|桌面围栏|桌面整理|自动化|工作流|自动签到|签到助手|定时任务|剪贴板|效率工具|导航页/.test(text) && !/\b(?:mcp|llm|gpt|ai agents?)\b/.test(text)) primary = 'efficiency';
  else if (/\b(?:gpt|llm|ollama|diffusion|whisper|gemini|deepseek|agent|agents|claude|codex|mcp|artificial intelligence|machine learning|large language model)\b|人工智能|大模型|智能体|模型推理|提示词|\bai\b.*(?:无人值守|助手|增强)/.test(text)) primary = 'ai';
  else if (/video|music|player|m3u8|douyin|iptv|tvbox|live stream|media server|nas-tools|bilibili|\bb\s*站|视频|音乐|播放器|直播|影视|媒体库/.test(text)) primary = 'media';
  else if (/telegram|wechat|weixin|v2ex|forum|community|social|聊天|社交|论坛|社区客户端|微信|电报/.test(text)) primary = 'social';
  else if (/\b(?:tutorial|guide|awesome|book|course|learning)\b|指南|教程|学习资源|精选列表|入门/.test(text)) primary = 'learning';
  else if (/mihomo|clash|sing.?box|shadowsocks|v2ray|xray|hysteria|edgetunnel/.test(text)) primary = 'proxy';
  else if (/openwrt|immortalwrt|\becmp\b|tcp\s*source\s*port/.test(text) && !/mihomo|clash|sing.?box|shadowsocks|v2ray|xray|hysteria|passwall|edgetunnel|proxy/.test(text)) primary = 'network';
  else if (/proxy|vpn|passwall|network|dns|tunnel|代理|网络工具|域名解析/.test(text)) primary = 'network';
  else if (/android system|system enhancement|permission|appops|shizuku|dhizuku|xposed|lsposed|lspatch|npatch|magisk|kernelsu|zygisk|thanox|patcher|location spoof|系统管理|权限管理|系统增强|定位模拟/.test(text)) primary = 'system';
  else if (/framework|library|sdk|api client|developer tool|debugger|compiler|programming language|开发框架|开发库|调试工具|开发工具/.test(text)) primary = 'dev';
  else if (/browser|浏览器/.test(text)) primary = 'efficiency';
  else if (/android|system|permission|device management|设备管理|系统工具/.test(text)) primary = 'system';
  // 编程语言兜底放在所有业务领域规则之后，避免效率/AI/书签类项目被误吞进 dev
  else if (/^(JavaScript|TypeScript|Rust|Go|C#|C\+\+)$/.test(lang || '')) primary = 'dev';
  else primary = 'other';

  const secondary = inferSecondary(primary, text, topicText, tags);
  return { primary, secondary, tags, confidence: primary === 'other' ? 'review' : 'rule' };
}

// 与 project-categories.json 严格共用同一套归并后的二级词表
function inferSecondary(primary, text, topicText, tags) {
  switch (primary) {
    case 'ai':
      if (/2api|openai[- ]?compat|openai\s*兼容|api\s*网关|逆向封装为\s*openai/.test(text)) return '接口网关';
      if (/antigravity|codebuddy|workbuddy|windsurf|kiro|cursor|copilot|codex|claude\s*code|ai\s*ide|glm\s*coding|kimi\s*code|\b(?:coding|ide|programming)\b|编程/.test(text)) return '编程';
      if (/jailbreak|deepseek.*uncensored|\b(?:prompt|prompts)\b|提示词|写作/.test(text)) return '提示词';
      if (/model fingerprint|模型指纹|\b(?:ollama|vllm|llama|inference|diffusion|whisper|tts|asr|model)\b|模型/.test(text)) return '模型';
      if (/\b(?:agent|agents|workflow|orchestrat|autonomous)\b|智能体|无人值守/.test(text)) return '智能体';
      if (/\b(?:mcp|plugin|extension|skill)\b|插件|技能/.test(text)) return '插件';
      if (/\b(?:chat|webui|chatbot|assistant)\b|对话|聊天/.test(text)) return '对话';
      return undefined;
    case 'efficiency':
      if (/sign-?in|check-?in|签到/.test(text)) return '签到';
      if (/workflow|automation|scheduled|定时任务|工作流|自动化/.test(text)) return '自动操作';
      if (/browser|浏览器|cookie|localstorage/.test(text)) return '浏览器';
      if (/sync|backup|cloud|同步|网盘|文件转换|convert/.test(text)) return '文件与网盘';
      if (/stardock\s*fences|desktop\s*fences|桌面围栏|桌面整理|clipboard|剪贴板|launcher|search|搜索|启动器|screenshot|截图录屏|voice input|语音输入/.test(text)) return '桌面与搜索';
      if (/startpage|homepage|application dashboard|导航页|仪表盘/.test(text)) return '导航面板';
      if (/gym|fitness|app\s*store|健身|应用商店/.test(text)) return '生活与应用';
      return undefined;
    case 'knowledge':
      if (/bookmark|书签/.test(text)) return '书签';
      if (/markdown\s*editor|wysiwyg.*markdown|markdown\s*编辑器|whiteboard|canvas|白板|obsidian|wiki|knowledge\s*base|知识库|文档|笔记导出/.test(text)) return '文档与知识库';
      if (/note|memo|diary|笔记|日记|随手记/.test(text)) return '随手记与日记';
      return undefined;
    case 'data':
      if (/wechat.*backup|聊天记录|微信备份|聊天分析/.test(text)) return '微信备份与分析';
      if (/公众号|文章.*下载|wechat.*article|article|媒体采集|社群采集|动态备份|采集/.test(text)) return '文章与媒体采集';
      if (/parse|解析|extract/.test(text)) return '链接解析';
      if (/crawler|spider|scraper|爬虫|网页采集|资讯采集/.test(text)) return '网页与资讯采集';
      if (/文档转换|pdf|markdown/.test(text)) return '文档转换';
      return undefined;
    case 'reading':
      if (/\brss\b.*(?:资讯|新闻|阅读|app)|(?:资讯|新闻).*\brss\b/.test(text)) return 'RSS 阅读';
      if (/rss.*(?:源|订阅|recom|feed)|rsshub/.test(text)) return 'RSS 源';
      if (/rss/.test(text)) return 'RSS 阅读';
      if (/ebook|e-book|epub|kindle|legado|电子书|小说/.test(text)) return '电子书';
      return undefined;
    case 'proxy':
      if (/panel|dashboard|面板/.test(text)) return '面板';
      if (/openwrt|passwall|helloworld|路由/.test(text)) return '路由插件';
      if (/\bvpn\b/.test(text) && !/\b(?:client|gui|desktop|客户端)\b/.test(text)) return 'VPN 工具';
      if (/\b(?:core|kernel|mihomo|sing-?box|xray|hysteria)\b|内核/.test(text) && !/gui|desktop|verge|client|客户端/.test(text)) return '核心';
      if (/gui|desktop|client|verge|flclash|客户端/.test(text)) return '客户端';
      return undefined;
    case 'network':
      if (/openwrt|immortalwrt|\becmp\b|tcp\s*source\s*port|router|firmware|路由/.test(text)) return '路由优化';
      if (/tracker|bt|torrent|magnet/.test(text)) return 'BT 节点';
      if (/unlock|speed|ping|test|检测|测速|ip\s*质量/.test(text)) return '网络检测';
      if (/geoip|ip\s*数据|流量|traffic|dns|monitor/.test(text)) return '流量与 IP';
      return undefined;
    case 'rules':
      if (/adblock|anti-ad|adguard|广告/.test(text)) return '去广告';
      if (/openclash|mihomo|clash|template|配置|模板/.test(text)) return '配置模板';
      if (/geosite|geoip|分流|脚本/.test(text)) return '分流';
      return undefined;
    case 'finance':
      if (/quant|backtest|strategy|量化|回测|缠论/.test(text)) return '量化';
      if (/quote|kline|market data|stock-api|行情|数据接口/.test(text)) return '行情';
      if (/research|analysis|投研|研报|市场研究|分析/.test(text)) return '投研';
      if (/wealth|portfolio|asset|资产|记账/.test(text)) return '资产';
      return undefined;
    case 'media':
      if (/subtitle|同传字幕|悬浮字幕/.test(text)) return '字幕';
      if (/iptv|live|直播源/.test(text)) return '直播源';
      if (/music|audio|spotify|音乐|音频/.test(text)) return '音乐与音频';
      if (/download|下载|录制|短视频|douyin|tiktok/.test(text)) return '视频下载';
      if (/image|photo|图片|照片|修图/.test(text)) return '图片处理';
      if (/bilibili|\bb\s*站|player|video|tvbox|影视|播放器/.test(text)) return '影视播放';
      if (/nas|jellyfin|emby|plex|媒体库/.test(text)) return '媒体库';
      if (/内容聚合|聚合/.test(text)) return '内容聚合';
      return undefined;
    case 'social':
      if (tags.includes('telegram')) return 'Telegram';
      if (/\b(?:twitter|x\.com|newx|piko)\b/.test(text)) return 'X';
      if (/v2ex|论坛|linux\.do/.test(text)) return 'V2EX 与论坛';
      if (/聚合/.test(text)) return '聚合';
      if (tags.includes('wechat') || /微信|qq/.test(text)) return '微信与 QQ';
      if (/tiktok|微博|抖音|酷安/.test(text)) return '其他平台';
      return undefined;
    case 'system':
      if (/spoof|location|gps|定位/.test(text)) return '模拟定位';
      if (/xposed|lsposed|lspatch|npatch|magisk|kernelsu|zygisk|appops|thanox|模块|界面|电池/.test(text)) return '模块与增强';
      if (/shizuku|dhizuku|permission|权限/.test(text)) return '权限';
      if (/file manager|files|文件管理/.test(text)) return '文件管理';
      if (/system|设备控制|进程监控|应用检查|任务栏|菜单|工具/.test(text)) return '系统工具';
      return undefined;
    case 'security':
      if (/password|2fa|totp|vault|密码|剪贴板|隐私/.test(text)) return '隐私与密码';
      if (/audit|scan|vulnerability|审计|漏洞|账号风险|安全资料/.test(text)) return '应用与账号审计';
      return undefined;
    case 'learning':
      if (/\b(?:ai|llm|gpt|agent|prompt)\b|人工智能|大模型|提示词|软件实践/.test(text)) return 'AI 与开发学习';
      if (/awesome|collection|list|精选|导航|索引/.test(text)) return '工具与项目导航';
      if (/理财|生活指南|试卷/.test(text)) return '生活与理财';
      return undefined;
    case 'dev':
      if (/\b(?:ui|component|icon|svg|css|design)\b|界面/.test(text)) return 'UI 工具';
      if (/\bcli\b|terminal|命令行|\b(?:tool|tools|repo|repository|script)\b|工具接入|仓库管理|脚本开发/.test(text) || topicText.includes('cli')) return '命令行与工具';
      if (/应用分析|reverse|binary|apk/.test(text)) return '应用分析';
      return undefined;
    default:
      return undefined;
  }
}

export { isRuleSet, CAT_LABELS, CAT_ORDER, CAT_DEFAULT, CAT_TAG_LABELS, classifyProject };
