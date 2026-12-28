import { sleep } from './github.mjs';
import {
  isChineseDominant,
  isTranslationValid,
  normalizeNote,
  simpleHash,
} from './text.mjs';

export const DEFAULT_API_URL = 'https://index-translate.bilibili.com/v1';
export const DEFAULT_MODEL = 'Index-Translate-9B';
export const DEFAULT_LONG_MODEL = 'Index-Nailong-9B';
export const DEFAULT_FALLBACK_MODEL = 'Index-Translate-35B-A3B';

export const MAX_TRANSLATE_CHARS = 6000;
const REQUEST_TIMEOUT = 90000;
const SERVICE_FAIL_CIRCUIT = 4;
const LONG_RELEASE_CHARS = 2000;
const CHUNK_FALLBACK_CHARS = 2200;
const CHUNK_MAX_CHARS = 1800;
const MAX_GLOSSARY_TERMS = 15;
const USER_AGENT = 'Index-Translate-Client/1.0';

const COMMIT_PREFIXES = ['feat', 'fix', 'perf', 'refactor', 'docs', 'chore'];
// 仅匹配行首/列表项/短哈希后的小写常规提交前缀，避免误伤章节标题（如 ## Fixes）
const COMMIT_PREFIX_RE = new RegExp(
  `(?:^|\\n)[ \\t]*(?:[-*•]\\s+)?(?:[0-9a-f]{7,10}\\s+)?(${COMMIT_PREFIXES.join('|')}):`,
  'g'
);

const OSS_GLOSSARY = [
  ['breaking change', '破坏性变更'],
  ['breaking changes', '破坏性变更'],
  ['secrets', '密钥'],
  ['rollback', '回滚'],
  ['docker image', 'Docker 镜像'],
  ['container image', '容器镜像'],
  ['smoke test', '冒烟测试'],
  ['regression', '回归问题'],
  ['upstream', '上游'],
  ['downstream', '下游'],
  ['wire change', '通信协议变更'],
  ['fallback', '回退'],
  ['rate limit', '限流'],
  ['deprecated', '已弃用'],
  ['deprecation', '弃用'],
  ['workaround', '临时方案'],
  ['hotfix', '热修复'],
  ['prerelease', '预发布版'],
  ['nightly', '每日构建'],
  ['changelog', '更新日志'],
  ['endpoint', '接口'],
  ['payload', '载荷'],
  ['middleware', '中间件'],
  ['telemetry', '遥测'],
  ['overhead', '开销'],
  ['hydration', '水合'],
  ['race condition', '竞态条件'],
  ['deadlock', '死锁'],
  ['memory leak', '内存泄漏'],
  ['graceful shutdown', '优雅退出'],
  ['zero-downtime', '零停机'],
  ['sidecar', '边车'],
  ['sandbox', '沙箱'],
  ['monorepo', '单仓库'],
  ['pull request', 'PR'],
];

const escapeRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasTerm = (text, term) => new RegExp(`(?<![A-Za-z0-9_])${escapeRe(term)}(?![A-Za-z0-9_])`, 'i').test(text);
const unique = (arr) => [...new Set(arr.filter(Boolean))];

// 安全网：模型意外输出 <think>...</think> 时只保留最终译文
export function stripThink(text) {
  let s = String(text || '');
  const idx = s.indexOf('</think>');
  if (idx >= 0) s = s.slice(idx + '</think>'.length);
  return s.replace(/^\s*<think>/, '').trim();
}

// 剥离 URL 末尾句末标点与未成对的右括号/右方括号（保留 Foo_(bar) 这类成对括号）
function trimUrlTail(url) {
  let u = String(url || '');
  while (u) {
    const last = u.slice(-1);
    if (/[.,;:!?'"]/.test(last)) {
      u = u.slice(0, -1);
      continue;
    }
    if (last === ')' || last === ']') {
      const open = last === ')' ? '(' : '[';
      let opens = 0, closes = 0;
      for (const ch of u) {
        if (ch === open) opens++;
        else if (ch === last) closes++;
      }
      if (closes > opens) {
        u = u.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return u;
}

// 代码块与 URL 掩码：避免模型翻译或破坏代码/链接，统一替换为顺序占位符 {v0}、{v1}...
const URL_IN_TEXT_RE = /https?:\/\/[^\s<>`"'，。；：！？、（）【】《》「」『』“”‘’]+/g;

export function maskCodeBlocks(text) {
  const blocks = [];
  let masked = String(text || '').replace(/```[\s\S]*?```/g, (m) => {
    const i = blocks.length;
    blocks.push(m);
    return `{v${i}}`;
  });
  masked = masked.replace(URL_IN_TEXT_RE, (m) => {
    const url = trimUrlTail(m);
    if (!url) return m;
    const i = blocks.length;
    blocks.push(url);
    return `{v${i}}${m.slice(url.length)}`;
  });
  return { masked, blocks };
}

// 还原占位符；任一占位符缺失则返回 null（触发校验失败/降级，防止丢失代码块）
export function restoreCodeBlocks(zh, blocks) {
  const text = String(zh || '');
  if (!Array.isArray(blocks) || blocks.length === 0) return text;
  for (let i = 0; i < blocks.length; i++) {
    if (!text.includes(`{v${i}}`)) return null;
  }
  return text.replace(/\{v(\d+)\}/g, (m, n) => blocks[Number(n)] ?? m);
}

// 仅提取当前待译文本中实际出现的术语，避免长词表稀释模型注意力
export function pickGlossaryTerms(text, { repoName = '' } = {}) {
  const src = String(text || '');
  const terms = [];
  const add = (key, value) => {
    const pair = `${key}→${value}`;
    if (terms.length < MAX_GLOSSARY_TERMS && !terms.includes(pair)) terms.push(pair);
  };

  const name = String(repoName || '').trim();
  if (name.length >= 3) {
    // 沿用源文中实际出现的品牌大小写（如 daisyUI / Homepage / Activepieces），避免仓库小写 slug 覆盖品牌名
    const nameMatch = src.match(new RegExp(`(?<![A-Za-z0-9_])${escapeRe(name)}(?![A-Za-z0-9_])`, 'i'));
    if (nameMatch) add(nameMatch[0], nameMatch[0]);
  }

  for (const [en, zh] of OSS_GLOSSARY) {
    if (terms.length >= MAX_GLOSSARY_TERMS) break;
    if (hasTerm(src, en)) add(en, zh);
  }
  return terms;
}

// 官方 instTrans 结构化槽位模板：单条 user 消息，严格对齐训练与评测格式
export function buildInstTransPrompt(text, context = {}) {
  const isSummary = context.kind === 'summary';
  const maskedText = String(text || '').trim();
  const constraints = [];

  if (isSummary) {
    const repoName = String(context.repoName || '').trim();
    if (repoName.length >= 3) {
      constraints.push(`【硬性要求】专名/术语对照: ${repoName}→${repoName}`);
    }
    constraints.push('【硬性要求】保留源文中的项目名称与官方专名原样，不要翻译');
    constraints.push('【注意】译成自然简洁的一句简体中文说明，准确传达项目用途，消除翻译腔，不添加源文没有的信息');
    return [
      '请将以下开源项目简介翻译成简体中文，并且严格遵循所有约束要求。',
      '',
      '【源文】',
      maskedText,
      '',
      '【约束要求】',
      ...constraints.map((c, i) => `${i + 1}. ${c}`),
      '',
      '只输出译文，不要有任何额外说明。',
    ].join('\n');
  }

  constraints.push('【硬性要求】保留源文中的 Markdown 格式标记不变（标题、列表层级、加粗、表格、链接等）');
  constraints.push('【硬性要求】反引号（`）内的代码片段、文件路径、版本号、命令行参数和 @用户名 保持原样，不要翻译');
  const placeholders = unique(maskedText.match(/\{v\d+\}/g) || [])
    .sort((a, b) => Number(a.slice(2, -1)) - Number(b.slice(2, -1)));
  if (placeholders.length) {
    const desc = placeholders.length <= 12
      ? placeholders.join('、')
      : `从 ${placeholders[0]} 到 ${placeholders[placeholders.length - 1]} 的全部 {vN} 占位符`;
    constraints.push(`【硬性要求】保留源文中的占位符 ${desc} 原样不变`);
  }
  const commitPrefixes = unique([...maskedText.matchAll(COMMIT_PREFIX_RE)].map((m) => `${m[1].toLowerCase()}:`));
  if (commitPrefixes.length) {
    constraints.push(`【硬性要求】仅行首小写常规提交前缀（${commitPrefixes.join('、')}）保持原样不翻译，章节标题（如 ## Fixes）照常译为中文`);
  }
  const terms = pickGlossaryTerms(maskedText, context);
  if (terms.length) {
    constraints.push(`【硬性要求】专名/术语对照: ${terms.join('、')}`);
  }
  const ctxParts = [];
  if (context.repoFull) ctxParts.push(`项目 ${context.repoFull}`);
  if (context.lang && context.lang !== '—') ctxParts.push(`主要语言 ${context.lang}`);
  if (context.summary) ctxParts.push(`项目简介 ${context.summary}`);
  const domainHint = ctxParts.length ? `（${ctxParts.join('；')}）` : '';
  constraints.push(`【注意】消除歧义——本文为开源软件版本更新日志${domainHint}，请结合该软件领域语境准确翻译专业概念，避免字面生硬直译`);
  constraints.push('【注意】术语跨句一致（全文统一译法），采用自然、简洁、地道的中文技术更新日志表达，按中文语序重组长句，消除英语翻译腔，不遗漏也不自行杜撰技术细节');

  return [
    '请将以下开源软件版本更新日志翻译成简体中文，并且严格遵循所有约束要求。',
    '',
    '【源文】',
    maskedText,
    '',
    '【约束要求】',
    ...constraints.map((c, i) => `${i + 1}. ${c}`),
    '',
    '只输出译文，不要有任何额外说明。',
  ].join('\n');
}

function appendSSELine(line, chunks) {
  const t = line.trim();
  if (!t.startsWith('data:')) return false;
  const payload = t.slice(5).trim();
  if (!payload) return false;
  if (payload === '[DONE]') return true;
  let j;
  try {
    j = JSON.parse(payload);
  } catch {
    return false; // 忽略非 JSON 心跳行
  }
  const choice = j.choices?.[0];
  if (!choice) return false;
  const delta = choice.delta?.content ?? choice.message?.content ?? choice.text;
  if (typeof delta === 'string' && delta) chunks.push(delta);
  return false;
}

async function readSSE(res) {
  const chunks = [];
  const reader = res.body?.getReader?.();
  if (!reader) {
    // 兼容不提供 ReadableStream 的 mock 响应
    const text = await res.text();
    for (const line of text.split(/\r?\n/)) {
      if (appendSSELine(line, chunks)) break;
    }
    return chunks.join('').trim();
  }
  const decoder = new TextDecoder();
  let buf = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).replace(/\r$/, '');
      buf = buf.slice(nl + 1);
      if (appendSSELine(line, chunks)) return chunks.join('').trim();
    }
  }
  buf += decoder.decode();
  if (buf.trim()) appendSSELine(buf.replace(/\r$/, ''), chunks);
  return chunks.join('').trim();
}

function splitChunks(text, maxChars = CHUNK_MAX_CHARS) {
  const chunks = [];
  let cur = '';
  const push = () => {
    if (cur.trim()) chunks.push(cur.trim());
    cur = '';
  };
  const addLine = (line) => {
    if (cur && cur.length + 1 + line.length > maxChars) push();
    if (line.length > maxChars) {
      for (let i = 0; i < line.length; i += maxChars) chunks.push(line.slice(i, i + maxChars));
      return;
    }
    cur = cur ? `${cur}\n${line}` : line;
  };
  for (const para of String(text).split(/\n{2,}/)) {
    if (para.length <= maxChars) {
      if (cur && cur.length + 2 + para.length > maxChars) push();
      cur = cur ? `${cur}\n\n${para}` : para;
    } else {
      push();
      for (const line of para.split('\n')) addLine(line);
    }
  }
  push();
  return chunks;
}

export function createTranslator({
  apiUrl = DEFAULT_API_URL,
  apiKey = '',
  model = DEFAULT_MODEL,
  longModel = DEFAULT_LONG_MODEL,
  fallbackModel = DEFAULT_FALLBACK_MODEL,
  maxChars = MAX_TRANSLATE_CHARS,
  requestIntervalMs = 900,
  fetchImpl = fetch,
} = {}) {
  const baseUrl = String(apiUrl || DEFAULT_API_URL).replace(/\/+$/, '');
  const interval = Math.max(0, Number(requestIntervalMs) || 0);
  let serial = Promise.resolve();
  let lastRequestAt = 0;
  let serviceFailStreak = 0;
  let serviceDead = false;

  const serialize = (fn) => {
    const run = serial.then(fn, fn);
    serial = run.catch(() => {});
    return run;
  };

  function noteServiceFailure(status) {
    // 仅服务级故障（网络/超时/403/429/5xx）计入熔断；400 等内容问题不拖垮整轮
    if (status && status !== 403 && status !== 429 && status < 500) return;
    serviceFailStreak++;
    if (serviceFailStreak >= SERVICE_FAIL_CIRCUIT) {
      serviceDead = true;
      console.warn(`  翻译服务连续异常 ${serviceFailStreak} 次，本轮触发熔断`);
    }
  }

  async function callModel(promptText, targetModel, context) {
    if (serviceDead) return null;
    const headers = {
      'Content-Type': 'application/json',
      'User-Agent': USER_AGENT,
    };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    const body = JSON.stringify({
      model: targetModel,
      messages: [{ role: 'user', content: buildInstTransPrompt(promptText, context) }],
      temperature: 0.0,
      max_tokens: 4096,
      stream: true,
      chat_template_kwargs: { enable_thinking: false },
    });
    if (interval > 0) {
      const wait = interval - (Date.now() - lastRequestAt);
      if (wait > 0) await sleep(wait);
    }
    lastRequestAt = Date.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT);
    let res;
    try {
      try {
        res = await fetchImpl(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers,
          body,
          signal: ctrl.signal,
        });
      } catch (e) {
        noteServiceFailure(0);
        throw e;
      }
      if (!res.ok) {
        let errText = '';
        try { errText = await res.text(); } catch { /* ignore */ }
        const err = new Error(`Index-Translate HTTP ${res.status}: ${String(errText).slice(0, 300)}`);
        noteServiceFailure(res.status);
        throw err;
      }
      serviceFailStreak = 0; // 服务恢复正常，重置熔断计数
      try {
        return await readSSE(res);
      } catch (e) {
        noteServiceFailure(0);
        throw e;
      }
    } finally {
      clearTimeout(timer);
    }
  }

  async function translateUncached(text, label, context) {
    const { masked, blocks } = maskCodeBlocks(text.slice(0, maxChars));
    const isLongRelease = context.kind !== 'summary' && masked.length > LONG_RELEASE_CHARS;
    const models = unique(isLongRelease
      ? [longModel, model, fallbackModel]
      : [model, fallbackModel]);

    for (const targetModel of models) {
      if (serviceDead) break;
      try {
        const raw = await callModel(masked, targetModel, context);
        const zh = restoreCodeBlocks(stripThink(raw), blocks);
        if (zh && isTranslationValid(text, zh)) return { zh, model: targetModel };
        console.warn(`  ${targetModel} 译文校验未通过(${label})`);
      } catch (e) {
        console.warn(`  ${targetModel} 翻译异常(${label}): ${e?.message || e}`);
      }
      // 单个模型超时/失败时，长文可按段落切块逐块翻译再拼接
      if (!serviceDead && masked.length > CHUNK_FALLBACK_CHARS) {
        try {
          const parts = splitChunks(masked);
          const out = [];
          for (const part of parts) {
            if (serviceDead) break;
            out.push(stripThink(await callModel(part, targetModel, context)));
          }
          if (!serviceDead && out.length === parts.length) {
            const zh = restoreCodeBlocks(out.join('\n\n'), blocks);
            if (zh && isTranslationValid(text, zh)) return { zh, model: targetModel };
          }
        } catch (e) {
          console.warn(`  ${targetModel} 切块翻译异常(${label}): ${e?.message || e}`);
        }
      }
    }
    return null;
  }

  async function translateSmart(state, key, text, label = '', context = {}) {
    if (!text || !text.trim()) return null;
    if (isChineseDominant(text)) return null;

    const hash = simpleHash(text);
    const cache = (state.translations ||= {});
    const hit = cache[key];
    if (hit && hit.hash === hash) {
      if (isTranslationValid(text, hit.zh)) return { zh: hit.zh, cached: true, model: hit.model || null };
      console.warn(`  缓存翻译质量不达标(${label})，重新翻译`);
    }
    if (serviceDead) return null;

    const result = await serialize(() => translateUncached(text, label, context));
    if (!result) return null;
    const zh = normalizeNote(result.zh);
    if (!zh || !isTranslationValid(text, zh)) return null;
    cache[key] = { zh, hash, model: result.model };
    return { zh, cached: false, model: result.model };
  }

  return { translateSmart };
}
