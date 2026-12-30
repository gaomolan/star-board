export const MAX_BODY_CHARS = 4000;
export const MAX_ZH_CHARS = 5000;

export function escMdTable(s) {
  return String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').slice(0, 120);
}

export function escHtml(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// release 正文若是 HTML（下载表格/徽章墙）则剥离标签，避免展示乱码与浪费翻译配额
export function stripHtml(s) {
  return String(s || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|table|li|ul|ol|h[1-6]|blockquote|td|th)>/gi, '\n')
    .replace(/<\/?[a-zA-Z][^>\n]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t\xa0]+/g, ' ')
    .replace(/\n[ \t]*/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// 加密货币/NFT 捐款墙：标题含支持开发/捐款/NFT 征集提示，且紧随 >= 2 行可识别币址
const CRYPTO_DONATION_HINT_RE = /collect\s+.*nft|support\s+the\s+development|donat(e|ion)|sponsor/i;
const CRYPTO_ADDR_RE = /\b(?:TRX|USDT|USDC|BTC|ETH|XMR|TON|SOL)\b.*(?:`[A-Za-z0-9_-]{24,}`|\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b|\b0x[a-fA-F0-9]{40}\b|\bT[A-Za-z0-9]{33}\b)/i;
const CRYPTO_WALL_ITEM_RE = /https?:\/\/|`[A-Za-z0-9_-]{24,}`|\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b|\b0x[a-fA-F0-9]{40}\b|\bT[A-Za-z0-9]{33}\b|\bopensea\b|\bnft\b|related\s+links/i;

function stripCryptoDonationWall(s) {
  const lines = String(s || '').replace(/\r\n?/g, '\n').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const head = lines[i].trim();
    if (!CRYPTO_DONATION_HINT_RE.test(head)) continue;
    if (!/^#{1,6}\s/.test(head) && head.length > 140) continue;
    let j = i + 1;
    let addrCount = 0;
    let end = i;
    while (j < lines.length) {
      const t = lines[j].trim();
      if (!t) { j++; continue; }
      if (/^#{1,6}\s/.test(t)) break;
      const isAddr = CRYPTO_ADDR_RE.test(t);
      const isEmptyLink = /^\[\s*\]\([^)\n]+\)$/.test(t);
      const isMdImg = /^(?:\[!\[[^\]\n]*\]\([^)\n]+\)\]\([^)\n]+\)|!\[[^\]\n]*\]\([^)\n]+\))$/.test(t);
      const isListItem = /^[-*•]\s+/.test(t);
      if (isAddr) { addrCount++; end = j; j++; continue; }
      if (isEmptyLink || isMdImg || (isListItem && CRYPTO_WALL_ITEM_RE.test(t))) { end = j; j++; continue; }
      break;
    }
    if (addrCount >= 2) return lines.slice(0, i).concat(lines.slice(end + 1)).join('\n').trim();
  }
  return String(s || '');
}

// 捐赠/赞助 solicitation 段落：含捐赠关键词且带支付链接/账号，非列表项/标题的段落整段删除
export function stripDonation(s) {
  const blocks = String(s).split(/\n\s*\n/);
  const out = blocks.filter((b) => {
    const t = b.trim();
    if (!t) return true;
    if (/^[-*]\s/.test(t) || /^#{1,6}\s/.test(t)) return true;
    const hasKw = /(donat(e|ion)s?|sponsor(ship|ed)?|afdian|爱发电|patreon|ko-fi|opencollective|打赏|捐赠|赞助|众筹)/i.test(t);
    if (!hasKw) return true;
    const hasPay = /(https?:\/\/\S+|账户|账号|account|微信|支付宝|wechat|alipay)/i.test(t);
    return !hasPay;
  });
  return stripCryptoDonationWall(out.join('\n\n').trim());
}

// 下载章节过滤：标题行含下载/download（# 标题或 **加粗**），后续内容 70%+ 为平台名/链接/空行时整段删除
export function stripDownloadSection(s) {
  const lines = String(s).split('\n');
  const out = [];
  const isDlHeader = (l) => {
    const t = l.trim();
    return t.length <= 60 && /(下载|download)/i.test(t) &&
      (/^#{1,6}\s/.test(t) || /^\*{1,2}[^*]+\*{1,2}\s*:?\s*$/.test(t));
  };
  const isNoise = (l) => {
    const t = l.trim();
    return !t ||
      /^(Android|iOS|iPadOS|watchOS|tvOS|Windows|macOS|Linux|HarmonyOS|OpenHarmony|操作系统|OS|下载|Download|x64|x86|x86_64|aarch64|arm64|armv7|armeabi-v7a|apk|exe|msi|dmg|pkg|zip|tar\.gz)$/i.test(t) ||
      /^https?:\/\/\S+$/.test(t) ||
      /^\|/.test(t);
  };
  let i = 0;
  while (i < lines.length) {
    if (isDlHeader(lines[i])) {
      let j = i + 1, noise = 0, total = 0;
      while (j < lines.length && total < 20) {
        const t = lines[j].trim();
        if (!t) { j++; continue; }
        if (/^#{1,6}\s/.test(t)) break;
        if (/^\*{1,2}[^*]+\*{1,2}\s*:/.test(t)) break;
        if (/^[-*]\s+\S/.test(t) && !isNoise(t)) break;
        total++;
        if (isNoise(t)) noise++;
        j++;
      }
      if (total > 0 && noise / total >= 0.7) { i = j; continue; }
    }
    out.push(lines[i]);
    i++;
  }
  return out.join('\n');
}

// 精准清理正文中零散的真实 HTML 标签（避免误伤 `<server>`、`<tool>` 这类技术占位符和行内代码）
export function stripSafeHtmlTags(text) {
  return String(text || '')
    .split(/(```[\s\S]*?```|`[^`\n]+`)/g)
    .map((part, idx) => {
      if (idx % 2 === 1) return part; // 保护代码块与行内代码
      return part
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<img\b[^>]*>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<hr\s*\/?>/gi, '\n')
        .replace(/<\/?(?:picture|source|sub|sup|details|summary|div|p|span|a|b|strong|i|em|u|s|del|kbd|small|center|font|table|thead|tbody|tr|td|th|ul|ol|li|h[1-6]|blockquote)\b[^>]*>/gi, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'");
    })
    .join('');
}

const countHan = (s) => (String(s || '').match(/\p{Script=Han}/gu) || []).length;
const countEn = (s) => (String(s || '').match(/[A-Za-z]/g) || []).length;
const THIRD_LANG_HEAD_RE = /^#{1,4}\s*(?:Русский|Russian|日本語|Japanese|한국어|Korean|Français|Deutsch|Español|Português|Italiano|Türkçe|Tiếng Việt|فارسی)\s*$/i;
const HEADING_EMOJI_RE = /^[ \t]*(#{1,6})[ \t]*(?::[a-z0-9_+-]+:[ \t]*)+/gim;
const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}]/gu;

// 判断括号是否仅由 PR/Issue 编号、@署名与反馈词构成（纯归因尾注，不含实质技术说明）
function isPureAttributionParen(inner) {
  const s = String(inner || '').trim();
  if (!/[#@]/.test(s)) return false;
  const rest = s
    .replace(/@[\p{L}\p{N}_.-]+(?:[ \t]+[\p{L}\p{N}_.-]+){0,2}/gu, '')
    .replace(/\b(?:by|thanks?(?:\s+to)?|feedback|and)\b/gi, '')
    .replace(/#\d+(?:\s*[-–—]\s*#?\d+)?/g, '')
    .replace(/[\s,，、;；/&+和及与!！]+/g, '');
  return rest === '';
}

// 行内/行尾闭单标记、纯署名归因括号与露出的短哈希（保护反引号内代码）
function cleanInlineMeta(line) {
  return line.split(/(`[^`\n]+`)/g).map((seg, idx) => {
    if (idx % 2 === 1) return seg;
    let s = seg;
    s = s.replace(/[ \t]*[\(（]([^()（）\n]*)[\)）]/g, (m, inner) => (
      isPureAttributionParen(inner) ? '' : m
    ));
    s = s.replace(/[ \t]*[\(（]\s*(?:closes?|fixes?|resolves?)\s+#\d+(?:\s*[,，、]\s*#\d+)*\s*[\)）]/gi, '');
    // 反复剥离行尾闭单标记与露出的短哈希，覆盖 "(ba4a328), closes #2284, fixes #19" 等串联尾巴
    for (let i = 0; i < 4; i++) {
      const prev = s;
      s = s.replace(/[ \t]*(?:[,，]\s*)?(?:closes?|fixes?|resolves?)\s+#\d+(?:\s*[,，、]\s*#\d+)*\s*$/gi, '');
      s = s.replace(/[ \t]*[，,]\s*(?:关闭了?|解决了?|修复了?)\s*#\d+(?:\s*[,，、]\s*#\d+)*\s*$/g, '');
      s = s.replace(/[ \t]*[\(（]\s*(?:[0-9a-f]{7,10}|(?=[0-9a-f]{5,6}\b)(?=.*\d)(?=.*[a-f])[0-9a-f]{5,6})\s*[\)）][ \t]*$/i, '');
      if (s === prev) break;
    }
    return s;
  }).join('');
}

// 行尾署名（支持英文多词名与中文用户名，仅匹配行尾）
const BY_AUTHOR_TAIL_RE = /(?:[ \t]*[-–—][ \t]*|[ \t]+)by[ \t]+@[\p{L}\p{N}_.-]+(?:[ \t]+[\p{L}\p{N}_.-]+){0,2}(?:[ \t]+and[ \t]+[^(\n]{1,45})?(?:[ \t]+in[ \t]+https?:\/\/\S+)?[ \t]*\*?[ \t]*$/iu;

// 行尾残留的短哈希括号、via/by 署名与裸 PR/Issue 编号串联（保护非哈希反引号代码）
function cleanTrailingMeta(line) {
  let s = line;
  for (let i = 0; i < 6; i++) {
    const prev = s;
    s = s.replace(/[ \t]*[（(]\s*`?(?:[0-9a-f]{7,10}|(?=[0-9a-f]{5,6}\b)(?=.*\d)(?=.*[a-f])[0-9a-f]{5,6})`?\s*[）)][ \t]*$/i, '');
    s = s.replace(/[ \t]*(?:[-–—][ \t]*)?via[ \t]+@[\p{L}\p{N}_.-]+(?:[ \t]+@[\p{L}\p{N}_.-]+)*[ \t]*$/iu, '');
    if (/\p{Script=Han}/u.test(s)) s = s.replace(/[ \t]+by[ \t]+[A-Za-z0-9][A-Za-z0-9_-]{1,38}$/, '');
    s = s.replace(BY_AUTHOR_TAIL_RE, '');
    s = s.replace(/([ \t]*[·、,，:：]+)?[ \t]*(?:#\d+(?:[ \t]+|$))+$/, (m) => {
      const head = s.slice(0, s.length - m.length);
      if (head.trim().length < 8 || /(?:issue|prs?|pull(?:\s+request)?|#)\s*$/i.test(head)) return m;
      return '';
    });
    if (s === prev) break;
  }
  return s.replace(/[ \t]+$/g, '');
}

// 正文已有 >= 80 字符内容时，删除紧随其后的独立非中英第三语种镜像章节
export function stripThirdLangMirror(s) {
  let lines = String(s || '').replace(/\r\n?/g, '\n').split('\n');
  for (let guard = 0; guard < lines.length; guard++) {
    const idx = lines.findIndex((l) => THIRD_LANG_HEAD_RE.test(l.trim()));
    if (idx < 0) break;
    if (lines.slice(0, idx).join('\n').trim().length < 80) break;
    const level = lines[idx].trim().match(/^(#{1,4})/)[1].length;
    let end = idx + 1;
    while (end < lines.length) {
      const m = lines[end].trim().match(/^(#{1,6})\s+/);
      if (m && m[1].length <= level) break;
      end++;
    }
    lines = lines.slice(0, idx).concat(lines.slice(end));
  }
  return lines.join('\n').trim();
}

// 冗长致谢名单章节：仅在 >= 8 个 @username，或短小无列表无代码/技术说明（<= 160 字）时整章删除
const THANKS_HEAD_RE = /^#{1,6}\s*\*{0,2}(?:thank\s+you|thanks|acknowledgements?|致谢|鸣谢)\*{0,2}[！!]?\s*$/i;

function stripThanksSection(s) {
  const lines = String(s || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i].trim();
    const m = trimmed.match(THANKS_HEAD_RE);
    if (!m) { out.push(lines[i]); i++; continue; }
    const level = trimmed.match(/^(#{1,6})/)[1].length;
    let end = i + 1;
    while (end < lines.length) {
      const hm = lines[end].trim().match(/^(#{1,6})\s+/);
      if (hm && hm[1].length <= level) break;
      end++;
    }
    const section = lines.slice(i, end).join('\n');
    const atCount = (section.match(/@[A-Za-z0-9_-]+/g) || []).length;
    const hasList = /^[ \t]*[-*•]\s+\S/m.test(section);
    const hasTech = /```|`[^`\n]+`|https?:\/\//.test(section);
    if (atCount >= 8 || (!hasList && section.length <= 160 && !hasTech)) {
      i = end;
      continue;
    }
    out.push(lines[i]);
    i++;
  }
  return out.join('\n');
}

// 发布注记噪音过滤：只删确定无用的（HTML 注释、图片、哈希表、下载/贡献者章节/链接），不动正文
export function stripNoise(s) {
  let t = String(s || '').replace(/\r\n?/g, '\n');
  // 0) 紧贴标题的 GitHub emoji 短码与第三语种镜像章节
  t = t.replace(HEADING_EMOJI_RE, '$1 ');
  t = stripThirdLangMirror(t);
  // 1) HTML 注释与零散 HTML 标签
  t = stripSafeHtmlTags(t);
  // 2) 捐赠/赞助段落（先于链接转文本，URL 尚完整时判定）
  t = stripDonation(t);
  // 3) Markdown 图片：[![alt](img)](link) 和 ![alt](img) 整段删除
  t = t.replace(/\[!\[([^\]\n]*)\]\([^)\n]+\)\]\([^)\n]+\)/g, '');
  t = t.replace(/!\[([^\]\n]*)\]\([^)\n]+\)/g, '');
  t = t.replace(/\[\s*\]\([^)\n]+\)/g, '');
  // 4) 语言切换导航行（如 [简体中文](...) · [繁体中文](...)）
  t = t.replace(/^\s*(?:\*{0,2}\[?(?:简体中文|繁体中文|繁體中文|中文|English|日本語|한국어|Español|Deutsch|Français|Русский|Türkçe|Italiano|Português(?:\s*\([^)\n]+\))?|Tiếng Việt|Polski|Nederlands|العربية|فارسی|Bahasa Indonesia)\]?(?:\([^)\n]*\))?\*{0,2}\s*[·|/]\s*){1,20}\*{0,2}\[?(?:简体中文|繁体中文|繁體中文|中文|English|日本語|한국어|Español|Deutsch|Français|Русский|Türkçe|Italiano|Português(?:\s*\([^)\n]+\))?|Tiếng Việt|Polski|Nederlands|العربية|فارسی|Bahasa Indonesia)\]?(?:\([^)\n]*\))?\*{0,2}\s*$/gim, '');
  // 5) 引用式链接定义：[label]: https://...
  t = t.replace(/^\s*\[[^\]\n]+\]:\s*https?:\/\/\S+\s*$/gm, '');
  // 6) 内联链接只留文本：[text](url) -> text（支持一层嵌套方括号，如 @[dependabot[bot]](...)），[text][ref] -> text
  t = t.replace(/\[((?:[^\[\]\n]|\[[^\]\n]*\])+)\]\([^)\n]+\)/g, '$1');
  t = t.replace(/\[([^\]\n]+)\]\[[^\]\n]*\]/g, '$1');
  // 7) 哈希/校验章节整个删除（标题含关键词且内容含长哈希串才删，防误伤）
  t = t.replace(/^#{1,6}\s*[^\n]*(哈希|hash|checksum|sha[\s-]?256|sha[\s-]?512|\bmd5\b)[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|\s*$)/gim,
    (m) => (/[a-fA-F0-9]{32,}/.test(m) ? '' : m));
  // 8) 残留的孤立长哈希行
  t = t.replace(/^\s*[a-fA-F0-9]{32,}\s*\|?\s*$/gm, '');
  // 9) 下载章节
  t = stripDownloadSection(t);
  // 10) GitHub 自动生成的 release notes 噪音
  t = t.replace(/^#{1,6}\s*\*{0,2}what'?s changed\*{0,2}\s*$/gim, '');
  t = t.replace(/(?:\s*[-–—]\s*|\s+)by @[^\n]+?\s+in\s+https?:\/\/\S+/gi, '');
  t = t.replace(/^\s*\*?\*?(?:full changelog|完整变更记录|完整变更|完整更新日志|完整改动)\*?\*?\s*(?:[:：]?\s*(?:https?:\/\/\S+|v?\d[\w.-]*\.\.\.v?\d[\w.-]*))?\s*$/gim, '');
  t = t.replace(/^\s*https?:\/\/github\.com\/[^\s]+\/compare\/\S+\s*$/gim, '');
  t = t.replace(/^\s*#\d+\s*[·|]\s*full changelog\s*$/gim, '');
  // 11) 表情符号清洗
  t = t.replace(EMOJI_RE, '');
  // 12) conventional commit 的 scope：fix(twitter): -> fix:
  t = t.replace(/\b(fix|feat|chore|docs|style|refactor|test|perf|build|ci|revert)(\([^)\n]+\)):/gi, '$1:');
  // 13) Docker/构建元数据
  t = t.replace(/^source commit:\s*$/gim, '');
  t = t.replace(/^[0-9a-f]{40}\s*$/gim, '');
  t = t.replace(/^published\s+.*images:\s*$/gim, '');
  t = t.replace(/^[\s\-]*[\w./\-]+:[a-z0-9]{7,}[\w.\-]*\s*$/gim, (m) => (
    /ghcr\.io|docker\.io|\//.test(m) ? '' : m
  ));
  t = t.replace(/^use these commit-specific image tags[\s\S]*?subsequent builds\.\s*$/gim, '');
  // 14) Markdown 下载表格（按安装包后缀或中文/英文下载列名判定；保留有价值的对比表格交由前端渲染）
  t = t.replace(/^\|.*\|[ \t]*\n\|[\s\-|:]+\|[ \t]*\n(\|.*\|[ \t]*\n?)+/gm, (m) => {
    const header = m.split('\n')[0] || '';
    const isDlTable = /\.(apk|exe|msi|dmg|pkg|zip|tar\.gz|deb|rpm|appimage)(\s|\||$)/i.test(m) ||
      /(?:官方下载|下载地址|下载链接|安装包|\bdownload\b|\binstaller\b|\bchecksum\b|\bsha256\b)/i.test(header);
    return isDlTable ? '' : m;
  });
  // 15) 推广/AFF/模板/贡献者章节：状态机删除整个章节
  {
    const lines = t.split('\n');
    const out = [];
    let skip = false;
    let skipLevel = 0;
    const isSkipHeader = (line) => /^#{1,6}\s*/.test(line) && /(推荐服务|优惠码|\bAFF\b|Telegram|中转|专线|直连|机场|Download\s*\/|\/\s*下载|下载地址|下载与安装|安装说明|安装教程|文件信息|版本与构建|构建信息|\bFAQ\b|Feedback|问题反馈|提交故障|需求建议|\bDownload\b.*\bInstall\b|\bcontributors?\b|贡献者)/i.test(line);
    const headerLevel = (line) => { const m = line.match(/^(#{1,6})\s+/); return m ? m[1].length : 0; };
    for (const l of lines) {
      const trimmed = l.trim();
      if (isSkipHeader(trimmed)) { skip = true; skipLevel = headerLevel(trimmed); continue; }
      if (skip) {
        const lv = headerLevel(trimmed);
        if (lv > 0 && lv <= skipLevel) skip = false;
        else if (/^---\s*$/.test(trimmed)) skip = false;
        else continue;
      }
      if (/\bAFF\b/i.test(trimmed) && trimmed.length < 300 && /简评|注/.test(trimmed)) continue;
      if (/^Created at\s+/i.test(trimmed)) continue;
      out.push(l);
    }
    t = out.join('\n');
  }
  // 16) 冗长致谢名单章节
  t = stripThanksSection(t);
  // 17) 行内/行尾闭单标记与纯署名归因括号（交由 normalizeNote 逐行保护代码块与反引号）
  return normalizeNote(t);
}

// 清理无实质内容的孤立标题（某标题下方直到下一个同级/更高级标题或文末都没有内容）
function stripEmptyHeadings(text) {
  const lines = String(text || '').split('\n');
  const kept = [];
  for (let i = 0; i < lines.length; i++) {
    const cur = lines[i];
    if (/^\s*#{1,6}\s+/.test(cur)) {
      let nextIdx = i + 1;
      while (nextIdx < lines.length && (!lines[nextIdx].trim() || /^\s*---+\s*$/.test(lines[nextIdx]))) nextIdx++;
      if (nextIdx >= lines.length || /^\s*#{1,6}\s+/.test(lines[nextIdx])) continue;
    }
    kept.push(cur);
  }
  return kept.join('\n');
}

// 按换行符边界优雅截断超长正文，不在半句/半个标题处硬切
export function truncateAtLineBoundary(text, maxChars = MAX_BODY_CHARS) {
  const s = String(text || '');
  if (s.length <= maxChars) return s;
  const minBoundary = Math.floor(maxChars * 0.75);
  const nl = s.lastIndexOf('\n', maxChars - 1);
  let cut;
  if (nl >= minBoundary) {
    cut = nl;
  } else {
    cut = maxChars;
    for (let i = maxChars - 1; i >= 0; i--) {
      if (/\s/.test(s[i])) { cut = i; break; }
    }
  }
  return stripEmptyHeadings(s.slice(0, cut).trimEnd()).trimEnd();
}

const UL_ITEM_RE = /^[ \t]*[-*•]\s+\S/;
const OL_ITEM_RE = /^[ \t]*\d+[.)]\s+\S/;
const ORPHAN_COMPARE_RE = /^\s*\*{0,2}(?:Full comparison|Compare changes|View full changelog)\*{0,2}\s*$/i;
const CHECKSUM_HEX_RE = /[0-9a-fA-F]{32,128}/;

function listKind(line) {
  if (UL_ITEM_RE.test(line)) return 'ul';
  if (OL_ITEM_RE.test(line)) return 'ol';
  return '';
}

// 整行仅为 SHA-256 / SHA-512 / MD5 等校验值（含标签/反引号/文件名）且无实质中文描述
function isChecksumOnlyLine(line) {
  const t = String(line || '').trim();
  if (!CHECKSUM_HEX_RE.test(t)) return false;
  const rest = t.replace(CHECKSUM_HEX_RE, ' ')
    .replace(/\*\*|`|\[|\]|\(|\)/g, ' ')
    .replace(/(?:SHA-?256|SHA-?512|MD5|checksum|digest|hash|来源|校验值?|哈希)/gi, ' ')
    .replace(/[\s:：·|,.=_\-]+/g, ' ')
    .trim();
  return !/\p{Script=Han}/u.test(rest) && rest.length <= 60;
}

// 单行中文摘要后紧跟纯英文镜像总结时截去英文后半段
function stripInlineEnglishMirror(line) {
  if (/^\s*(?:```|\||#{1,6}\s|[-*•]\s|\d+[.)]\s)/.test(line)) return line;
  for (const m of [...line.matchAll(/[。！？]/g)].reverse()) {
    const pos = m.index + 1;
    const zh = line.slice(0, pos);
    const tail = line.slice(pos).trim();
    if (countHan(zh) < 25 || !tail) continue;
    const plain = tail.replace(/`[^`\n]+`/g, ' ').replace(/https?:\/\/\S+/g, ' ');
    if (countHan(plain) === 0 && countEn(plain) >= 60) return zh.trim();
  }
  return line;
}

// 中文主导正文排版精修：收紧松散列表、剔除单行校验哈希与孤立对比残词、收窄双语标题与英文镜像段
function refineChineseNote(lines) {
  let hanOutsideFences = '';
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) { inFence = !inFence; continue; }
    if (!inFence) hanOutsideFences += line + '\n';
  }
  const chineseDominant = countHan(hanOutsideFences) >= 40;

  // 1) 相邻同类列表项之间仅隔空行时折叠（代码块内不动）
  const tightened = [];
  inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) { inFence = !inFence; tightened.push(line); continue; }
    if (!inFence && !line.trim()) {
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      const kind = listKind(tightened[tightened.length - 1] || '');
      if (kind && listKind(lines[j] || '') === kind) { i = j - 1; continue; }
    }
    tightened.push(line);
  }

  // 2) 行级过滤（保护代码块与表格内部）与中文主导时的双语标题收窄、同行英文镜像截除
  const cleaned = [];
  inFence = false;
  for (const line of tightened) {
    if (/^\s*```/.test(line)) { inFence = !inFence; cleaned.push(line); continue; }
    if (inFence || /^\s*\|/.test(line)) { cleaned.push(line); continue; }
    if (ORPHAN_COMPARE_RE.test(line) || isChecksumOnlyLine(line)) continue;
    if (!chineseDominant) { cleaned.push(line); continue; }
    const head = chineseSideOfBilingualHeading(line);
    cleaned.push(head || stripInlineEnglishMirror(line));
  }
  if (!chineseDominant) return cleaned;

  // 3) 剔除紧接中文段落之后的纯英文镜像段（标题/表格/列表/代码块阻隔则保留）
  const out = [];
  inFence = false;
  let prevChinese = false;
  for (let i = 0; i < cleaned.length; i++) {
    const line = cleaned[i];
    if (/^\s*```/.test(line)) { inFence = !inFence; out.push(line); prevChinese = false; continue; }
    if (inFence) { out.push(line); continue; }
    if (/^\s*#{1,6}\s+\S/.test(line) || /^\s*\|/.test(line) || listKind(line)) {
      out.push(line);
      prevChinese = false;
      continue;
    }
    if (!line.trim()) { out.push(line); continue; }
    const start = i;
    while (i + 1 < cleaned.length && cleaned[i + 1].trim() &&
      !/^\s*```/.test(cleaned[i + 1]) && !/^\s*#{1,6}\s+\S/.test(cleaned[i + 1]) &&
      !/^\s*\|/.test(cleaned[i + 1]) && !listKind(cleaned[i + 1])) i++;
    const chunk = cleaned.slice(start, i + 1);
    const text = chunk.join('\n');
    const plainEn = text.replace(/`[^`\n]+`/g, ' ').replace(/https?:\/\/\S+/g, ' ');
    if (prevChinese && countHan(text) === 0 && countEn(plainEn) >= 50) continue;
    out.push(...chunk);
    prevChinese = countHan(text) >= 4;
  }
  return out;
}

// 统一正文与译后排版修复：清理残留元数据/HTML/下载表/PR号/提交哈希/署名残片/空标题/孤立星号，不改语义
export function normalizeNote(s) {
  let t = String(s || '').replace(/\r\n?/g, '\n');
  if (!t.trim()) return '';
  t = t.replace(HEADING_EMOJI_RE, '$1 ');
  t = stripThirdLangMirror(t);

  // 1) 再次清理译文或旧缓存中残留的 HTML 标签、下载表格、贡献者章节与完整变更链接
  t = stripSafeHtmlTags(t);
  // 清理模型直译或保留的无意义孤立语种标题行（如 ## English / ## 英文 / ### 中文）
  t = t.replace(/^\s*#{1,4}\s*(?:English|英文|简体中文|中文)\s*$/gim, '');
  t = t.replace(/^\|.*\|[ \t]*\n\|[\s\-|:]+\|[ \t]*\n(\|.*\|[ \t]*\n?)+/gm, (m) => {
    const header = m.split('\n')[0] || '';
    const isDlTable = /\.(apk|exe|msi|dmg|pkg|zip|tar\.gz|deb|rpm|appimage)(\s|\||$)/i.test(m) ||
      /(?:官方下载|下载地址|下载链接|安装包|\bdownload\b|\binstaller\b|\bchecksum\b|\bsha256\b)/i.test(header);
    return isDlTable ? '' : m;
  });
  t = t.replace(/^\s*(?:\*{0,2}\[?(?:简体中文|繁体中文|繁體中文|中文|English|日本語|한국어|Español|Deutsch|Français|Русский|Türkçe|Italiano|Português(?:\s*\([^)\n]+\))?|Tiếng Việt|Polski|Nederlands|العربية|فارسی|Bahasa Indonesia)\]?(?:\([^)\n]*\))?\*{0,2}\s*[·|/]\s*){1,20}\*{0,2}\[?(?:简体中文|繁体中文|繁體中文|中文|English|日本語|한국어|Español|Deutsch|Français|Русский|Türkçe|Italiano|Português(?:\s*\([^)\n]+\))?|Tiếng Việt|Polski|Nederlands|العربية|فارسی|Bahasa Indonesia)\]?(?:\([^)\n]*\))?\*{0,2}\s*$/gim, '');
  t = t.replace(/^#{1,6}\s*\*{0,2}(?:\b(?:new\s+)?contributors?\b|thanks\s+to\s+our\s+contributors|(?:新|首次)?贡献者)\*{0,2}\s*\n[\s\S]*?(?=^#{1,6}\s|\s*$)/gim, '');
  t = stripThanksSection(t);
  t = t.replace(/^\s*\*?\*?(?:full changelog|完整变更记录|完整变更|完整更新日志|完整改动)\*?\*?\s*(?:[:：]?\s*(?:https?:\/\/\S+|v?\d[\w.-]*\.\.\.v?\d[\w.-]*))?\s*$/gim, '');
  t = t.replace(/^\s*https?:\/\/github\.com\/[^\s]+\/compare\/\S+\s*$/gim, '');

  // 2) 行级清洗（保护代码块与反引号代码不动）
  let inFence = false;
  const lines = t.split('\n').map((line) => {
    let l = line.replace(/[ \t]+$/g, '');
    if (/^\s*```/.test(l)) { inFence = !inFence; return l; }
    if (inFence) return l;

    // 保护非哈希反引号代码，避免空白/修饰符/署名清理误伤代码内部
    const codes = [];
    l = l.replace(/`[^`\n]+`/g, (m) => {
      const inner = m.slice(1, -1);
      if (/^[0-9a-f]{7,10}$/i.test(inner) && /\d/.test(inner)) return m;
      const idx = codes.push(m) - 1;
      return '\u0000NCODE' + idx + '\u0000';
    });
    const restoreCodes = (s) => s.replace(/\u0000NCODE(\d+)\u0000/g, (_, idx) => codes[Number(idx)]);

    // 清理 emoji 剥离后残余的不可见修饰符与正文行首 GitHub emoji 短码（如 :warning:）
    l = l.replace(/[\u200D\uFE0F\u20E3]/g, '');
    l = l.replace(/^([ \t]*(?:[-*•]\s+)?):[a-z0-9_+-]{2,24}:[ \t]+/i, '$1');
    // 清理翻译后的 GitHub 自动提交元数据行
    if (/^\s*源码提交\s*[:：]\s*[0-9a-f]{40}\s*$/i.test(l)) return '';
    // 收敛标题多余空格（如 "###  错误修复"）与残留空文本链接
    l = l.replace(/^([ \t]*#{1,6})[ \t]{2,}/, '$1 ');
    l = l.replace(/\[\s*\]\([^)\n]+\)/g, '');
    // 修正机器翻译把章节标题与 conventional commit 前缀直译走样的情况
    l = l.replace(/^(\s*#{1,6}\s+)特点\s*$/, '$1新功能');
    l = l.replace(/^(\s*#{1,6}\s+)(?:家务|杂务)(\s*[/|·]\s*CI)?\s*$/i, '$1维护$2');
    l = l.replace(/^([ \t]*(?:[-*•]\s+)?)(?:壮举|功绩|特技)\s*[:：]\s*/, '$1feat: ');
    l = l.replace(/^([ \t]*(?:[-*•]\s+)?)(?:杂务|家务|琐事)\s*[:：]\s*/, '$1chore: ');
    l = l.replace(/^([ \t]*(?:[-*•]\s+)?)(?:固定|修理)\s*[:：]\s*/, '$1fix: ');
    // 滤除纯版本号发版水行（如 "- chore: 发布 v2026.9.30.1" / "chore: release v2.1.1"）
    if (/^\s*(?:[-*•]\s+)?(?:chore|build|ci)\s*[:：]\s*(?:release|发布|bump\s+version|version\s+bump)\s+v?\d[\w.\-+]*\s*$/i.test(l)) {
      return '';
    }
    // 无空格标题：###新功能 -> ### 新功能（避免把 #123 当标题）
    l = l.replace(/^(\s*#{1,6})([^\s#\d])/, '$1 $2');
    // 清理列表符与引用符后的连续多空格
    l = l.replace(/^([ \t]*(?:[-*•]|\d+[.)]))[ \t]{2,}/, '$1 ');
    l = l.replace(/^([ \t]*>)[ \t]{2,}/, '$1 ');
    // 清理非列表/非引用/非表格行首的孤立单空格
    if (/^ (?=\S)(?![-*+•>|]|\d+[.)])/.test(l)) l = l.slice(1);
    // 收敛非表格行正文内部的连续多空格（保留行首缩进与反引号代码）
    if (!/^\s*\|/.test(l)) l = l.replace(/(?<=\S)[ \t]{2,}(?=\S)/g, ' ');
    // 清理行内/句末全半角 PR/Issue 编号，如 (#11686) / （#36） / (#11408, #11460)
    l = l
      .replace(/[ \t]*[\(（]\s*#\d+(?:\s*[,，]\s*#\d+)*\s*[\)）]/g, '')
      .replace(/[ \t]+([，。；：！？,.;:!?])/g, '$1');
    // 清理闭单标记、纯署名/PR 归因括号与露出的尾部短哈希
    l = cleanInlineMeta(l);
    // 清理尾部短哈希括号、via/by 署名残片与裸 PR/Issue 编号串联
    l = cleanTrailingMeta(l);
    // 清理孤立的 "**" 行或空列表项
    if (/^\s*\*{2,3}\s*$/.test(l) || /^\s*[-*•]\s*$/.test(l)) return '';
    // 修复翻译机把 **加粗** 拆成 ** 加粗 ** 的情况；若整行仅剩 1 个孤立未闭合 ** 则清除
    const boldCount = (l.match(/\*\*/g) || []).length;
    if (boldCount === 1) {
      l = l.replace(/\*\*/, '');
    } else if (boldCount > 0 && boldCount % 2 === 0) {
      const parts = l.split('**');
      let rebuilt = parts[0];
      for (let i = 1; i < parts.length; i += 2) {
        const rawInner = parts[i];
        const inner = rawInner.replace(/^[ \t]+|[ \t]+$/g, '');
        const next = parts[i + 1] ?? '';
        if (!inner || rawInner === inner) {
          rebuilt += `**${rawInner}**${next}`;
          continue;
        }
        const hadLead = /^[ \t]+/.test(rawInner);
        const hadTrail = /[ \t]+$/.test(rawInner);
        if (hadLead && rebuilt && !/[ \t(\[（【]$/.test(rebuilt)) rebuilt += ' ';
        rebuilt += `**${inner}**`;
        if (hadTrail && next && !/^[ \t.,;:!?)}\]]|^[，。；：！？）】→]/.test(next)) rebuilt += ' ';
        rebuilt += next;
      }
      l = rebuilt;
    }
    return restoreCodes(l.replace(/[ \t]+$/g, ''));
  });

  // 2b) Markdown 标题前补齐空行（前一行非空、非标题、非分隔线、非代码块围栏）
  const spaced = [];
  let fence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) { fence = !fence; spaced.push(line); continue; }
    if (!fence && /^#{1,6}\s+\S/.test(line) && spaced.length) {
      const prev = spaced[spaced.length - 1];
      if (prev.trim() && !/^#{1,6}\s+\S/.test(prev) && !/^\s*---+\s*$/.test(prev) && !/^\s*```/.test(prev)) {
        spaced.push('');
      }
    }
    spaced.push(line);
  }

  // 3) 中文主导正文排版精修与空标题清理
  t = stripEmptyHeadings(refineChineseNote(spaced).join('\n'));
  // 4) 清理首尾孤立分隔线与连续分隔线、收敛空行
  t = t.replace(/^(?:\s*---+\s*\n)+/, '');
  t = t.replace(/(?:\n\s*---+\s*)+$/, '');
  t = t.replace(/(\n\s*---+\s*){2,}/g, '\n---');
  t = t.replace(/\n{3,}/g, '\n\n').trim();
  return t;
}

export function cleanBody(s) {
  let t = String(s || '');
  if ((t.match(/<\/?[a-zA-Z][^>\n]*>/g) || []).length > 8) t = stripHtml(t);
  return stripNoise(t);
}

// 双语标题形如 "## 新增功能 · New Features" / "## Features / 新增功能" / "- **中文标题 / English Title**"，返回仅含汉字的一侧
function chineseSideOfBilingualHeading(line) {
  const cleaned = String(line || '').trim().replace(HEADING_EMOJI_RE, '$1 ');
  const hm = cleaned.match(/^(#{1,6})\s+(.+?)\s+[·/|]\s+(.+?)\s*$/);
  const lm = cleaned.match(/^([ \t]*[-*•]\s+\*\*)(.+?)\s+[·/|]\s+(.+?)\*\*\s*$/);
  const m = hm || lm;
  if (!m) return null;
  const [, prefix, a, b] = m;
  if (/[（(][^）)]*$/.test(a)) return null;
  const head = hm ? `${prefix} ` : prefix;
  const tail = lm ? '**' : '';
  const aHan = countHan(a), bHan = countHan(b), aEn = countEn(a), bEn = countEn(b);
  const aCN = aHan >= 2 && (bHan === 0 || aHan * 2 >= aEn);
  const bCN = bHan >= 2 && (aHan === 0 || bHan * 2 >= bEn);
  if (aCN && bHan === 0 && bEn >= 3) return `${head}${a}${tail}`;
  if (bCN && aHan === 0 && aEn >= 3) return `${head}${b}${tail}`;
  return null;
}

function countBilingualHeadings(text) {
  return String(text || '').split('\n')
    .filter((l) => chineseSideOfBilingualHeading(l) !== null).length;
}

// 按空行切块，代码块整体保留为一个块
function splitBlocksOutsideFences(text) {
  const lines = String(text || '').split('\n');
  const blocks = [];
  let cur = [];
  let inFence = false;
  const flush = () => {
    const b = cur.join('\n').trim();
    if (b) blocks.push(b);
    cur = [];
  };
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      if (!inFence) { flush(); inFence = true; cur = [line]; }
      else { cur.push(line); flush(); inFence = false; }
      continue;
    }
    if (inFence) { cur.push(line); continue; }
    if (!line.trim()) { flush(); continue; }
    cur.push(line);
  }
  flush();
  return blocks;
}

// 剥离中文正文尾部纯英文固定章节（如 ## Prerelease Warning），并入英文侧
function splitTrailingEnglishSections(text) {
  const trimmed = String(text || '').trim();
  const lines = trimmed.split('\n');
  const heads = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^#{1,4}\s+\S/.test(lines[i].trim())) heads.push(i);
  }
  for (let k = heads.length - 1; k >= 0; k--) {
    const tail = lines.slice(heads[k]).join('\n').trim();
    if (countHan(tail) === 0 && countEn(tail) >= 15) {
      return { zh: lines.slice(0, heads[k]).join('\n').trim(), enTail: tail };
    }
    if (countHan(tail) > 0) break;
  }
  return { zh: trimmed, enTail: '' };
}

// 逐块滤除纯英文镜像块，双语标题只保留汉字一侧，代码块与表格原样保留
function extractChineseMirror(text) {
  const lines = String(text || '').split('\n');
  const normalized = [];
  let inFence = false, fence = [];
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      if (!inFence) { inFence = true; fence = [line]; }
      else { fence.push(line); normalized.push(fence.join('\n')); fence = []; inFence = false; }
      continue;
    }
    if (inFence) { fence.push(line); continue; }
    const head = chineseSideOfBilingualHeading(line);
    if (head) { normalized.push(head); continue; }
    normalized.push(line);
  }
  if (fence.length) normalized.push(fence.join('\n'));
  return splitBlocksOutsideFences(normalized.join('\n'))
    .filter((b) => /^```/.test(b) || /^\|/.test(b) || countHan(b) >= 1)
    .filter((b) => !(/^#{1,6}\s/.test(b) && countHan(b) === 0))
    .map((b) => {
      // 列表块内若紧跟纯英文镜像续行（如 openwrt-passwall 的 "* 中文...\n  English..."），滤除该纯英文续行
      if (/^```/.test(b) || /^\|/.test(b)) return b;
      const blines = b.split('\n');
      if (blines.length < 2) return b;
      const kept = blines.filter((bl) => !(countHan(bl) === 0 && countEn(bl) >= 25 && !/^\s*[-*•]\s/.test(bl)));
      return kept.join('\n').trim();
    })
    .filter(Boolean)
    .join('\n\n').trim();
}

// 作者自带中英双语：拆出中文直接用、免翻译，英文进原文
export function splitBilingual(text) {
  const t = String(text || '');
  const m = t.match(/^#{1,4}\s*english\b[^\n]*/im);
  if (m) {
    const before = t.slice(0, m.index).trim();
    const after = t.slice(m.index).trim();
    const cjkBefore = (before.match(/\p{Script=Han}/gu) || []).length;
    const cjkAfter = (after.match(/\p{Script=Han}/gu) || []).length;
    let zhPart, enPart;
    if (cjkBefore >= cjkAfter && cjkBefore >= 30) { zhPart = before; enPart = after; }
    else if (cjkAfter > cjkBefore && cjkAfter >= 30) { zhPart = after; enPart = before; }
    else return null;
    if ((enPart.match(/[A-Za-z]/g) || []).length < 30) return null;
    return { zh: zhPart, en: enPart };
  }
  const parts = t.split(/^\s*---\s*$/m);
  if (parts.length >= 2) {
    const infos = parts.map((p) => {
      const s = p.trim();
      if (!s) return null;
      const cjk = (s.match(/\p{Script=Han}/gu) || []).length;
      return { text: s, ratio: cjk / s.length, hasBullets: /^[-*]\s+\S/m.test(s) };
    });
    for (let i = 0; i < infos.length - 1; i++) {
      const a = infos[i], b = infos[i + 1];
      if (!a || !b || !a.hasBullets || !b.hasBullets) continue;
      const aEN = a.ratio < 0.1, aCN = a.ratio > 0.3;
      const bEN = b.ratio < 0.1, bCN = b.ratio > 0.3;
      if ((aEN && bCN) || (aCN && bEN)) {
        const zhPart = aCN ? a.text : b.text;
        const enPart = aEN ? a.text : b.text;
        if (zhPart.length < 30 || enPart.length < 30) continue;
        return { zh: zhPart, en: enPart };
      }
    }
  }
  const langM = t.match(/^(\*{0,2}简体中文\*{0,2}\s*[·|/]\s*\*{0,2}English\*{0,2})/im);
  if (langM) {
    const rest = t.slice(langM.index + langM[0].length).trim();
    const cjkCount = countHan(rest);
    if (cjkCount >= 50 && cjkCount / rest.length > 0.2) {
      return { zh: rest, en: '' };
    }
  }

  // 新规则 (a)：英文在前 + 独立中文标题行（如 UniClipboard 的「中文变更日志」）
  const zhHeadM = t.match(/^(?:#{1,4}\s*)?(?:中文(?:变更日志|更新日志|发布说明|说明|版本说明)?|简体中文)\s*$/im);
  if (zhHeadM) {
    const before = t.slice(0, zhHeadM.index).trim();
    const after = t.slice(zhHeadM.index + zhHeadM[0].length).trim();
    if (countEn(before) >= 30 && countHan(after) >= 30) {
      const { zh, enTail } = splitTrailingEnglishSections(after);
      if (countHan(zh) >= 30) {
        return { zh, en: enTail ? `${before}\n\n${enTail}` : before };
      }
    }
  }

  // 新规则 (b)：中文在前 + 英文更新标题行（如 LibChecker 的「## 更新内容 ... ## What's New」）
  const enHeadM = t.match(/^#{1,4}\s*(?:what'?s new|release notes|changelog|english version)\b[^\n]*/im);
  if (enHeadM) {
    const before = t.slice(0, enHeadM.index).trim();
    const after = t.slice(enHeadM.index).trim();
    const bHan = countHan(before), aHan = countHan(after);
    if (bHan >= 40 && bHan / Math.max(1, before.length) >= 0.12 &&
        countEn(after) >= 60 && aHan < bHan * 0.2) {
      return { zh: before, en: after };
    }
  }

  // 新规则 (c)：逐段/逐行交错中英双语（如 ECMPilot、openwrt-passwall、ChordVox、yaf）
  // 扩展：逐条缩进英中对照（如 TradeMirror 的 "- **中文 / English**\n  - 中文条\n    英文续行"）
  const totalHan = countHan(t);
  const biHeadings = countBilingualHeadings(t);
  const tLines = t.split('\n');
  let cnEnPairs = 0;
  for (let i = 0; i + 1 < tLines.length; i++) {
    const cnLine = tLines[i], enLine = tLines[i + 1];
    if (!/^\s*[-*•]\s/.test(cnLine) || countHan(cnLine) < 6) continue;
    if (/^\s{2,}\S/.test(enLine) && countHan(enLine) === 0 && countEn(enLine) >= 20) cnEnPairs++;
  }
  if (cnEnPairs >= 3) {
    const zh = extractChineseMirror(t);
    if (countHan(zh) >= 30 && countEn(t) - countEn(zh) >= 100) {
      return { zh, en: t };
    }
  }
  let alternating = false;
  if (biHeadings < 2) {
    const kinds = splitBlocksOutsideFences(t).map((b) => {
      if (/^```/.test(b)) return 'code';
      if (/^\|/.test(b)) return 'table';
      const han = countHan(b), en = countEn(b);
      if (han >= 10 && han / Math.max(1, han + en) >= 0.25) return 'cn';
      if (han === 0 && en >= 20) return 'en';
      return 'other';
    }).filter((k) => k === 'cn' || k === 'en');
    let cn = 0, en = 0, switches = 0, prev = null;
    for (const k of kinds) {
      if (k !== prev) { if (prev !== null) switches++; prev = k; }
      if (k === 'cn') cn++; else en++;
    }
    alternating = cn >= 3 && en >= 3 && switches >= 4;
  }
  if (totalHan >= 100 && (biHeadings >= 2 || alternating)) {
    const zh = extractChineseMirror(t);
    if (countHan(zh) >= 80 && countEn(t) - countEn(zh) >= 120) {
      return { zh, en: t };
    }
  }

  // 新规则 (d)：无分隔线的上下两段式英中对照（如 yovoice / magpie：先一整段英文列表，紧跟一整段中文列表）
  if (totalHan >= 35) {
    const blocks = splitBlocksOutsideFences(t);
    const isEnTitle = (b) => /^#{1,4}\s/.test(b) && countHan(b) === 0 && countEn(b) >= 2;
    const isZhTitle = (b) => /^#{1,4}\s/.test(b) && countHan(b) >= 1 && countHan(b) * 2 >= countEn(b);
    const pairedTitles = blocks.some(isEnTitle) && blocks.some(isZhTitle);
    // 标题配对场景下，中文段落里的命令/URL/包名不计入英文字母占比（如 magpie 的下载说明）
    const isZhContent = (b) => countHan(b) >= 15 && (
      pairedTitles
        ? countHan(b) * 2 >= countEn(stripTechnicalTokens(b))
        : countHan(b) * 2 >= countEn(b)
    );
    const zhBlocks = [];
    const enBlocks = [];
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (/^```/.test(b) || /^\|/.test(b)) continue;
      const han = countHan(b), en = countEn(b);
      const adjacentZh = pairedTitles && isZhTitle(b) && (
        (i > 0 && isZhContent(blocks[i - 1])) || (i + 1 < blocks.length && isZhContent(blocks[i + 1]))
      );
      if (isZhContent(b) || adjacentZh) zhBlocks.push(b);
      else if (han === 0 && en >= (pairedTitles ? 3 : 40) && (isEnTitle(b) || en >= 40)) enBlocks.push(b);
    }
    const zhText = zhBlocks.join('\n\n').trim();
    const enText = enBlocks.join('\n\n').trim();
    const minZh = pairedTitles ? 35 : 60;
    const minEn = pairedTitles ? 100 : 180;
    if (countHan(zhText) >= minZh && countEn(enText) >= minEn && /^[-*]\s+\S/m.test(zhText) && /^[-*]\s+\S/m.test(enText)) {
      return { zh: zhText, en: enText };
    }
  }
  return null;
}

export function fmtDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  if (!Number.isFinite(d.getTime())) return '—';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function simpleHash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return String(h >>> 0);
}

// 剥离代码、URL、路径、版本号、命令行参数等非自然语言 token，仅对自然语言做语种占比判断
export function stripTechnicalTokens(text) {
  return String(text || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]+`/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\b\d+(?:\.\d+)?\s*(?:B|KB|MB|GB|TB|KiB|MiB|GiB)\b/gi, ' ')
    .replace(/@[a-zA-Z0-9_-]+/g, ' ')
    .replace(/\b[0-9a-f]{7,64}\b/gi, ' ')
    .replace(/\bv?\d+(?:\.\d+){1,3}(?:[-+][\w.-]+)?\b/gi, ' ')
    .replace(/(?:^|\s)--?[a-zA-Z][\w-]*/g, ' ')
    .replace(/\b[\w.-]+\/[\w./-]+\b/g, ' ')
    .replace(/\b[a-zA-Z0-9_-]+\.(?:py|js|mjs|ts|tsx|go|rs|java|kt|json|yml|yaml|toml|md|exe|apk|dmg|zip|tar|gz|sh|css|html|sql|db|duckdb)\b/gi, ' ');
}

export function languageProfile(text) {
  const nl = stripTechnicalTokens(text);
  const cjk = (nl.match(/\p{Script=Han}/gu) || []).length;
  const kana = (nl.match(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu) || []).length;
  const otherForeign = (nl.match(/[\p{Script=Hangul}\p{Script=Cyrillic}]/gu) || []).length;
  const en = (nl.match(/[A-Za-z]/g) || []).length;
  return { nl, cjk, kana, otherForeign, en };
}

// 纯代码/文件/大小 Markdown 表格行（去掉反引号代码、分隔标记、数字与文件大小单位后英文字母 < 8）
function isPureFileTableRow(line) {
  const t = String(line || '').trim();
  if (!/^\|.*\|$/.test(t)) return false;
  if (/^\|[\s\-|:]+\|$/.test(t)) return true;
  const stripped = t
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/\b\d+(?:\.\d+)?\s*(?:B|KB|MB|GB|TB|KiB|MiB|GiB)\b/gi, ' ')
    .replace(/\d/g, ' ')
    .replace(/[\s|:：\-_./\\()[\]*,+]/g, ' ');
  return countEn(stripped) < 8;
}

// 统一中文主导判定：排除日文假名文本；按自然语言字数比例（而非原始全文）计算，避免含命令/库名的中文文档被误判
export function isChineseDominant(text) {
  if (!text || !String(text).trim()) return true;
  const { cjk, kana, otherForeign, en } = languageProfile(text);
  if (kana >= 4 && (cjk === 0 || kana / (cjk + kana) >= 0.08)) return false;
  // 中文更新日志被包在代码块里、外部仅剩少量英文元数据（如 TVBoxOSC 的 Credit/Commit/Changelog）
  if (cjk === 0 && en < 40 && otherForeign === 0 && countHan(text) >= 40) return true;
  // yaf 式同行中英混写的双语更新日志：已有大量汉字且含多个双语标题，不再重复翻译
  if (cjk >= 100 && countBilingualHeadings(text) >= 2) return true;
  if (cjk === 0) return en === 0 && otherForeign === 0;
  const foreign = en + otherForeign;
  if (foreign === 0) return true;
  // 按汉字权重约等于 3 个拉丁字母估算自然语言信息量，中文占自然语言 35% 以上即视为中文主导
  const cjkWeight = cjk * 3;
  return cjkWeight / (cjkWeight + foreign) >= 0.45 && cjk >= 4;
}

// Release 正文是否需要翻译（统一被翻译管线与覆盖率统计使用）
export function needsTranslation(text) {
  const s = String(text || '').trim();
  if (s.length < 20) return false;
  if (isChineseDominant(s)) return false;
  const lines = s.split('\n').map((l) => l.trim()).filter(Boolean);
  const tableRows = lines.filter((l) => /^\|.*\|$/.test(l));
  if (tableRows.length >= 6 && tableRows.length / lines.length >= 0.6) {
    const pureRows = tableRows.filter(isPureFileTableRow).length;
    const otherLines = lines.filter((l) => !/^\|.*\|$/.test(l)).join('\n');
    const otherEn = countEn(stripTechnicalTokens(otherLines));
    if (pureRows / tableRows.length >= 0.7 && otherEn < 120) return false;
  }
  const { kana, otherForeign, en } = languageProfile(s);
  return (en + kana + otherForeign) >= 16;
}

// 是否为中英混合且仍需翻译的文本（此类文本优先用 DeepL 翻译效果更好）
export function isMixedForTranslation(text) {
  if (!needsTranslation(text)) return false;
  const { cjk, en } = languageProfile(text);
  return cjk >= 10 && cjk / Math.max(1, cjk + en) > 0.08;
}

// 翻译结果校验：防止翻译机原样返回、空输出、日文漏翻、代码密集误杀与模型对话式废话
export function isTranslationValid(src, zh) {
  if (!zh || !zh.trim()) return false;
  const z = zh.trim();
  if (z === src.trim()) return false;
  if (/^(?:好的[，,。！!]?\s*(?:请提供|请发送|我来)|请提供需要翻译|抱歉[，,。]?\s*(?:我无法|无法翻译|没有提供)|以下是(?:您的)?(?:翻译|译文)[：:]?\s*$)/i.test(z)) return false;
  const zhHan = (z.match(/\p{Script=Han}/gu) || []).length;
  if (zhHan === 0) return false;
  const zhKana = (z.match(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu) || []).length;
  if (zhKana >= 6 && zhKana > zhHan * 0.25) return false;
  // 拦截模型把汉字写进 URL（如翻译链接路径）而源文 URL 不含汉字的情况
  const hanUrlRe = /https?:\/\/[^\s<>`"'()[\]，。；：！？、（）【】《》「」『』“”‘’]*\p{Script=Han}/u;
  if (hanUrlRe.test(z) && !hanUrlRe.test(src)) return false;
  // 先剥离代码块、URL、命令、版本号、文件名等非自然语言 token，避免代码密集型高质量译文被误杀
  const srcNlEn = (stripTechnicalTokens(src).match(/[A-Za-z]/g) || []).length;
  const zhNlEn = (stripTechnicalTokens(z).match(/[A-Za-z]/g) || []).length;
  if (srcNlEn > 120 && zhNlEn > srcNlEn * 0.72) return false;
  return true;
}

export function isPrerelease(tag, name, ghPrerelease = false) {
  if (ghPrerelease) return true;
  const label = `${tag || ''} ${name || ''}`;
  return /(?:^|[.\-_\s])(?:alpha|beta|preview|pre|rc|dev|nightly|canary|snapshot)(?:$|[.\-_\s\d])/i.test(label);
}

// 识别高频自动构建（Telegram 推送跳过以防刷屏，网页看板照常收录）
export function isNoisyBuild(release) {
  if (!release) return false;
  const label = `${release.tag || ''} ${release.name || ''}`;
  return /(?:^|[.\-_\s/])(?:nightly|canary|snapshot|continuous|auto-?build|ci-?build|edge)(?:$|[.\-_\s\d])/i.test(label) ||
    /(?:^|[.\-_])build[.\-_]?\d+(?:$|[.\-_\s])/i.test(label) ||
    /-\d+\.g[0-9a-f]{6,}\b/i.test(label);
}

export function plainProjectDescription(text) {
  return stripHtml(String(text || '').replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]\n]+)\]\([^)\n]+\)/g, '$1'))
    .replace(/\[v\d[\w.-]*\]/gi, '')
    .replace(EMOJI_RE, '')
    .replace(/https?:\/\/\S+|[*#_`]/g, '').replace(/\s+/g, ' ').trim();
}

// 中文项目简介是否需要 AI 精炼为一句（超长、截断省略号、机翻腔或中英混拼冗长说明）
export function needsSummaryRefinement(text) {
  const s = plainProjectDescription(text);
  if (!s) return false;
  if (s.length > 45) return true;
  if (/…|\.{3}/.test(s)) return true;
  if (/base on/i.test(s)) return true;
  const { cjk, en } = languageProfile(s);
  return cjk >= 10 && en >= 10 && s.length >= 30;
}

export function describesProject(text) {
  return text.length >= (/\p{Script=Han}/u.test(text) ? 7 : 16) &&
    !/^(?:welcome\b|official (?:repo|repository)\b|work in progress\b|coming soon\b|欢迎使用|官方仓库)/i.test(text);
}

// 与前端一致的超长版本号精简规则（剥离尾部 CI 构建号与冗余仓库前缀）
export function formatDisplayTag(tag) {
  const s = String(tag || '').trim();
  if (s.length <= 22) return s;
  let short = s.replace(/(?:[.\-_]\d{9,}(?:[.\-_]\d+)?(?:[.\-_]g?[0-9a-f]{7,16})?|[.\-_]g[0-9a-f]{7,16})$/, '');
  if (short.length > 22) {
    const stripped = short.replace(/^[a-z0-9][a-z0-9._-]*?-(?=(?:(?:alpha|beta|rc|nightly|canary|stable|dev|preview)[.\-_])?v?\d+\.\d+)/i, '');
    if (stripped.length >= 4 && stripped.length < short.length) short = stripped;
  }
  return short.length >= 4 ? short : s;
}

export function shortProjectDescription(text) {
  const sentence = text.match(/^.+?(?:[。！？](?=\s*.)|[.!?](?=\s))/)?.[0] || text;
  if (sentence.length <= 100) return sentence;
  const cut = sentence.slice(0, 99);
  if (/\p{Script=Han}/u.test(cut)) {
    const clause = Math.max(
      cut.lastIndexOf('；'), cut.lastIndexOf('，'), cut.lastIndexOf('：'),
      cut.lastIndexOf('、'), cut.lastIndexOf('; '), cut.lastIndexOf(', ')
    );
    if (clause >= 45) return cut.slice(0, clause).replace(/[，、；：,:;\s]+$/, '') + '…';
    return cut + '…';
  }
  return cut.replace(/\s+\S*$/, '') + '…';
}
